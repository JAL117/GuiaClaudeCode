import { useState } from "react";

/* ─────────────────────────────────────────────
   DATA
   ───────────────────────────────────────────── */
const modes = [
  {
    id: "single",
    title: "Sesión Única",
    subtitle: "Un agente, un contexto",
    accent: "#0EA5E9",
    accentLight: "#E0F2FE",
    accentMid: "#BAE6FD",
    accentDark: "#0369A1",
    icon: "⬡",
    description:
      "La forma estándar de usar Claude Code. Una sola instancia ejecutándose en tu terminal con acceso completo al proyecto. Todo el trabajo es secuencial dentro de un único context window.",
    characteristics: [
      { text: "Un solo context window con todo el historial", icon: "🧠" },
      { text: "Ejecución secuencial — una tarea a la vez", icon: "📋" },
      { text: "Lee automáticamente CLAUDE.md y .claude/settings.json", icon: "📄" },
      { text: "Acceso a herramientas: Bash, Editor, Web Search, MCP servers", icon: "🔧" },
      { text: "Modelo configurable (Opus, Sonnet, Haiku)", icon: "⚙️" },
      { text: "Soporta /commands personalizados del proyecto", icon: "💬" },
    ],
    bestFor: "Bugs puntuales, refactors pequeños, generación de archivos, preguntas sobre el codebase, commits y PRs.",
    setup: {
      title: "Inicio",
      commands: ["$ claude", '$ claude "fix the login bug"', "$ claude --model sonnet"],
    },
    workflow: [
      { step: "Prompt", detail: "El dev escribe la instrucción" },
      { step: "Análisis", detail: "Claude lee archivos relevantes" },
      { step: "Ejecución", detail: "Edita código, ejecuta bash" },
      { step: "Resultado", detail: "Muestra cambios al dev" },
    ],
    pros: ["Bajo costo en tokens", "Sin overhead de coordinación", "Contexto completo del historial", "Ideal para iteración rápida"],
    cons: ["Una tarea a la vez", "No paraleliza trabajo", "Context window finito"],
    tokenCost: 1,
  },
  {
    id: "subagents",
    title: "Sub-Agentes",
    subtitle: "Delegación paralela",
    accent: "#8B5CF6",
    accentLight: "#EDE9FE",
    accentMid: "#DDD6FE",
    accentDark: "#6D28D9",
    icon: "⬢",
    description:
      "El agente central (tu sesión) delega tareas a workers especializados usando la Task tool. Cada sub-agente tiene su propio context window temporal, ejecuta y reporta de vuelta. No hay comunicación lateral entre ellos.",
    characteristics: [
      { text: "Agente central orquesta y sintetiza resultados", icon: "🧠" },
      { text: "Workers paralelos o secuenciales según dependencias", icon: "⚡" },
      { text: "Cada sub-agente tiene context window propio y temporal", icon: "📦" },
      { text: "Solo reportan al padre — sin comunicación lateral", icon: "↩️" },
      { text: "Modelo configurable por sub-agente (CLAUDE_CODE_SUBAGENT_MODEL)", icon: "⚙️" },
      { text: "Se definen como archivos .md en .claude/agents/", icon: "📁" },
    ],
    bestFor: "Investigación paralela, análisis multi-dominio, validaciones cruzadas, tareas independientes, linting + tests en paralelo.",
    setup: {
      title: "Configuración",
      commands: [
        "# En CLAUDE.md — definir patrones de routing",
        "## Domain Parallel Patterns",
        "# Variable de entorno para modelo de sub-agentes",
        "export CLAUDE_CODE_SUBAGENT_MODEL=claude-sonnet-4-5-20250929",
        "# Agentes persistentes en .claude/agents/*.md",
      ],
    },
    workflow: [
      { step: "Dispatch", detail: "Central envía tarea con contexto" },
      { step: "Ejecución", detail: "Sub-agentes trabajan en paralelo" },
      { step: "Reporte", detail: "Cada uno reporta resultado al padre" },
      { step: "Síntesis", detail: "Central combina y responde al dev" },
    ],
    pros: ["Paralelismo real de trabajo", "Menor overhead que Teams", "Estable y production-ready", "Costo moderado en tokens"],
    cons: ["Sin comunicación entre workers", "Contexto temporal (no preguntan)", "Central es bottleneck de coordinación"],
    tokenCost: 2.5,
  },
  {
    id: "teams",
    title: "Agent Teams",
    subtitle: "Colaboración multi-agente",
    accent: "#F59E0B",
    accentLight: "#FEF3C7",
    accentMid: "#FDE68A",
    accentDark: "#B45309",
    icon: "⬣",
    description:
      "Múltiples instancias completas de Claude Code trabajando como equipo. Un Team Lead coordina, los Teammates se comunican directamente entre sí via sistema de inbox, y comparten una lista de tareas con tracking de dependencias.",
    characteristics: [
      { text: "Team Lead coordina, asigna y sintetiza", icon: "👑" },
      { text: "Teammates con context window propio e independiente", icon: "🧑‍💻" },
      { text: "Comunicación directa entre teammates via SendMessage", icon: "💬" },
      { text: "Task list compartida con estados y dependencias", icon: "📋" },
      { text: "Delegate Mode: lead solo coordina, no implementa", icon: "🎯" },
      { text: "Plan Approval: teammates deben aprobar plan antes de ejecutar", icon: "✅" },
      { text: "Split panes en tmux/iTerm2 para visualización", icon: "🖥️" },
      { text: "Cada teammate lee CLAUDE.md de su working directory", icon: "📄" },
    ],
    bestFor: "Features cross-layer (frontend + backend + tests), debugging colaborativo tipo debate, refactors grandes, QA paralelo, revisión de PR con especialistas.",
    setup: {
      title: "Activación",
      commands: [
        "# Habilitar feature experimental",
        "export CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1",
        "# O en settings.json:",
        '{ "env": { "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1" } }',
        "# tmux para split panes (opcional)",
        "$ tmux new -s team && claude",
      ],
    },
    workflow: [
      { step: "Spawn", detail: "Lead crea teammates con roles" },
      { step: "Planning", detail: "Teammates proponen planes" },
      { step: "Ejecución", detail: "Trabajan en paralelo, se comunican" },
      { step: "Coordinación", detail: "Resuelven conflictos entre sí" },
      { step: "Síntesis", detail: "Lead reúne resultados" },
    ],
    pros: ["Comunicación directa entre agentes", "Task list con dependencias", "Delegate mode y plan approval", "Ideal para trabajo cross-layer"],
    cons: ["Experimental (feb 2026)", "Alto costo en tokens (3-4x)", "No soporta nested teams", "Requiere tmux para split panes"],
    tokenCost: 4,
  },
];

