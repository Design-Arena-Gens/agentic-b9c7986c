import { FormEvent, useMemo, useState } from "react";
import { buildAnswer, type AgentAnswer } from "@/lib/responder";
import { ResourceCard } from "./ResourceCard";

type AgentConsoleProps = {
  profile: {
    name: string;
    focus: string;
  };
};

type Message = {
  sender: "user" | "agent";
  content: string | AgentAnswer;
};

export function AgentConsole({ profile }: AgentConsoleProps) {
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      sender: "agent",
      content: buildAnswer("").synopsis
    }
  ]);

  const [query, setQuery] = useState("");

  const latestAgentAnswer = useMemo(() => {
    const last = [...messages].reverse().find((message) => message.sender === "agent");
    return typeof last?.content === "object" ? (last.content as AgentAnswer) : null;
  }, [messages]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    const answer = buildAnswer(trimmed);

    setMessages((prev) => [
      ...prev,
      { sender: "user", content: trimmed },
      { sender: "agent", content: answer }
    ]);
    setQuery("");
  };

  return (
    <div style={{ display: "grid", gap: "1.75rem" }}>
      <header style={{ display: "grid", gap: "0.5rem" }}>
        <h1 style={{ margin: 0, fontSize: "2.25rem", fontWeight: 700 }}>
          Hey {profile.name}, let&apos;s explore AI around {profile.focus.toLowerCase()}.
        </h1>
        <p style={{ margin: 0, color: "#cbd5f5", fontSize: "1.05rem" }}>
          Ask me anything—tools, tutorials, workflows, safety tips. I will connect you with
          short, actionable guidance so you can apply AI the same day.
        </p>
      </header>

      <div
        className="glass"
        style={{
          padding: "2rem",
          display: "grid",
          gap: "1.25rem",
          gridTemplateColumns: "minmax(0, 1fr)",
          alignItems: "flex-start"
        }}
      >
        <div style={{ display: "grid", gap: "1.25rem" }}>
          <div
            style={{
              display: "grid",
              gap: "0.75rem"
            }}
          >
            {messages.map((message, index) => (
              <div
                key={index}
                style={{
                  justifySelf: message.sender === "user" ? "end" : "start",
                  maxWidth: "70%",
                  background:
                    message.sender === "user"
                      ? "linear-gradient(135deg, rgba(56, 189, 248, 0.9) 0%, rgba(59, 130, 246, 0.9) 100%)"
                      : "rgba(15, 23, 42, 0.65)",
                  color: message.sender === "user" ? "#0f172a" : "#e2e8f0",
                  padding: "1rem 1.1rem",
                  borderRadius:
                    message.sender === "user"
                      ? "18px 18px 4px 18px"
                      : "18px 18px 18px 4px",
                  border:
                    message.sender === "user"
                      ? "1px solid rgba(125, 211, 252, 0.6)"
                      : "1px solid rgba(148, 163, 184, 0.3)",
                  fontWeight: message.sender === "user" ? 600 : 500,
                  lineHeight: 1.55,
                  whiteSpace: "pre-wrap"
                }}
              >
                {typeof message.content === "string"
                  ? message.content
                  : message.content.synopsis}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              gap: "0.85rem",
              alignItems: "center"
            }}
          >
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ask about health AI, career tools, coding copilots…"
              style={{
                flex: 1,
                padding: "0.95rem 1.1rem",
                borderRadius: "14px",
                border: "1px solid rgba(148, 163, 184, 0.35)",
                background: "rgba(15, 23, 42, 0.55)",
                color: "white",
                fontSize: "1rem"
              }}
            />
            <button
              type="submit"
              style={{
                padding: "0.95rem 1.4rem",
                borderRadius: "12px",
                border: "none",
                background:
                  "linear-gradient(135deg, rgba(248, 113, 113, 1) 0%, rgba(244, 114, 182, 1) 100%)",
                color: "#0f172a",
                fontWeight: 700,
                fontSize: "1rem",
                cursor: "pointer"
              }}
            >
              Guide Me
            </button>
          </form>
        </div>

        {latestAgentAnswer && (
          <div>
            <ResourceCard resource={latestAgentAnswer.resource} />
            <div
              style={{
                marginTop: "1.5rem",
                padding: "1.25rem 1.5rem",
                borderRadius: "18px",
                border: "1px dashed rgba(125, 211, 252, 0.4)",
                background: "rgba(15, 23, 42, 0.45)",
                color: "#bae6fd",
                lineHeight: 1.6
              }}
            >
              <p style={{ margin: "0 0 0.5rem 0", fontWeight: 600, letterSpacing: "0.04em" }}>
                QUICK WINS
              </p>
              <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
                {latestAgentAnswer.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
