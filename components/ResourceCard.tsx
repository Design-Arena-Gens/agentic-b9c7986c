import { type TopicResource } from "@/lib/topics";

type ResourceCardProps = {
  resource: TopicResource;
};

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <div
      className="glass"
      style={{
        display: "grid",
        gap: "1rem",
        padding: "1.5rem",
        borderRadius: "18px"
      }}
    >
      <div>
        <p style={{ color: "#38bdf8", fontSize: "0.8rem", marginBottom: "0.25rem" }}>
          TOPIC
        </p>
        <h3 style={{ margin: 0, fontSize: "1.35rem", fontWeight: 700 }}>
          {resource.label}
        </h3>
        <p style={{ marginTop: "0.5rem", marginBottom: 0, color: "#cbd5f5" }}>
          {resource.summary}
        </p>
      </div>

      <div>
        <p className="section-title">Watch</p>
        <a
          href={resource.youtube.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "1rem",
            borderRadius: "12px",
            background: "rgba(37, 99, 235, 0.18)",
            color: "#e0f2ff",
            border: "1px solid rgba(59, 130, 246, 0.35)",
            fontWeight: 600
          }}
        >
          <span>{resource.youtube.title}</span>
          <span style={{ fontSize: "0.85rem" }}>YouTube ↗</span>
        </a>
      </div>

      <div>
        <p className="section-title">Tool To Try</p>
        <div
          style={{
            display: "grid",
            gap: "0.75rem",
            padding: "1rem",
            borderRadius: "12px",
            border: "1px solid rgba(96, 165, 250, 0.35)",
            background: "rgba(15, 23, 42, 0.65)"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h4 style={{ margin: 0, fontSize: "1.1rem" }}>{resource.tool.name}</h4>
              <p style={{ margin: 0, color: "#93c5fd" }}>{resource.tool.description}</p>
            </div>
            <a
              href={resource.tool.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "0.6rem 0.9rem",
                borderRadius: "999px",
                background: "rgba(56, 189, 248, 0.2)",
                color: "#0ea5e9",
                fontWeight: 600
              }}
            >
              Visit
            </a>
          </div>
          <ul style={{ margin: 0, paddingLeft: "1rem", color: "#cbd5f5", lineHeight: 1.6 }}>
            {resource.tool.howTo.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
