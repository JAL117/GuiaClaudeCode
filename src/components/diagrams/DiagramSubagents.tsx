import React from "react";

export const DiagramSubagents: React.FC = () => (
  <svg viewBox="0 0 520 480" style={{ width: "100%", maxWidth: 520 }}>
    <defs>
      <filter id="sh2"><feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.1" /></filter>
      <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#8B5CF6" /><stop offset="100%" stopColor="#7C3AED" />
      </linearGradient>
      <marker id="a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0L10 5L0 10z" fill="#8B5CF6" />
      </marker>
      <marker id="a2r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0L10 5L0 10z" fill="#C4B5FD" />
      </marker>
      <pattern id="dots2" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="0.8" fill="#8B5CF620" />
      </pattern>
    </defs>

    <rect x="0" y="0" width="520" height="480" rx="16" fill="#FAFAFE" />
    <rect x="0" y="0" width="520" height="480" rx="16" fill="url(#dots2)" />

    {/* Central agent */}
    <rect x="150" y="18" width="220" height="68" rx="14" fill="url(#g2)" filter="url(#sh2)" />
    <text x="260" y="45" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="15" fill="white">{"\ud83e\udde0"} Agente Central</text>
    <text x="260" y="63" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#DDD6FE">{`Tu sesi\u00f3n principal \u00b7 Orquesta todo`}</text>
    <text x="260" y="76" textAnchor="middle" fontFamily="system-ui" fontSize="9" fill="#C4B5FD">Opus / Sonnet configurable</text>

    {/* Dispatch label */}
    <rect x="205" y="96" width="110" height="20" rx="10" fill="#EDE9FE" stroke="#DDD6FE" strokeWidth="1" />
    <text x="260" y="110" textAnchor="middle" fontFamily="system-ui" fontSize="9" fontWeight="600" fill="#7C3AED">Task tool dispatch</text>

    {/* Arrows down */}
    <line x1="260" y1="116" x2="260" y2="148" stroke="#8B5CF6" strokeWidth="2" markerEnd="url(#a2)" />
    <path d="M260 116 L260 130 L95 130 L95 148" fill="none" stroke="#8B5CF6" strokeWidth="2" markerEnd="url(#a2)" />
    <path d="M260 116 L260 130 L425 130 L425 148" fill="none" stroke="#8B5CF6" strokeWidth="2" markerEnd="url(#a2)" />

    {/* Sub-agents */}
    {[
      { cx: 95, label: "Sub-Agent A", role: "Frontend", emoji: "\ud83c\udfa8", model: "Sonnet" },
      { cx: 260, label: "Sub-Agent B", role: "Backend", emoji: "\u2699\ufe0f", model: "Sonnet" },
      { cx: 425, label: "Sub-Agent C", role: "Testing", emoji: "\ud83e\uddea", model: "Haiku" },
    ].map((sa, i) => (
      <g key={i}>
        <rect x={sa.cx - 72} y="152" width="144" height="72" rx="12" fill="white" stroke="#8B5CF6" strokeWidth="2" filter="url(#sh2)" />
        <rect x={sa.cx - 72} y="152" width="144" height="24" rx="12" fill="#EDE9FE" />
        <rect x={sa.cx - 72} y="164" width="144" height="12" fill="#EDE9FE" />
        <text x={sa.cx} y="170" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="11" fill="#6D28D9">{sa.emoji} {sa.label}</text>
        <text x={sa.cx} y="195" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#475569">{sa.role}</text>
        <text x={sa.cx} y="212" textAnchor="middle" fontFamily="system-ui" fontSize="9" fill="#A78BFA">modelo: {sa.model}</text>

        <line x1={sa.cx + 20} y1="152" x2={sa.cx + 20} y2="130" stroke="#C4B5FD" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#a2r)" />
      </g>
    ))}

    <text x="50" y="145" fontFamily="system-ui" fontSize="8" fill="#A78BFA">{`tarea \u2192`}</text>
    <text x="50" y="155" fontFamily="system-ui" fontSize="8" fill="#C4B5FD">{`\u2190 resultado`}</text>

    {/* No lateral comm */}
    <rect x="115" y="240" width="290" height="30" rx="15" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1.2" />
    <text x="260" y="260" textAnchor="middle" fontFamily="system-ui" fontSize="11" fontWeight="600" fill="#DC2626">{"\ud83d\udeab"} Sin comunicaci{"\u00f3"}n lateral entre sub-agentes</text>

    {/* Execution modes */}
    <rect x="30" y="288" width="460" height="80" rx="12" fill="white" stroke="#DDD6FE" strokeWidth="1.5" filter="url(#sh2)" />
    <text x="260" y="310" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="12" fill="#6D28D9">{`Modos de ejecuci\u00f3n`}</text>

    {[
      { label: "Paralelo", detail: "Tareas independientes al mismo tiempo", x: 120, color: "#22C55E" },
      { label: "Secuencial", detail: "Con dependencias entre tareas", x: 260, color: "#F59E0B" },
      { label: "Background", detail: "Tareas de larga duraci\u00f3n", x: 400, color: "#8B5CF6" },
    ].map((m) => (
      <g key={m.label}>
        <circle cx={m.x - 55} cy="338" r="4" fill={m.color} />
        <text x={m.x - 45} y="342" fontFamily="system-ui" fontSize="10" fontWeight="600" fill="#334155">{m.label}</text>
        <text x={m.x - 45} y="356" fontFamily="system-ui" fontSize="8.5" fill="#64748B">{m.detail}</text>
      </g>
    ))}

    {/* Workflow */}
    <rect x="50" y="388" width="420" height="38" rx="10" fill="#EDE9FE" stroke="#DDD6FE" strokeWidth="1" />
    {["\u2460 Dispatch", "\u2461 Ejecuci\u00f3n \u2225", "\u2462 Reporte", "\u2463 S\u00edntesis"].map((s, i) => (
      <g key={i}>
        <text x={100 + i * 105} y="412" textAnchor="middle" fontFamily="system-ui" fontSize="10" fontWeight="600" fill="#6D28D9">{s}</text>
        {i < 3 && <text x={153 + i * 105} y="412" fontFamily="system-ui" fontSize="10" fill="#A78BFA">{"\u2192"}</text>}
      </g>
    ))}

    <rect x="90" y="442" width="340" height="24" rx="12" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="1" />
    <text x="260" y="458" textAnchor="middle" fontFamily="'SF Mono',monospace" fontSize="9" fill="#7C3AED">CLAUDE_CODE_SUBAGENT_MODEL=claude-sonnet-4-5-20250929</text>
  </svg>
);
