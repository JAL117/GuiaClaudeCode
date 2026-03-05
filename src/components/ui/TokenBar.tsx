import React from "react";

interface TokenBarProps {
  level: number;
  max?: number;
  color: string;
}

export const TokenBar: React.FC<TokenBarProps> = ({ level, max = 4, color }) => (
  <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
    {Array.from({ length: max }).map((_, i) => (
      <div key={i} style={{
        width: 20, height: 8, borderRadius: 4,
        background: i < Math.ceil(level) ? (i < level ? color : `${color}60`) : "#E2E8F0",
        transition: "background 0.3s",
      }} />
    ))}
    <span style={{ fontSize: 10, color: "#64748B", marginLeft: 6 }}>~{level}x base</span>
  </div>
);