/* ─────────────────────────────────────────────
   DIAGRAM COMPONENTS
   ───────────────────────────────────────────── */

const DiagramSingle = () => (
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
    <text x="240" y="103" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="14" fill="white">👤 Desarrollador</text>

    <line x1="240" y1="120" x2="240" y2="148" stroke="#0EA5E9" strokeWidth="2" markerEnd="url(#a1)" />
    <text x="262" y="138" fontFamily="system-ui" fontSize="9" fill="#64748B">prompt</text>

    {/* Claude Code main box */}
    <rect x="100" y="152" width="280" height="100" rx="14" fill="white" stroke="#0EA5E9" strokeWidth="2.5" filter="url(#sh1)" />
    <rect x="100" y="152" width="280" height="28" rx="14" fill="#E0F2FE" />
    <rect x="100" y="166" width="280" height="14" fill="#E0F2FE" />
    <text x="240" y="172" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="13" fill="#0369A1">Claude Code — Sesión Única</text>

    <text x="120" y="198" fontFamily="system-ui" fontSize="10" fill="#475569">🧠 Context window completo</text>
    <text x="120" y="215" fontFamily="system-ui" fontSize="10" fill="#475569">📄 CLAUDE.md + .claude/settings.json</text>
    <text x="120" y="232" fontFamily="system-ui" fontSize="10" fill="#475569">💬 Historial de toda la conversación</text>

    <line x1="240" y1="252" x2="240" y2="278" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />

    {/* Tools */}
    {[
      { label: "Bash", x: 68, emoji: "⌨️" },
      { label: "Editor", x: 164, emoji: "✏️" },
      { label: "Web", x: 256, emoji: "🌐" },
      { label: "MCP", x: 344, emoji: "🔌" },
      { label: "Git", x: 428, emoji: "📦" },
    ].map((t) => (
      <g key={t.label}>
        <rect x={t.x - 36} y="282" width="72" height="36" rx="8" fill="white" stroke="#BAE6FD" strokeWidth="1.5" filter="url(#sh1)" />
        <text x={t.x} y="305" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#0369A1">{t.emoji} {t.label}</text>
      </g>
    ))}
    <line x1="68" y1="278" x2="428" y2="278" stroke="#BAE6FD" strokeWidth="1" strokeDasharray="3 3" />

    {/* Workflow steps */}
    <rect x="50" y="338" width="380" height="44" rx="10" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="1" />
    {["① Prompt", "② Análisis", "③ Ejecución", "④ Resultado"].map((s, i) => (
      <g key={i}>
        <text x={90 + i * 95} y="365" textAnchor="middle" fontFamily="system-ui" fontSize="10" fontWeight="600" fill="#0369A1">{s}</text>
        {i < 3 && <text x={138 + i * 95} y="365" fontFamily="system-ui" fontSize="10" fill="#94A3B8">→</text>}
      </g>
    ))}
  </svg>
);

