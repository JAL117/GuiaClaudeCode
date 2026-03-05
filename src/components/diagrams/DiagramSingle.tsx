import React from "react";

export const DiagramSingle: React.FC = () => (
  <svg viewBox="0 0 480 400" style={{ width: "100%", maxWidth: 480 }}>
    <defs>
      <filter id="sh1"><feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.1" /></filter>
      <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0EA5E9" /><stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
      <marker id="a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0L10 5L0 10z" fill="#0EA5E9" />
      </marker>
      <pattern id="dots1" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="0.8" fill="#0EA5E920" />
      </pattern>
    </defs>

    <rect x="0" y="0" width="480" height="400" rx="16" fill="#F8FAFC" />
    <rect x="0" y="0" width="480" height="400" rx="16" fill="url(#dots1)" />

    {/* Terminal */}
    <rect x="130" y="16" width="220" height="40" rx="8" fill="#0F172A" filter="url(#sh1)" />
    <circle cx="148" cy="36" r="4" fill="#EF4444" opacity="0.7" />
    <circle cx="162" cy="36" r="4" fill="#FBBF24" opacity="0.7" />
    <circle cx="176" cy="36" r="4" fill="#22C55E" opacity="0.7" />
    <text x="196" y="40" fontFamily="'SF Mono',monospace" fontSize="12" fill="#94A3B8">$ </text>
    <text x="210" y="40" fontFamily="'SF Mono',monospace" fontSize="12" fill="#38BDF8">claude</text>

    {/* Dev */}
    <rect x="170" y="76" width="140" height="44" rx="22" fill="url(#g1)" filter="url(#sh1)" />
    <text x="240" y="103" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="14" fill="white">{"\ud83d\udc64"} Desarrollador</text>

    <line x1="240" y1="120" x2="240" y2="148" stroke="#0EA5E9" strokeWidth="2" markerEnd="url(#a1)" />
    <text x="262" y="138" fontFamily="system-ui" fontSize="9" fill="#64748B">prompt</text>

    {/* Claude Code main box */}
    <rect x="100" y="152" width="280" height="100" rx="14" fill="white" stroke="#0EA5E9" strokeWidth="2.5" filter="url(#sh1)" />
    <rect x="100" y="152" width="280" height="28" rx="14" fill="#E0F2FE" />
    <rect x="100" y="166" width="280" height="14" fill="#E0F2FE" />
    <text x="240" y="172" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="13" fill="#0369A1">{`Claude Code \u2014 Sesi\u00f3n \u00danica`}</text>

    <text x="120" y="198" fontFamily="system-ui" fontSize="10" fill="#475569">{"\ud83e\udde0"} Context window completo</text>
    <text x="120" y="215" fontFamily="system-ui" fontSize="10" fill="#475569">{"\ud83d\udcc4"} CLAUDE.md + .claude/settings.json</text>
    <text x="120" y="232" fontFamily="system-ui" fontSize="10" fill="#475569">{"\ud83d\udcac"} Historial de toda la conversaci{"\u00f3"}n</text>

    <line x1="240" y1="252" x2="240" y2="278" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />

    {/* Tools */}
    {[
      { label: "Bash", x: 68, emoji: "\u2328\ufe0f" },
      { label: "Editor", x: 164, emoji: "\u270f\ufe0f" },
      { label: "Web", x: 256, emoji: "\ud83c\udf10" },
      { label: "MCP", x: 344, emoji: "\ud83d\udd0c" },
      { label: "Git", x: 428, emoji: "\ud83d\udce6" },
    ].map((t) => (
      <g key={t.label}>
        <rect x={t.x - 36} y="282" width="72" height="36" rx="8" fill="white" stroke="#BAE6FD" strokeWidth="1.5" filter="url(#sh1)" />
        <text x={t.x} y="305" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#0369A1">{t.emoji} {t.label}</text>
      </g>
    ))}
    <line x1="68" y1="278" x2="428" y2="278" stroke="#BAE6FD" strokeWidth="1" strokeDasharray="3 3" />

    {/* Workflow steps */}
    <rect x="50" y="338" width="380" height="44" rx="10" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="1" />
    {["\u2460 Prompt", "\u2461 An\u00e1lisis", "\u2462 Ejecuci\u00f3n", "\u2463 Resultado"].map((s, i) => (
      <g key={i}>
        <text x={90 + i * 95} y="365" textAnchor="middle" fontFamily="system-ui" fontSize="10" fontWeight="600" fill="#0369A1">{s}</text>
        {i < 3 && <text x={138 + i * 95} y="365" fontFamily="system-ui" fontSize="10" fill="#94A3B8">{"\u2192"}</text>}
      </g>
    ))}
  </svg>
);
