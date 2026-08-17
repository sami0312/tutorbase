"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/primitives";
import { Stamp } from "@/components/ui/Stamp";

/**
 * Local camera preview + recording.
 *
 * This records the tutor's own camera/mic in-browser using MediaRecorder and
 * offers the result as a downloadable file — enough to demo "recordable
 * lessons" end-to-end. It does NOT capture the other participant, because
 * that requires a real two-way call. Swap this for a provider like Daily.co
 * or Twilio Video (see README) to get multi-party calls with server-side
 * cloud recording both people can watch back later.
 */
export function CameraPanel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const [status, setStatus] = useState<"idle" | "live" | "denied">("idle");
  const [recording, setRecording] = useState(false);
  const [recordingUrl, setRecordingUrl] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let cancelled = false;
    navigator.mediaDevices
      ?.getUserMedia({ video: true, audio: true })
      .then((stream) => {
        if (cancelled) return;
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
        setStatus("live");
      })
      .catch(() => setStatus("denied"));

    return () => {
      cancelled = true;
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [recording]);

  function startRecording() {
    if (!streamRef.current) return;
    chunksRef.current = [];
    setRecordingUrl(null);
    setSeconds(0);
    const recorder = new MediaRecorder(streamRef.current, {
      mimeType: "video/webm",
    });
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      setRecordingUrl(URL.createObjectURL(blob));
    };
    recorder.start();
    recorderRef.current = recorder;
    setRecording(true);
  }

  function stopRecording() {
    recorderRef.current?.stop();
    setRecording(false);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-video rounded-xl overflow-hidden bg-ink">
        <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
        {status !== "live" && (
          <div className="absolute inset-0 flex items-center justify-center text-white/70 text-xs px-4 text-center">
            {status === "denied"
              ? "Camera access was blocked — allow it in your browser to preview and record."
              : "Requesting camera…"}
          </div>
        )}
        {recording && (
          <div className="absolute top-2 left-2">
            <Stamp label={`Rec ${formatTime(seconds)}`} tone="brick" />
          </div>
        )}
      </div>

      <div className="flex gap-2">
        {!recording ? (
          <Button onClick={startRecording} className="flex-1 justify-center" >
            Start recording
          </Button>
        ) : (
          <Button onClick={stopRecording} variant="secondary" className="flex-1 justify-center">
            Stop recording
          </Button>
        )}
      </div>

      {recordingUrl && (
        <div className="rounded-xl border border-line p-3 space-y-2">
          <p className="text-xs text-ink-soft">Saved locally — this is what a student would find under this lesson.</p>
          <video src={recordingUrl} controls className="w-full rounded-lg" />
          <a
            href={recordingUrl}
            download="lesson-recording.webm"
            className="text-xs font-semibold text-brand-strong hover:underline"
          >
            Download recording
          </a>
        </div>
      )}
    </div>
  );
}

function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}
