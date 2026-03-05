import { useState } from "react";
import { modes } from "../data/modes";
import { DiagramSingle, DiagramSubagents, DiagramTeams } from "./diagrams";
import { Section, Tag, TokenBar } from "./ui";

export const ClaudeCodeModes: React.FC = () => {
  const [selected, setSelected] = useState("single");
  const current = modes.find((m) => m.id === selected)!;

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
          {`Gu\u00eda Arquitect\u00f3nica`}
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.03em", margin: 0, lineHeight: 1.2 }}>
          {`Claude Code \u2014 Modos de Operaci\u00f3n`}
        </h1>
        <p style={{ fontSize: 13, color: "#64748B", marginTop: 6 }}>
          {`De sesi\u00f3n simple a equipos multi-agente`}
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
      <Section title="Caracter\u00edsticas" color={current.accentDark}>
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
                <span>{"\u2713"}</span> {p}
              </div>
            ))}
          </div>
        </Section>
        <Section title="Limitaciones" color="#DC2626">
          <div style={{ background: "#FEF2F2", borderRadius: 10, padding: "10px 14px", border: "1px solid #FECACA" }}>
            {current.cons.map((c, i) => (
              <div key={i} style={{ fontSize: 12, color: "#B91C1C", padding: "3px 0", display: "flex", gap: 6 }}>
                <span>{"\u2717"}</span> {c}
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
                {["", "Sesi\u00f3n \u00danica", "Sub-Agentes", "Agent Teams"].map((h, i) => (
                  <th key={i} style={{
                    padding: "10px 12px", textAlign: i === 0 ? "left" : "center",
                    background: i === 0 ? "#F1F5F9" : [0, "#E0F2FE", "#EDE9FE", "#FEF3C7"][i] as string,
                    borderBottom: "2px solid #E2E8F0", fontWeight: 700, fontSize: 11,
                    color: ([0, "#0369A1", "#6D28D9", "#B45309"][i] as string) || "#475569",
                    borderTopLeftRadius: i === 0 ? 10 : 0,
                    borderTopRightRadius: i === 3 ? 10 : 0,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Instancias", "1", "1 + N workers", "1 lead + N mates"],
                ["Comunicaci\u00f3n", "N/A", "Solo al padre \u21a9\ufe0f", "Bidireccional \ud83d\udcac"],
                ["Contexto compartido", "\u2014", "No", "Task list + inbox"],
                ["Costo tokens", "~1x", "~2-3x", "~3-4x"],
                ["Persistencia", "Historial sesi\u00f3n", "Temporal", "Temporal"],
                ["Complejidad ideal", "Simple", "Media", "Alta / Cross-layer"],
                ["Modelo sub-agents", "N/A", "Configurable", "Hereda config"],
                ["Estado", "\u2705 Estable", "\u2705 Estable", "\u26a0\ufe0f Experimental"],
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
          {"\u00bfCu\u00e1l elegir?"}
        </h3>
        <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.8 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 6 }}>
            <Tag text="Sesi\u00f3n \u00danica" bg="#E0F2FE" color="#0369A1" border="#BAE6FD" />
            <span>{"\u2192"} Tarea enfocada, un solo dominio, iteraci{"\u00f3"}n r{"\u00e1"}pida</span>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 6 }}>
            <Tag text="Sub-Agentes" bg="#EDE9FE" color="#6D28D9" border="#DDD6FE" />
            <span>{"\u2192"} Tareas paralelas independientes, investigaci{"\u00f3"}n, validaci{"\u00f3"}n</span>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            <Tag text="Agent Teams" bg="#FEF3C7" color="#B45309" border="#FDE68A" />
            <span>{"\u2192"} Workers necesitan coordinarse entre s{"\u00ed"}, features multi-capa</span>
          </div>
        </div>
      </div>

      <p style={{ textAlign: "center", fontSize: 10, color: "#94A3B8", marginTop: 20, lineHeight: 1.6 }}>
        Agent Teams es experimental (feb 2026) {"\u00b7"} Flag: CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1
        <br />Fuente: docs.anthropic.com/claude-code
      </p>
    </div>
  );
};

export default ClaudeCodeModes;
