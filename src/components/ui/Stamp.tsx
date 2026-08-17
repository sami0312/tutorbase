type StampTone = "brand" | "amber" | "slate" | "brick";

const toneColor: Record<StampTone, string> = {
  brand: "#234D3A",
  amber: "#C1832B",
  slate: "#48586B",
  brick: "#A23B2E",
};

export function Stamp({
  label,
  tone = "brand",
}: {
  label: string;
  tone?: StampTone;
}) {
  return (
    <span className="stamp" style={{ color: toneColor[tone] }}>
      <span className="stamp-dot" />
      {label}
    </span>
  );
}
