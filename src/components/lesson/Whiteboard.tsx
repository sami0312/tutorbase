"use client";

import { useEffect, useRef, useState } from "react";

const COLORS = ["#16213E", "#234D3A", "#A23B2E", "#C1832B", "#48586B", "#FFFFFF"];
const BOARD_W = 1600;
const BOARD_H = 1000;

type Tool = "select" | "pen" | "highlighter" | "eraser" | "rect" | "ellipse" | "text";

interface BoardState {
  id: string;
  name: string;
  history: string[]; // PNG data URLs, oldest first
  index: number; // -1 = blank
}

export function Whiteboard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const baseImage = useRef<ImageData | null>(null);
  const shapeStart = useRef<{ x: number; y: number } | null>(null);
  const boardCounter = useRef(2);

  const [boards, setBoards] = useState<BoardState[]>([
    { id: "b1", name: "Whiteboard 1", history: [], index: -1 },
    { id: "b2", name: "Whiteboard 2", history: [], index: -1 },
  ]);
  const [activeId, setActiveId] = useState("b1");
  const [tool, setTool] = useState<Tool>("pen");
  const [color, setColor] = useState(COLORS[0]);
  const [size, setSize] = useState(3);
  const [zoom, setZoom] = useState(100);

  const active = boards.find((b) => b.id === activeId)!;

  // Initialise the pixel buffer once.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = BOARD_W;
    canvas.height = BOARD_H;
  }, []);

  function ctx() {
    return canvasRef.current!.getContext("2d")!;
  }

  function clearCanvas() {
    ctx().clearRect(0, 0, BOARD_W, BOARD_H);
  }

  function loadDataUrl(url: string | undefined) {
    clearCanvas();
    if (!url) return;
    const img = new Image();
    img.onload = () => ctx().drawImage(img, 0, 0);
    img.src = url;
  }

  function updateBoard(id: string, fn: (b: BoardState) => BoardState) {
    setBoards((bs) => bs.map((b) => (b.id === id ? fn(b) : b)));
  }

  function pushHistory() {
    const url = canvasRef.current!.toDataURL("image/png");
    updateBoard(activeId, (b) => ({
      ...b,
      history: [...b.history.slice(0, b.index + 1), url],
      index: b.index + 1,
    }));
  }

  function switchBoard(id: string) {
    setActiveId(id);
    const target = boards.find((b) => b.id === id)!;
    loadDataUrl(target.history[target.index]);
  }

  function addBoard() {
    boardCounter.current += 1;
    const id = `b${boardCounter.current}`;
    setBoards((bs) => [...bs, { id, name: `Whiteboard ${boardCounter.current}`, history: [], index: -1 }]);
    setActiveId(id);
    clearCanvas();
  }

  function closeBoard(id: string) {
    if (boards.length === 1) return;
    const idx = boards.findIndex((b) => b.id === id);
    const next = boards.filter((b) => b.id !== id);
    setBoards(next);
    if (id === activeId) {
      const fallback = next[Math.max(0, idx - 1)];
      setActiveId(fallback.id);
      loadDataUrl(fallback.history[fallback.index]);
    }
  }

  function undo() {
    if (active.index < 0) return;
    const newIndex = active.index - 1;
    updateBoard(activeId, (b) => ({ ...b, index: newIndex }));
    loadDataUrl(active.history[newIndex]);
  }

  function redo() {
    if (active.index >= active.history.length - 1) return;
    const newIndex = active.index + 1;
    updateBoard(activeId, (b) => ({ ...b, index: newIndex }));
    loadDataUrl(active.history[newIndex]);
  }

  function pos(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = canvasRef.current!.getBoundingClientRect();
    const scaleX = BOARD_W / rect.width;
    const scaleY = BOARD_H / rect.height;
    return { x: (e.clientX - rect.left) * scaleX, y: (e.clientY - rect.top) * scaleY };
  }

  function down(e: React.PointerEvent<HTMLCanvasElement>) {
    const p = pos(e);

    if (tool === "select") return;

    if (tool === "text") {
      const text = window.prompt("Text to add:");
      if (text) {
        const c = ctx();
        c.fillStyle = color === "#FFFFFF" ? "#16213E" : color;
        c.font = `${14 + size * 4}px var(--font-sans, sans-serif)`;
        c.fillText(text, p.x, p.y);
        pushHistory();
      }
      return;
    }

    drawing.current = true;
    last.current = p;
    shapeStart.current = p;
    if (tool === "rect" || tool === "ellipse") {
      baseImage.current = ctx().getImageData(0, 0, BOARD_W, BOARD_H);
    }
  }

  function move(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const p = pos(e);
    const c = ctx();

    if (tool === "pen" || tool === "highlighter" || tool === "eraser") {
      if (!last.current) return;
      c.globalCompositeOperation = tool === "eraser" ? "destination-out" : "source-over";
      c.globalAlpha = tool === "highlighter" ? 0.35 : 1;
      c.strokeStyle = color;
      c.lineWidth = tool === "eraser" ? size * 8 : tool === "highlighter" ? size * 5 : size * 2;
      c.lineCap = "round";
      c.lineJoin = "round";
      c.beginPath();
      c.moveTo(last.current.x, last.current.y);
      c.lineTo(p.x, p.y);
      c.stroke();
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
      last.current = p;
      return;
    }

    if ((tool === "rect" || tool === "ellipse") && shapeStart.current && baseImage.current) {
      c.putImageData(baseImage.current, 0, 0);
      c.strokeStyle = color;
      c.lineWidth = size * 2;
      const { x: sx, y: sy } = shapeStart.current;
      c.beginPath();
      if (tool === "rect") {
        c.strokeRect(sx, sy, p.x - sx, p.y - sy);
      } else {
        const rx = Math.abs(p.x - sx) / 2;
        const ry = Math.abs(p.y - sy) / 2;
        c.ellipse((sx + p.x) / 2, (sy + p.y) / 2, rx, ry, 0, 0, Math.PI * 2);
        c.stroke();
      }
    }
  }

  function up() {
    if (!drawing.current) return;
    drawing.current = false;
    last.current = null;
    baseImage.current = null;
    shapeStart.current = null;
    pushHistory();
  }

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(500 / img.width, 400 / img.height, 1);
        ctx().drawImage(img, 40, 40, img.width * scale, img.height * scale);
        pushHistory();
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function exportPng() {
    const url = canvasRef.current!.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${active.name.toLowerCase().replace(/\s+/g, "-")}.png`;
    a.click();
  }

  return (
    <div className="flex flex-col h-full">
      {/* board tabs */}
      <div className="flex items-center gap-1 px-3 pt-2 bg-ink/95 overflow-x-auto">
        {boards.map((b) => (
          <button
            key={b.id}
            onClick={() => switchBoard(b.id)}
            className={`flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-t-lg whitespace-nowrap ${
              b.id === activeId ? "bg-paper-raised text-ink" : "bg-transparent text-white/50 hover:text-white"
            }`}
          >
            {b.name}
            {boards.length > 1 && (
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  closeBoard(b.id);
                }}
                className="hover:text-brick"
              >
                ✕
              </span>
            )}
          </button>
        ))}
        <button
          onClick={addBoard}
          className="text-white/50 hover:text-white text-sm px-2 py-2"
          aria-label="Add whiteboard"
        >
          +
        </button>
      </div>

      {/* toolbar */}
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-line bg-paper-raised flex-wrap">
        <ToolButton active={tool === "select"} onClick={() => setTool("select")} label="Select">
          <path d="M5 3l14 8-6 1.5L11 19 5 3Z" />
        </ToolButton>
        <ToolButton active={tool === "pen"} onClick={() => setTool("pen")} label="Pen">
          <path d="M3 21l3.5-1 11-11-2.5-2.5-11 11L3 21Z" />
        </ToolButton>
        <ToolButton active={tool === "highlighter"} onClick={() => setTool("highlighter")} label="Highlighter">
          <path d="M4 20h6M6 16l8-8 3 3-8 8H6v-3Z" />
        </ToolButton>
        <ToolButton active={tool === "eraser"} onClick={() => setTool("eraser")} label="Eraser">
          <path d="M4 15l8-8 6 6-6 6H8l-4-4Z" />
        </ToolButton>
        <ToolButton active={tool === "rect"} onClick={() => setTool("rect")} label="Rectangle">
          <rect x="4" y="6" width="16" height="12" rx="1" />
        </ToolButton>
        <ToolButton active={tool === "ellipse"} onClick={() => setTool("ellipse")} label="Ellipse">
          <ellipse cx="12" cy="12" rx="8" ry="6" />
        </ToolButton>
        <ToolButton active={tool === "text"} onClick={() => setTool("text")} label="Text">
          <path d="M5 5h14M12 5v14" />
        </ToolButton>

        <span className="w-px h-6 bg-line mx-1" />

        {COLORS.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            className={`w-6 h-6 rounded-full border-2 shrink-0 ${color === c ? "border-ink" : "border-line"}`}
            style={{ backgroundColor: c }}
            aria-label={`Colour ${c}`}
          />
        ))}
        <input
          type="range"
          min={1}
          max={10}
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="w-20 accent-brand"
          aria-label="Pen size"
        />

        <span className="w-px h-6 bg-line mx-1" />

        <IconButton onClick={undo} label="Undo" disabled={active.index < 0}>
          <path d="M9 7 4 12l5 5M4 12h11a5 5 0 0 1 0 10h-1" />
        </IconButton>
        <IconButton onClick={redo} label="Redo" disabled={active.index >= active.history.length - 1}>
          <path d="M15 7l5 5-5 5M20 12H9a5 5 0 0 0 0 10h1" />
        </IconButton>

        <span className="w-px h-6 bg-line mx-1" />

        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
        <IconButton onClick={() => fileInputRef.current?.click()} label="Upload image">
          <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
        </IconButton>
        <IconButton onClick={exportPng} label="Export as PNG">
          <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3M12 3v12M7 10l5 5 5-5" />
        </IconButton>

        <span className="w-px h-6 bg-line mx-1" />

        <div className="flex items-center gap-1 ml-auto font-mono text-xs text-ink-soft">
          <button onClick={() => setZoom((z) => Math.max(50, z - 10))} className="px-2 py-1 hover:text-ink">
            −
          </button>
          {zoom}%
          <button onClick={() => setZoom((z) => Math.min(200, z + 10))} className="px-2 py-1 hover:text-ink">
            +
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-slate-soft/40">
        <canvas
          ref={canvasRef}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerLeave={up}
          style={{
            width: `${(BOARD_W * zoom) / 100}px`,
            height: `${(BOARD_H * zoom) / 100}px`,
            touchAction: "none",
            cursor: tool === "select" ? "default" : tool === "text" ? "text" : "crosshair",
          }}
          className="bg-paper-raised block"
        />
      </div>
    </div>
  );
}

function ToolButton({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`p-2 rounded-lg ${active ? "bg-brand-soft text-brand-strong" : "text-ink-soft hover:bg-slate-soft"}`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </button>
  );
}

function IconButton({
  onClick,
  label,
  disabled,
  children,
}: {
  onClick: () => void;
  label: string;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      disabled={disabled}
      className="p-2 rounded-lg text-ink-soft hover:bg-slate-soft disabled:opacity-30 disabled:hover:bg-transparent"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </button>
  );
}
