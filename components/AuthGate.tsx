import { FormEvent, useState } from "react";

type AuthGateProps = {
  onSuccess: (payload: { name: string; focus: string }) => void;
};

const interestAreas = [
  "AI in Health & Wellness",
  "Career & Productivity",
  "Finance & Investing",
  "Creative Projects",
  "Learning & Education",
  "Startups & Hustles"
];

export function AuthGate({ onSuccess }: AuthGateProps) {
  const [name, setName] = useState("");
  const [focus, setFocus] = useState(interestAreas[0]);
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("Let me know what to call you.");
      return;
    }

    onSuccess({ name: name.trim(), focus });
  };

  return (
    <div className="glass" style={{ padding: "2.5rem", maxWidth: 520, width: "100%" }}>
      <div style={{ marginBottom: "2rem" }}>
        <p style={{ fontSize: "0.85rem", letterSpacing: "0.08em", color: "#38bdf8" }}>
          WELCOME
        </p>
        <h1
          style={{
            fontSize: "2.5rem",
            margin: "0.5rem 0",
            fontWeight: 700,
            lineHeight: 1.1
          }}
        >
          Your AI Navigator
        </h1>
        <p style={{ color: "#cbd5f5", margin: 0 }}>
          I help you spot the right AI tools, master them quickly, and stay ahead of the curve.
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1.25rem" }}>
        <label style={{ display: "grid", gap: "0.5rem" }}>
          <span style={{ fontWeight: 600, color: "#cbd5f5" }}>How should I address you?</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Noor, Alex, Aisha…"
            style={{
              padding: "0.85rem 1rem",
              borderRadius: "12px",
              border: "1px solid rgba(148, 163, 184, 0.35)",
              background: "rgba(15, 23, 42, 0.55)",
              color: "white"
            }}
          />
        </label>

        <label style={{ display: "grid", gap: "0.5rem" }}>
          <span style={{ fontWeight: 600, color: "#cbd5f5" }}>Choose a focus area</span>
          <select
            value={focus}
            onChange={(event) => setFocus(event.target.value)}
            style={{
              padding: "0.85rem 1rem",
              borderRadius: "12px",
              border: "1px solid rgba(148, 163, 184, 0.35)",
              background: "rgba(15, 23, 42, 0.55)",
              color: "white"
            }}
          >
            {interestAreas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </label>

        {error && (
          <div
            role="alert"
            style={{
              padding: "0.75rem 1rem",
              borderRadius: "10px",
              background: "rgba(248, 113, 113, 0.12)",
              color: "#fecaca"
            }}
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          style={{
            padding: "0.9rem 1.2rem",
            borderRadius: "999px",
            border: "none",
            background:
              "linear-gradient(135deg, rgba(56, 189, 248, 1) 0%, rgba(59, 130, 246, 1) 100%)",
            color: "#0f172a",
            fontWeight: 700,
            fontSize: "1rem",
            cursor: "pointer",
            transition: "transform 0.2s ease"
          }}
        >
          Launch My Agent
        </button>
      </form>
    </div>
  );
}
