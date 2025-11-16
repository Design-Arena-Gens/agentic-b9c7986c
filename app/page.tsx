"use client";

import { useState } from "react";
import { AuthGate } from "@/components/AuthGate";
import { AgentConsole } from "@/components/AgentConsole";

type Session = {
  name: string;
  focus: string;
};

export default function Home() {
  const [session, setSession] = useState<Session | null>(null);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "5vw",
        color: "white"
      }}
    >
      <div style={{ width: "min(1120px, 100%)" }}>
        {session ? (
          <AgentConsole profile={session} />
        ) : (
          <AuthGate
            onSuccess={(data) => {
              setSession(data);
            }}
          />
        )}
      </div>
    </main>
  );
}
