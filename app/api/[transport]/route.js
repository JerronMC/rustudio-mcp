import { createMcpHandler } from "mcp-handler";
import { z } from "zod";

const handler = createMcpHandler(
  (server) => {
    server.tool("ping", "Test tool", { text: z.string() },
      async ({ text }) => ({ content: [{ type: "text", text: "pong: " + text }] }));
  },
  {},
  { basePath: "/api" }
);
export { handler as GET, handler as POST, handler as DELETE };
