import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import McpPage from "@/components/mcp/McpPage";

/* Ockno's connector for AI apps, as a page a person can act on: pick the app, follow three steps,
   try a prompt. /ai-apps is the full write-up of what a connected app can and can't do; the words
   here are in lib/mcp.ts and must not say more than that page does. */

export const metadata: Metadata = {
  title: "Ockno MCP: your leads, ads and video ads inside Claude and other AI apps | Ockno",
  description:
    "Connect Ockno to Claude, ChatGPT, Claude Code, Cursor or Antigravity in three steps, choose what the app may do, and ask about your leads, ads, follow-up, website and video ads in your own words.",
  alternates: { canonical: "/mcp" },
};

export default function Mcp() {
  return (
    <>
      <Nav />
      <main className="relative z-10 bg-page">
        <McpPage />
      </main>
      <Footer />
    </>
  );
}
