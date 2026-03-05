import React from "react";

export const DiagramTeams: React.FC = () => (
  <svg viewBox="0 0 540 560" style={{ width: "100%", maxWidth: 540 }}>
    <defs>
      <filter id="sh3"><feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.1" /></filter>
      <linearGradient id="g3" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F59E0B" /><stop offset="100%" stopColor="#D97706" />
      </linearGradient>
      <marker id="a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0L10 5L0 10z" fill="#F59E0B" />
      </marker>
      <marker id="a3b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0L10 5L0 10z" fill="#FB923C" />
      </marker>
      <pattern id="dots3" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="0.8" fill="#F59E0B18" />
      </pattern>
    </defs>

    <rect x="0" y="0" width="540" height="560" rx="16" fill="#FFFDF7" />
    <rect x="0" y="0" width="540" height="560" rx="16" fill="url(#dots3)" />

    {/* Team Lead */}
    <rect x="160" y="14" width="220" height="68" rx="14" fill="url(#g3)" filter="url(#sh3)" />
    <text x="270" y="40" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="15" fill="white">{"\ud83d\udc51"} Team Lead</text>
    <text x="270" y="57" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#FEF3C7">{`Coordina \u00b7 Asigna \u00b7 Sintetiza`}</text>
    <text x="270" y="72" textAnchor="middle" fontFamily="system-ui" fontSize="9" fill="#FDE68A">Puede activarse Delegate Mode</text>

    {/* Connections */}
    <line x1="270" y1="82" x2="270" y2="130" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#a3)" />
    <path d="M270 82 L270 106 L90 106 L90 130" fill="none" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#a3)" />
    <path d="M270 82 L270 106 L450 106 L450 130" fill="none" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#a3)" />

    {/* Teammates */}
    {[
      { cx: 90, label: "Teammate A", role: "API Layer", emoji: "\u2699\ufe0f" },
      { cx: 270, label: "Teammate B", role: "Frontend", emoji: "\ud83c\udfa8" },
      { cx: 450, label: "Teammate C", role: "Tests / QA", emoji: "\ud83e\uddea" },
    ].map((tm) => (
      <g key={tm.label}>
        <rect x={tm.cx - 76} y="134" width="152" height="72" rx="12" fill="white" stroke="#F59E0B" strokeWidth="2" filter="url(#sh3)" />
        <rect x={tm.cx - 76} y="134" width="152" height="24" rx="12" fill="#FEF3C7" />
        <rect x={tm.cx - 76} y="146" width="152" height="12" fill="#FEF3C7" />
        <text x={tm.cx} y="152" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="11" fill="#92400E">{tm.emoji} {tm.label}</text>
        <text x={tm.cx} y="178" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#475569">{tm.role}</text>
        <text x={tm.cx} y="194" textAnchor="middle" fontFamily="system-ui" fontSize="9" fill="#B45309">context window propio</text>
      </g>
    ))}

    {/* Bidirectional communication */}
    <line x1="166" y1="162" x2="194" y2="162" stroke="#FB923C" strokeWidth="2" markerEnd="url(#a3b)" />
    <line x1="194" y1="172" x2="166" y2="172" stroke="#FDBA74" strokeWidth="1.5" markerEnd="url(#a3b)" />
    <text x="180" y="155" textAnchor="middle" fontFamily="system-ui" fontSize="7" fill="#D97706">SendMessage</text>

    <line x1="346" y1="162" x2="374" y2="162" stroke="#FB923C" strokeWidth="2" markerEnd="url(#a3b)" />
    <line x1="374" y1="172" x2="346" y2="172" stroke="#FDBA74" strokeWidth="1.5" markerEnd="url(#a3b)" />
    <text x="360" y="155" textAnchor="middle" fontFamily="system-ui" fontSize="7" fill="#D97706">SendMessage</text>

    <path d="M90 206 L90 218 L450 218 L450 206" fill="none" stroke="#FDBA74" strokeWidth="1.5" strokeDasharray="5 3" />
    <text x="270" y="228" textAnchor="middle" fontFamily="system-ui" fontSize="8" fill="#D97706">{`Comunicaci\u00f3n directa entre cualquier teammate`}</text>

    {/* Green comm zone */}
    <rect x="40" y="240" width="460" height="28" rx="14" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.2" />
    <text x="270" y="259" textAnchor="middle" fontFamily="system-ui" fontSize="11" fontWeight="600" fill="#065F46">{"\u2705"} Comunicaci{"\u00f3"}n bidireccional via sistema de inbox</text>

    {/* Shared Task List */}
    <rect x="80" y="284" width="380" height="108" rx="12" fill="white" stroke="#FDE68A" strokeWidth="2" filter="url(#sh3)" />
    <rect x="80" y="284" width="380" height="28" rx="12" fill="#FEF3C7" />
    <rect x="80" y="300" width="380" height="12" fill="#FEF3C7" />
    <text x="270" y="303" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="12" fill="#92400E">{"\ud83d\udccb"} Task List Compartida</text>

    {[
      { status: "done", text: "Definir interfaces API", owner: "A", y: 328 },
      { status: "active", text: "Implementar componentes UI", owner: "B", y: 346 },
      { status: "blocked", text: "Tests e2e (depende de interfaces)", owner: "C", y: 364 },
      { status: "pending", text: "Code review cruzado", owner: "Lead", y: 382 },
    ].map((t) => (
      <g key={t.text}>
        <circle cx="104" cy={t.y} r="5"
          fill={t.status === "done" ? "#22C55E" : t.status === "active" ? "#3B82F6" : t.status === "blocked" ? "#EF4444" : "#94A3B8"}
        />
        {t.status === "done" && <text x="104" y={t.y + 3.5} textAnchor="middle" fontSize="7" fill="white">{"\u2713"}</text>}
        <text x="120" y={t.y + 4} fontFamily="system-ui" fontSize="10" fill="#334155">{t.text}</text>
        <text x="430" y={t.y + 4} textAnchor="end" fontFamily="system-ui" fontSize="9" fill="#B45309">{`\u2190 ${t.owner}`}</text>
      </g>
    ))}

    {/* Features */}
    {[
      { label: "Delegate Mode", icon: "\ud83c\udfaf", x: 80, tip: "Lead solo coordina" },
      { label: "Plan Approval", icon: "\u2705", x: 210, tip: "Aprobaci\u00f3n previa" },
      { label: "Split Panes", icon: "\ud83d\udda5\ufe0f", x: 340, tip: "tmux / iTerm2" },
    ].map((f) => (
      <g key={f.label}>
        <rect x={f.x - 4} y="410" width="130" height="42" rx="10" fill="#FEF3C7" stroke="#FBBF24" strokeWidth="1.2" />
        <text x={f.x + 61} y="428" textAnchor="middle" fontFamily="system-ui" fontSize="10" fontWeight="700" fill="#92400E">{f.icon} {f.label}</text>
        <text x={f.x + 61} y="444" textAnchor="middle" fontFamily="system-ui" fontSize="8" fill="#B45309">{f.tip}</text>
      </g>
    ))}

    {/* Workflow */}
    <rect x="30" y="470" width="480" height="36" rx="10" fill="#FEF3C7" stroke="#FDE68A" strokeWidth="1" />
    {["\u2460 Spawn", "\u2461 Plan", "\u2462 Ejecuci\u00f3n \u2225", "\u2463 Coord.", "\u2464 S\u00edntesis"].map((s, i) => (
      <g key={i}>
        <text x={75 + i * 96} y="493" textAnchor="middle" fontFamily="system-ui" fontSize="10" fontWeight="600" fill="#92400E">{s}</text>
        {i < 4 && <text x={123 + i * 96} y="493" fontFamily="system-ui" fontSize="9" fill="#D97706">{"\u2192"}</text>}
      </g>
    ))}

    <rect x="145" y="522" width="250" height="24" rx="12" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1.2" />
    <text x="270" y="538" textAnchor="middle" fontFamily="system-ui" fontSize="10" fontWeight="600" fill="#DC2626">{"\u26a0\ufe0f"} Experimental (feb 2026) {"\u00b7"} Requiere flag</text>
  </svg>
);