const DiagramSubagents = () => (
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
    <text x="260" y="45" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="15" fill="white">🧠 Agente Central</text>
    <text x="260" y="63" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#DDD6FE">Tu sesión principal · Orquesta todo</text>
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
      { cx: 95, label: "Sub-Agent A", role: "Frontend", emoji: "🎨", model: "Sonnet" },
      { cx: 260, label: "Sub-Agent B", role: "Backend", emoji: "⚙️", model: "Sonnet" },
      { cx: 425, label: "Sub-Agent C", role: "Testing", emoji: "🧪", model: "Haiku" },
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

    <text x="50" y="145" fontFamily="system-ui" fontSize="8" fill="#A78BFA">tarea →</text>
    <text x="50" y="155" fontFamily="system-ui" fontSize="8" fill="#C4B5FD">← resultado</text>

    {/* No lateral comm */}
    <rect x="115" y="240" width="290" height="30" rx="15" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1.2" />
    <text x="260" y="260" textAnchor="middle" fontFamily="system-ui" fontSize="11" fontWeight="600" fill="#DC2626">🚫 Sin comunicación lateral entre sub-agentes</text>

    {/* Execution modes */}
    <rect x="30" y="288" width="460" height="80" rx="12" fill="white" stroke="#DDD6FE" strokeWidth="1.5" filter="url(#sh2)" />
    <text x="260" y="310" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="12" fill="#6D28D9">Modos de ejecución</text>

    {[
      { label: "Paralelo", detail: "Tareas independientes al mismo tiempo", x: 120, color: "#22C55E" },
      { label: "Secuencial", detail: "Con dependencias entre tareas", x: 260, color: "#F59E0B" },
      { label: "Background", detail: "Tareas de larga duración", x: 400, color: "#8B5CF6" },
    ].map((m) => (
      <g key={m.label}>
        <circle cx={m.x - 55} cy="338" r="4" fill={m.color} />
        <text x={m.x - 45} y="342" fontFamily="system-ui" fontSize="10" fontWeight="600" fill="#334155">{m.label}</text>
        <text x={m.x - 45} y="356" fontFamily="system-ui" fontSize="8.5" fill="#64748B">{m.detail}</text>
      </g>
    ))}

    {/* Workflow */}
    <rect x="50" y="388" width="420" height="38" rx="10" fill="#EDE9FE" stroke="#DDD6FE" strokeWidth="1" />
    {["① Dispatch", "② Ejecución ∥", "③ Reporte", "④ Síntesis"].map((s, i) => (
      <g key={i}>
        <text x={100 + i * 105} y="412" textAnchor="middle" fontFamily="system-ui" fontSize="10" fontWeight="600" fill="#6D28D9">{s}</text>
        {i < 3 && <text x={153 + i * 105} y="412" fontFamily="system-ui" fontSize="10" fill="#A78BFA">→</text>}
      </g>
    ))}

    <rect x="90" y="442" width="340" height="24" rx="12" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="1" />
    <text x="260" y="458" textAnchor="middle" fontFamily="'SF Mono',monospace" fontSize="9" fill="#7C3AED">CLAUDE_CODE_SUBAGENT_MODEL=claude-sonnet-4-5-20250929</text>
  </svg>
);

