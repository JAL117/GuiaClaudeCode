export interface Characteristic {
  text: string;
  icon: string;
}

export interface WorkflowStep {
  step: string;
  detail: string;
}

export interface SetupConfig {
  title: string;
  commands: string[];
}

export interface Mode {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  accentLight: string;
  accentMid: string;
  accentDark: string;
  icon: string;
  description: string;
  characteristics: Characteristic[];
  bestFor: string;
  setup: SetupConfig;
  workflow: WorkflowStep[];
  pros: string[];
  cons: string[];
  tokenCost: number;
}

export const modes: Mode[] = [
  {
    id: "single",
    title: "Sesi\u00f3n \u00danica",
    subtitle: "Un agente, un contexto",
    accent: "#0EA5E9",
    accentLight: "#E0F2FE",
    accentMid: "#BAE6FD",
    accentDark: "#0369A1",
    icon: "\u2b21",
    description:
      "La forma est\u00e1ndar de usar Claude Code. Una sola instancia ejecut\u00e1ndose en tu terminal con acceso completo al proyecto. Todo el trabajo es secuencial dentro de un \u00fanico context window.",
    characteristics: [
      { text: "Un solo context window con todo el historial", icon: "\ud83e\udde0" },
      { text: "Ejecuci\u00f3n secuencial \u2014 una tarea a la vez", icon: "\ud83d\udccb" },
      { text: "Lee autom\u00e1ticamente CLAUDE.md y .claude/settings.json", icon: "\ud83d\udcc4" },
      { text: "Acceso a herramientas: Bash, Editor, Web Search, MCP servers", icon: "\ud83d\udd27" },
      { text: "Modelo configurable (Opus, Sonnet, Haiku)", icon: "\u2699\ufe0f" },
      { text: "Soporta /commands personalizados del proyecto", icon: "\ud83d\udcac" },
    ],
    bestFor: "Bugs puntuales, refactors peque\u00f1os, generaci\u00f3n de archivos, preguntas sobre el codebase, commits y PRs.",
    setup: {
      title: "Inicio",
      commands: ["$ claude", '$ claude "fix the login bug"', "$ claude --model sonnet"],
    },
    workflow: [
      { step: "Prompt", detail: "El dev escribe la instrucci\u00f3n" },
      { step: "An\u00e1lisis", detail: "Claude lee archivos relevantes" },
      { step: "Ejecuci\u00f3n", detail: "Edita c\u00f3digo, ejecuta bash" },
      { step: "Resultado", detail: "Muestra cambios al dev" },
    ],
    pros: ["Bajo costo en tokens", "Sin overhead de coordinaci\u00f3n", "Contexto completo del historial", "Ideal para iteraci\u00f3n r\u00e1pida"],
    cons: ["Una tarea a la vez", "No paraleliza trabajo", "Context window finito"],
    tokenCost: 1,
  },
  {
    id: "subagents",
    title: "Sub-Agentes",
    subtitle: "Delegaci\u00f3n paralela",
    accent: "#8B5CF6",
    accentLight: "#EDE9FE",
    accentMid: "#DDD6FE",
    accentDark: "#6D28D9",
    icon: "\u2b22",
    description:
      "El agente central (tu sesi\u00f3n) delega tareas a workers especializados usando la Task tool. Cada sub-agente tiene su propio context window temporal, ejecuta y reporta de vuelta. No hay comunicaci\u00f3n lateral entre ellos.",
    characteristics: [
      { text: "Agente central orquesta y sintetiza resultados", icon: "\ud83e\udde0" },
      { text: "Workers paralelos o secuenciales seg\u00fan dependencias", icon: "\u26a1" },
      { text: "Cada sub-agente tiene context window propio y temporal", icon: "\ud83d\udce6" },
      { text: "Solo reportan al padre \u2014 sin comunicaci\u00f3n lateral", icon: "\u21a9\ufe0f" },
      { text: "Modelo configurable por sub-agente (CLAUDE_CODE_SUBAGENT_MODEL)", icon: "\u2699\ufe0f" },
      { text: "Se definen como archivos .md en .claude/agents/", icon: "\ud83d\udcc1" },
    ],
    bestFor: "Investigaci\u00f3n paralela, an\u00e1lisis multi-dominio, validaciones cruzadas, tareas independientes, linting + tests en paralelo.",
    setup: {
      title: "Configuraci\u00f3n",
      commands: [
        "# En CLAUDE.md \u2014 definir patrones de routing",
        "## Domain Parallel Patterns",
        "# Variable de entorno para modelo de sub-agentes",
        "export CLAUDE_CODE_SUBAGENT_MODEL=claude-sonnet-4-5-20250929",
        "# Agentes persistentes en .claude/agents/*.md",
      ],
    },
    workflow: [
      { step: "Dispatch", detail: "Central env\u00eda tarea con contexto" },
      { step: "Ejecuci\u00f3n", detail: "Sub-agentes trabajan en paralelo" },
      { step: "Reporte", detail: "Cada uno reporta resultado al padre" },
      { step: "S\u00edntesis", detail: "Central combina y responde al dev" },
    ],
    pros: ["Paralelismo real de trabajo", "Menor overhead que Teams", "Estable y production-ready", "Costo moderado en tokens"],
    cons: ["Sin comunicaci\u00f3n entre workers", "Contexto temporal (no preguntan)", "Central es bottleneck de coordinaci\u00f3n"],
    tokenCost: 2.5,
  },
  {
    id: "teams",
    title: "Agent Teams",
    subtitle: "Colaboraci\u00f3n multi-agente",
    accent: "#F59E0B",
    accentLight: "#FEF3C7",
    accentMid: "#FDE68A",
    accentDark: "#B45309",
    icon: "\u2b23",
    description:
      "M\u00faltiples instancias completas de Claude Code trabajando como equipo. Un Team Lead coordina, los Teammates se comunican directamente entre s\u00ed via sistema de inbox, y comparten una lista de tareas con tracking de dependencias.",
    characteristics: [
      { text: "Team Lead coordina, asigna y sintetiza", icon: "\ud83d\udc51" },
      { text: "Teammates con context window propio e independiente", icon: "\ud83e\uddd1\u200d\ud83d\udcbb" },
      { text: "Comunicaci\u00f3n directa entre teammates via SendMessage", icon: "\ud83d\udcac" },
      { text: "Task list compartida con estados y dependencias", icon: "\ud83d\udccb" },
      { text: "Delegate Mode: lead solo coordina, no implementa", icon: "\ud83c\udfaf" },
      { text: "Plan Approval: teammates deben aprobar plan antes de ejecutar", icon: "\u2705" },
      { text: "Split panes en tmux/iTerm2 para visualizaci\u00f3n", icon: "\ud83d\udda5\ufe0f" },
      { text: "Cada teammate lee CLAUDE.md de su working directory", icon: "\ud83d\udcc4" },
    ],
    bestFor: "Features cross-layer (frontend + backend + tests), debugging colaborativo tipo debate, refactors grandes, QA paralelo, revisi\u00f3n de PR con especialistas.",
    setup: {
      title: "Activaci\u00f3n",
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
      { step: "Ejecuci\u00f3n", detail: "Trabajan en paralelo, se comunican" },
      { step: "Coordinaci\u00f3n", detail: "Resuelven conflictos entre s\u00ed" },
      { step: "S\u00edntesis", detail: "Lead re\u00fane resultados" },
    ],
    pros: ["Comunicaci\u00f3n directa entre agentes", "Task list con dependencias", "Delegate mode y plan approval", "Ideal para trabajo cross-layer"],
    cons: ["Experimental (feb 2026)", "Alto costo en tokens (3-4x)", "No soporta nested teams", "Requiere tmux para split panes"],
    tokenCost: 4,
  },
];
