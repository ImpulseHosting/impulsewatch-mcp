import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MCP_TOOLS, McpApiClient, handleJsonRpcMessage } from "./server.mjs";

describe("@impulsewatch/mcp (Model Context Protocol Server)", () => {
  it("handles initialize, tools/list, and tools/call cleanly over JSON-RPC 2.0", async () => {
    const client = new McpApiClient({
      apiKey: "iw_mcp_test",
      fetchImpl: async (url) => {
        if (url.includes("/v1/monitors/m1/test")) {
          return new Response(JSON.stringify({ result: { status: "up", latency_ms: 88 } }), { status: 200 });
        }
        if (url.includes("/v1/monitors/m1/sla")) {
          return new Response(JSON.stringify({ windows: [{ window: "30d", uptime_pct: 99.99 }] }), { status: 200 });
        }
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
    assert.equal(MCP_TOOLS.length, 14);
    assert.ok(list.result.tools.some((t) => t.name === "create_maintenance_window"));
    assert.ok(list.result.tools.some((t) => t.name === "run_live_probe"));
    assert.ok(list.result.tools.some((t) => t.name === "get_monitor_sla"));

    const probe = await handleJsonRpcMessage(
      { jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "run_live_probe", arguments: { monitor_id: "m1" } } },
      client,
    );
    assert.equal(probe.result.isError, false);
    assert.match(probe.result.content[0].text, /88/);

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
    assert.match(call.result.content[0].text, /_untrusted_data_notice/);

    // M20: All tools expose MCP annotations, and readOnly mode hides & blocks mutating tools.
    assert.ok(list.result.tools.every((t) => t.annotations && typeof t.annotations.readOnlyHint === "boolean"));
    const roList = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 5, method: "tools/list" }, client, { readOnly: true });
    assert.ok(!roList.result.tools.some((t) => t.name === "toggle_monitor_pause"));
    assert.ok(roList.result.tools.some((t) => t.name === "list_monitors"));

    const roBlocked = await handleJsonRpcMessage(
      { jsonrpc: "2.0", id: 6, method: "tools/call", params: { name: "toggle_monitor_pause", arguments: { monitor_id: "m1", action: "pause" } } },
      client,
      { readOnly: true },
    );
    assert.equal(roBlocked.result.isError, true);
    assert.match(roBlocked.result.content[0].text, /read-only MCP mode/i);
  });
});
