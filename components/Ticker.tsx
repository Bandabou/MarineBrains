"use client";

interface Props {
  items: string[];
  speed?: number;
  color?: string;
}

export default function Ticker({ items, speed = 30, color = "#00e5ff" }: Props) {
  const repeated = [...items, ...items, ...items];

  return (
    <div
      style={{
        overflow: "hidden",
        borderTop: "1px solid rgba(0,229,255,0.1)",
        borderBottom: "1px solid rgba(0,229,255,0.1)",
        padding: "12px 0",
        background: "rgba(0,229,255,0.02)",
      }}
    >
      <div
        style={{
          display: "flex",
          whiteSpace: "nowrap",
          animation: `ticker-scroll ${speed}s linear infinite`,
          width: "max-content",
        }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "16px",
              marginRight: 40,
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: i % 2 === 0 ? color : "rgba(255,255,255,0.3)",
            }}
          >
            {item}
            <span style={{ color: color, opacity: 0.4 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