const DiagramTeams = () => (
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
    <text x="270" y="40" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="15" fill="white">👑 Team Lead</text>
    <text x="270" y="57" textAnchor="middle" fontFamily="system-ui" fontSize="10" fill="#FEF3C7">Coordina · Asigna · Sintetiza</text>
    <text x="270" y="72" textAnchor="middle" fontFamily="system-ui" fontSize="9" fill="#FDE68A">Puede activarse Delegate Mode</text>

    {/* Connections */}
    <line x1="270" y1="82" x2="270" y2="130" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#a3)" />
    <path d="M270 82 L270 106 L90 106 L90 130" fill="none" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#a3)" />
    <path d="M270 82 L270 106 L450 106 L450 130" fill="none" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#a3)" />

    {/* Teammates */}
    {[
      { cx: 90, label: "Teammate A", role: "API Layer", emoji: "⚙️" },
      { cx: 270, label: "Teammate B", role: "Frontend", emoji: "🎨" },
      { cx: 450, label: "Teammate C", role: "Tests / QA", emoji: "🧪" },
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
    <text x="270" y="228" textAnchor="middle" fontFamily="system-ui" fontSize="8" fill="#D97706">Comunicación directa entre cualquier teammate</text>

    {/* Green comm zone */}
    <rect x="40" y="240" width="460" height="28" rx="14" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.2" />
    <text x="270" y="259" textAnchor="middle" fontFamily="system-ui" fontSize="11" fontWeight="600" fill="#065F46">✅ Comunicación bidireccional via sistema de inbox</text>

    {/* Shared Task List */}
    <rect x="80" y="284" width="380" height="108" rx="12" fill="white" stroke="#FDE68A" strokeWidth="2" filter="url(#sh3)" />
    <rect x="80" y="284" width="380" height="28" rx="12" fill="#FEF3C7" />
    <rect x="80" y="300" width="380" height="12" fill="#FEF3C7" />
    <text x="270" y="303" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="12" fill="#92400E">📋 Task List Compartida</text>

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
        {t.status === "done" && <text x="104" y={t.y + 3.5} textAnchor="middle" fontSize="7" fill="white">✓</text>}
        <text x="120" y={t.y + 4} fontFamily="system-ui" fontSize="10" fill="#334155">{t.text}</text>
        <text x="430" y={t.y + 4} textAnchor="end" fontFamily="system-ui" fontSize="9" fill="#B45309">← {t.owner}</text>
      </g>
    ))}

    {/* Features */}
    {[
      { label: "Delegate Mode", icon: "🎯", x: 80, tip: "Lead solo coordina" },
      { label: "Plan Approval", icon: "✅", x: 210, tip: "Aprobación previa" },
      { label: "Split Panes", icon: "🖥️", x: 340, tip: "tmux / iTerm2" },
    ].map((f) => (
      <g key={f.label}>
        <rect x={f.x - 4} y="410" width="130" height="42" rx="10" fill="#FEF3C7" stroke="#FBBF24" strokeWidth="1.2" />
        <text x={f.x + 61} y="428" textAnchor="middle" fontFamily="system-ui" fontSize="10" fontWeight="700" fill="#92400E">{f.icon} {f.label}</text>
        <text x={f.x + 61} y="444" textAnchor="middle" fontFamily="system-ui" fontSize="8" fill="#B45309">{f.tip}</text>
      </g>
    ))}

    {/* Workflow */}
    <rect x="30" y="470" width="480" height="36" rx="10" fill="#FEF3C7" stroke="#FDE68A" strokeWidth="1" />
    {["① Spawn", "② Plan", "③ Ejecución ∥", "④ Coord.", "⑤ Síntesis"].map((s, i) => (
      <g key={i}>
        <text x={75 + i * 96} y="493" textAnchor="middle" fontFamily="system-ui" fontSize="10" fontWeight="600" fill="#92400E">{s}</text>
        {i < 4 && <text x={123 + i * 96} y="493" fontFamily="system-ui" fontSize="9" fill="#D97706">→</text>}
      </g>
    ))}

    <rect x="145" y="522" width="250" height="24" rx="12" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1.2" />
    <text x="270" y="538" textAnchor="middle" fontFamily="system-ui" fontSize="10" fontWeight="600" fill="#DC2626">⚠️ Experimental (feb 2026) · Requiere flag</text>
  </svg>
);

/* ─────────────────────────────────────────────
   UI COMPONENTS
   ───────────────────────────────────────────── */

