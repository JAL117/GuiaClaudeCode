import React from "react";

interface SectionProps {
  title: string;
  children: React.ReactNode;
  color: string;
}

export const Section: React.FC<SectionProps> = ({ title, children, color }) => (
  <div style={{ marginBottom: 16 }}>
    <h3 style={{
      fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em",
      color, marginBottom: 8, display: "flex", alignItems: "center", gap: 6,
    }}>
      <span style={{ width: 16, height: 2, background: color, display: "inline-block", borderRadius: 1 }} />
      {title}
    </h3>
    {children}
  </div>
);
