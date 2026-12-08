import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MCP_TOOLS, McpApiClient, handleJsonRpcMessage } from "./server.mjs";

describe("@impulsewatch/mcp (Model Context Protocol Server)", () => {
  it("handles initialize, tools/list, and tools/call cleanly over JSON-RPC 2.0", async () => {
    const client = new McpApiClient({
      apiKey: "iw_mcp_test",
      fetchImpl: async (url) => {
        if (url.includes("/v1/dashboard/overview")) {
          return new Response(JSON.stringify({ fleet_availability_pct: 99.95 }), { status: 200 });
        }
        if (url.includes("/v1/maintenance-windows")) {
          return new Response(JSON.stringify({ id: "mw_1", title: "Deploy v2" }), { status: 201 });
        }
        return new Response("{}", { status: 200 });
      },
    });

    const init = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 1, method: "initialize" }, client);
    assert.equal(init.result.serverInfo.name, "impulsewatch-mcp");

    const list = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 2, method: "tools/list" }, client);
    assert.equal(list.result.tools.length, MCP_TOOLS.length);
    assert.ok(list.result.tools.some((t) => t.name === "create_maintenance_window"));

    const call = await handleJsonRpcMessage(
      {
        jsonrpc: "2.0",
        id: 3,
        method: "tools/call",
        params: { name: "get_dashboard_overview", arguments: { range: "7d" } },
      },
      client,
    );
    assert.equal(call.result.isError, false);
    assert.match(call.result.content[0].text, /99\.95/);
  });
});