const Section = ({ title, children, color }) => (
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

const Tag = ({ text, bg, color, border }) => (
  <span style={{
    display: "inline-block", padding: "3px 10px", borderRadius: 6,
    background: bg, color, border: `1px solid ${border}`,
    fontSize: 11, fontWeight: 500, margin: "2px 4px 2px 0", whiteSpace: "nowrap",
  }}>{text}</span>
);

const TokenBar = ({ level, max = 4, color }) => (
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

/* ─────────────────────────────────────────────
   MAIN
   ───────────────────────────────────────────── */

export default function ClaudeCodeModes() {
  const [selected, setSelected] = useState("single");
  const current = modes.find((m) => m.id === selected);

  return (
    <div style={{
      fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
      maxWidth: 620, margin: "0 auto", padding: "20px 16px",
      color: "#1E293B", background: "#FFFFFF", minHeight: "100vh",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "#94A3B8", marginBottom: 6 }}>
          Guía Arquitectónica
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.03em", margin: 0, lineHeight: 1.2 }}>
          Claude Code — Modos de Operación
        </h1>
        <p style={{ fontSize: 13, color: "#64748B", marginTop: 6 }}>
          De sesión simple a equipos multi-agente
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 24, justifyContent: "center", flexWrap: "wrap" }}>
        {modes.map((m) => {
          const active = selected === m.id;
          return (
            <button key={m.id} onClick={() => setSelected(m.id)} style={{
              padding: "10px 18px", borderRadius: 12, cursor: "pointer", fontFamily: "inherit",
              border: active ? `2.5px solid ${m.accent}` : "2px solid #E2E8F0",
              background: active ? m.accentLight : "white",
              color: active ? m.accentDark : "#94A3B8",
              fontWeight: active ? 700 : 500, fontSize: 13,
              transition: "all 0.25s ease",
              boxShadow: active ? `0 2px 12px ${m.accent}20` : "none",
            }}>
              <span style={{ marginRight: 6, fontSize: 14 }}>{m.icon}</span>
              {m.title}
            </button>
          );
        })}
      </div>

      {/* Badge */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <span style={{
          display: "inline-block", padding: "5px 16px", borderRadius: 20,
          background: current.accentLight, color: current.accentDark,
          fontSize: 12, fontWeight: 700, border: `1px solid ${current.accentMid}`,
        }}>
          {current.subtitle}
        </span>
      </div>

      {/* Diagram */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 24, borderRadius: 16, overflow: "hidden" }}>
        {selected === "single" && <DiagramSingle />}
        {selected === "subagents" && <DiagramSubagents />}
        {selected === "teams" && <DiagramTeams />}
      </div>

      {/* Description */}
      <p style={{
        fontSize: 14, lineHeight: 1.7, color: "#334155",
        textAlign: "center", margin: "0 auto 24px", maxWidth: 520, padding: "0 8px",
      }}>
        {current.description}
      </p>

      {/* Characteristics */}
      <Section title="Características" color={current.accentDark}>
        <div style={{
          background: current.accentLight, borderRadius: 12, padding: "14px 18px",
          border: `1px solid ${current.accentMid}`,
        }}>
          {current.characteristics.map((c, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "flex-start", gap: 10, padding: "5px 0",
              fontSize: 13, color: "#334155", lineHeight: 1.4,
            }}>
              <span style={{ fontSize: 14, flexShrink: 0, marginTop: 1 }}>{c.icon}</span>
              <span>{c.text}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Workflow */}
      <Section title="Flujo de trabajo" color={current.accentDark}>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
          {current.workflow.map((w, i) => (
            <div key={i} style={{ flex: "1 1 0", minWidth: 80, textAlign: "center", display: "flex", alignItems: "stretch", gap: 4 }}>
              <div style={{
                background: current.accentLight, borderRadius: 10, padding: "10px 6px", flex: 1,
                border: `1px solid ${current.accentMid}`, minHeight: 60,
                display: "flex", flexDirection: "column", justifyContent: "center",
              }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: current.accentDark }}>{w.step}</div>
                <div style={{ fontSize: 10, color: "#64748B", marginTop: 3 }}>{w.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Setup */}
      <Section title={current.setup.title} color={current.accentDark}>
        <div style={{
          background: "#0F172A", borderRadius: 10, padding: "12px 16px",
          fontFamily: "'SF Mono', 'Fira Code', monospace",
        }}>
          {current.setup.commands.map((cmd, i) => (
            <div key={i} style={{
              fontSize: 11, lineHeight: 1.8,
              color: cmd.startsWith("#") ? "#64748B" : "#E2E8F0",
            }}>
              {cmd}
            </div>
          ))}
        </div>
      </Section>

      {/* Pros / Cons */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        <Section title="Ventajas" color="#16A34A">
          <div style={{ background: "#F0FDF4", borderRadius: 10, padding: "10px 14px", border: "1px solid #BBF7D0" }}>
            {current.pros.map((p, i) => (
              <div key={i} style={{ fontSize: 12, color: "#15803D", padding: "3px 0", display: "flex", gap: 6 }}>
                <span>✓</span> {p}
              </div>
            ))}
          </div>
        </Section>
        <Section title="Limitaciones" color="#DC2626">
          <div style={{ background: "#FEF2F2", borderRadius: 10, padding: "10px 14px", border: "1px solid #FECACA" }}>
            {current.cons.map((c, i) => (
              <div key={i} style={{ fontSize: 12, color: "#B91C1C", padding: "3px 0", display: "flex", gap: 6 }}>
                <span>✗</span> {c}
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* Token cost */}
      <Section title="Costo en tokens" color={current.accentDark}>
        <TokenBar level={current.tokenCost} color={current.accent} />
      </Section>

      {/* Best for */}
      <Section title="Ideal para" color={current.accentDark}>
        <div style={{
          background: "#F8FAFC", borderRadius: 10, padding: "12px 16px",
          border: "1px solid #E2E8F0", fontSize: 13, color: "#475569", lineHeight: 1.6,
        }}>
          {current.bestFor}
        </div>
      </Section>

      {/* Comparison Table */}
      <div style={{ marginTop: 28, marginBottom: 8 }}>
        <h2 style={{
          fontSize: 14, fontWeight: 700, textAlign: "center", color: "#334155",
          textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 14,
        }}>
          Comparativa
        </h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0, fontSize: 12 }}>
            <thead>
              <tr>
                {["", "Sesión Única", "Sub-Agentes", "Agent Teams"].map((h, i) => (
                  <th key={i} style={{
                    padding: "10px 12px", textAlign: i === 0 ? "left" : "center",
                    background: i === 0 ? "#F1F5F9" : [0, "#E0F2FE", "#EDE9FE", "#FEF3C7"][i],
                    borderBottom: "2px solid #E2E8F0", fontWeight: 700, fontSize: 11,
                    color: [0, "#0369A1", "#6D28D9", "#B45309"][i] || "#475569",
                    borderTopLeftRadius: i === 0 ? 10 : 0,
                    borderTopRightRadius: i === 3 ? 10 : 0,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Instancias", "1", "1 + N workers", "1 lead + N mates"],
                ["Comunicación", "N/A", "Solo al padre ↩️", "Bidireccional 💬"],
                ["Contexto compartido", "—", "No", "Task list + inbox"],
                ["Costo tokens", "~1x", "~2-3x", "~3-4x"],
                ["Persistencia", "Historial sesión", "Temporal", "Temporal"],
                ["Complejidad ideal", "Simple", "Media", "Alta / Cross-layer"],
                ["Modelo sub-agents", "N/A", "Configurable", "Hereda config"],
                ["Estado", "✅ Estable", "✅ Estable", "⚠️ Experimental"],
              ].map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} style={{
                      padding: "8px 12px", textAlign: ci === 0 ? "left" : "center",
                      borderBottom: "1px solid #F1F5F9",
                      fontWeight: ci === 0 ? 600 : 400, fontSize: 11,
                      color: ci === 0 ? "#334155" : "#475569",
                      background: ri % 2 === 0 ? "#FAFAFA" : "white",
                    }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Decision tree */}
      <div style={{
        marginTop: 24, background: "#F8FAFC", borderRadius: 14, padding: "18px 20px",
        border: "1px solid #E2E8F0",
      }}>
        <h3 style={{ fontSize: 13, fontWeight: 700, color: "#334155", marginBottom: 12, textAlign: "center" }}>
          ¿Cuál elegir?
        </h3>
        <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.8 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 6 }}>
            <Tag text="Sesión Única" bg="#E0F2FE" color="#0369A1" border="#BAE6FD" />
            <span>→ Tarea enfocada, un solo dominio, iteración rápida</span>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 6 }}>
            <Tag text="Sub-Agentes" bg="#EDE9FE" color="#6D28D9" border="#DDD6FE" />
            <span>→ Tareas paralelas independientes, investigación, validación</span>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            <Tag text="Agent Teams" bg="#FEF3C7" color="#B45309" border="#FDE68A" />
            <span>→ Workers necesitan coordinarse entre sí, features multi-capa</span>
          </div>
        </div>
      </div>

      <p style={{ textAlign: "center", fontSize: 10, color: "#94A3B8", marginTop: 20, lineHeight: 1.6 }}>
        Agent Teams es experimental (feb 2026) · Flag: CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1
        <br />Fuente: docs.anthropic.com/claude-code
      </p>
    </div>
  );
}
