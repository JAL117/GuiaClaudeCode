import React from "react";

interface TagProps {
  text: string;
  bg: string;
  color: string;
  border: string;
}

export const Tag: React.FC<TagProps> = ({ text, bg, color, border }) => (
  <span style={{
    display: "inline-block", padding: "3px 10px", borderRadius: 6,
    background: bg, color, border: `1px solid ${border}`,
    fontSize: 11, fontWeight: 500, margin: "2px 4px 2px 0", whiteSpace: "nowrap",
  }}>{text}</span>
);
