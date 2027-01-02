import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MCP_TOOLS, McpApiClient, handleJsonRpcMessage, isReadOnlyMode } from "./server.mjs";

describe("@impulsewatch/mcp (Model Context Protocol Server)", () => {
  it("handles initialize, tools/list, and tools/call cleanly over JSON-RPC 2.0", async () => {
    const requests = [];
    const client = new McpApiClient({
      apiKey: "iw_mcp_test",
      fetchImpl: async (url, init) => {
        requests.push({
          url,
          method: init?.method || "GET",
          body: init?.body ? JSON.parse(init.body) : null,
        });
        if (url.includes("/v1/workspace")) {
          return new Response(JSON.stringify({ ok: true, org_id: "org_1", workspace_name: "Primary Ops", tier: "pro" }), { status: 200 });
        }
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
          const payload = init?.body ? JSON.parse(init.body) : {};
          if (!payload.name) {
            return new Response(JSON.stringify({ error: "maintenance_window: name is required" }), { status: 400 });
          }
          return new Response(JSON.stringify({ id: "mw_1", name: payload.name }), { status: 201 });
        }
        if (url.includes("/v1/audit-log?")) {
          return new Response(JSON.stringify({ entries: [{ id: "aud_1", category: "changes" }] }), { status: 200 });
        }
        if (url.includes("/v1/vendor-radar/monitors/vr_1")) {
          return new Response(JSON.stringify({ id: "vr_1", vendor_slug: "stripe", muted_until: "2026-12-18T22:00:00Z" }), { status: 200 });
        }
        if (url.includes("/v1/vendor-radar/monitors")) {
          return new Response(JSON.stringify({ monitors: [{ id: "vr_1", vendor_slug: "stripe", last_effective_status: "operational" }] }), { status: 200 });
        }
        if (url.includes("/v1/vendor-radar/events")) {
          return new Response(JSON.stringify({ events: [{ vendor_slug: "vultr", new_status: "maintenance" }] }), { status: 200 });
        }
        if (url.includes("/v1/vendor-radar/suggestions")) {
          return new Response(JSON.stringify({ suggestions: [{ slug: "cloudflare", name: "Cloudflare" }] }), { status: 200 });
        }
        if (url.includes("/v1/groups")) {
          return new Response(JSON.stringify({ groups: [{ id: "grp_1", name: "Impulse Core" }] }), { status: 200 });
        }
        if (url.includes("/v1/intelligence/status")) {
          return new Response(JSON.stringify({ ok: true, trial_briefs_remaining: 4, ai_terms_accepted: true }), { status: 200 });
        }
        if (url.includes("/v1/anomalies")) {
          return new Response(JSON.stringify({ anomalies: [{ id: "an_1", kind: "header_drift", severity: "high" }] }), { status: 200 });
        }
        if (url.includes("/v1/intelligence/briefs")) {
          return new Response(JSON.stringify({ briefs: [{ id: "br_1", kind: "incident_root_cause", confidence: 0.96 }] }), { status: 200 });
        }
        if (url.includes("/v1/intelligence/analyze")) {
          return new Response(JSON.stringify({ ok: true, reused: false, credits_charged: 1, brief: { id: "br_2", summary: "Redis pool exhaustion" } }), { status: 200 });
        }
        if (url.includes("/v1/intelligence/audit-setup")) {
          return new Response(JSON.stringify({ ok: true, brief: { id: "br_3", kind: "setup_audit", summary: "Nginx proxy_read_timeout too low" } }), { status: 200 });
        }
        if (url.includes("/v1/databases/db_1/poll")) {
          return new Response(JSON.stringify({ ok: true, database: { id: "db_1", status: "up" } }), { status: 200 });
        }
        if (url.includes("/v1/databases/db_1/psql")) {
          return new Response(JSON.stringify({ ok: true, read_only: true, rows: [["users", "idx_users_lower_email"]] }), { status: 200 });
        }
        if (url.includes("/v1/databases/db_1")) {
          return new Response(JSON.stringify({ database: { id: "db_1", name: "Prod PG", engine: "postgres", status: "up" }, snapshots: [] }), { status: 200 });
        }
        if (url.includes("/v1/databases")) {
          return new Response(JSON.stringify({ databases: [{ id: "db_1", name: "Prod PG", engine: "postgres", status: "up" }], quota: { used: 1, limit: 10 } }), { status: 200 });
        }
        if (url.includes("/v1/deploys")) {
          return new Response(JSON.stringify({ ok: true, deploy: { id: "dep_1", service: "checkout-api", commit_sha: "a1b2c3d" } }), { status: 201 });
        }
        if (url.includes("/v1/locations")) {
          return new Response(JSON.stringify({ locations: [{ region: "us-central", city: "Dallas, TX" }, { region: "us-west", city: "Silicon Valley, CA" }], active_count: 5 }), { status: 200 });
        }
        if (url.includes("/v1/incidents/INC-1042/diagnose")) {
          return new Response(JSON.stringify({ incident_id: "INC-1042", credits_charged: 0, what_happened: "HTTP 503" }), { status: 200 });
        }
        if (url.includes("/v1/agents")) {
          return new Response(JSON.stringify({ agents: [{ id: "agt_1", hostname: "prod-web-01" }], quota: { plan: "agency", limit: 25, used: 1 } }), { status: 200 });
        }
        if (url.includes("/v1/synthetics/syn_1/run")) {
          return new Response(JSON.stringify({ run_id: "run_1", success: true }), { status: 200 });
        }
        if (url.includes("/v1/synthetics")) {
          return new Response(JSON.stringify({ synthetics: [{ id: "syn_1", name: "Checkout Flow" }] }), { status: 200 });
        }
        if (url.includes("/v1/rum/sites")) {
          return new Response(JSON.stringify({ sites: [{ id: "rum_1", name: "Storefront" }] }), { status: 200 });
        }
        return new Response("{}", { status: 200 });
      },
    });

    const init = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 1, method: "initialize" }, client);
    assert.equal(init.result.serverInfo.name, "impulsewatch-mcp");

    const list = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 2, method: "tools/list" }, client);
    assert.equal(list.result.tools.length, MCP_TOOLS.length);
    assert.equal(MCP_TOOLS.length, 43);
    assert.ok(list.result.tools.some((t) => t.name === "get_workspace_status"));
    assert.ok(list.result.tools.some((t) => t.name === "list_oncall_schedules"));
    assert.ok(list.result.tools.some((t) => t.name === "who_is_on_call"));
    assert.ok(list.result.tools.some((t) => t.name === "list_private_probes"));
    assert.ok(list.result.tools.some((t) => t.name === "create_private_probe"));
    assert.ok(list.result.tools.some((t) => t.name === "list_incident_groups"));
    assert.ok(list.result.tools.some((t) => t.name === "diagnose_incident_group"));
    assert.ok(list.result.tools.some((t) => t.name === "list_locations"));
    assert.ok(list.result.tools.some((t) => t.name === "diagnose_incident"));
    assert.ok(list.result.tools.some((t) => t.name === "list_agents"));
    assert.ok(list.result.tools.some((t) => t.name === "list_synthetics"));
    assert.ok(list.result.tools.some((t) => t.name === "trigger_synthetic_run"));
    assert.ok(list.result.tools.some((t) => t.name === "list_rum_sites"));
    assert.ok(list.result.tools.some((t) => t.name === "list_databases"));
    assert.ok(list.result.tools.some((t) => t.name === "get_database"));
    assert.ok(list.result.tools.some((t) => t.name === "poll_database"));
    assert.ok(list.result.tools.some((t) => t.name === "update_database_alert_rules"));
    assert.ok(list.result.tools.some((t) => t.name === "run_database_diagnostic"));
    assert.ok(list.result.tools.some((t) => t.name === "create_maintenance_window"));
    assert.ok(list.result.tools.some((t) => t.name === "run_live_probe"));
    assert.ok(list.result.tools.some((t) => t.name === "get_monitor_sla"));
    assert.ok(list.result.tools.some((t) => t.name === "list_vendor_radar"));
    assert.ok(list.result.tools.some((t) => t.name === "list_vendor_radar_events"));
    assert.ok(list.result.tools.some((t) => t.name === "get_vendor_radar_suggestions"));
    assert.ok(list.result.tools.some((t) => t.name === "list_monitor_groups"));
    assert.ok(list.result.tools.some((t) => t.name === "snooze_vendor_radar"));
    assert.ok(list.result.tools.some((t) => t.name === "get_intelligence_status"));
    assert.ok(list.result.tools.some((t) => t.name === "list_anomalies"));
    assert.ok(list.result.tools.some((t) => t.name === "get_intelligence_briefs"));
    assert.ok(list.result.tools.some((t) => t.name === "analyze_incident"));
    assert.ok(list.result.tools.some((t) => t.name === "record_deploy"));
    assert.ok(list.result.tools.some((t) => t.name === "audit_setup"));

    const vrList = await handleJsonRpcMessage(
      { jsonrpc: "2.0", id: 10, method: "tools/call", params: { name: "list_vendor_radar", arguments: {} } },
      client,
    );
    assert.equal(vrList.result.isError, false);
    assert.match(vrList.result.content[0].text, /stripe/);

    const grpList = await handleJsonRpcMessage(
      { jsonrpc: "2.0", id: 11, method: "tools/call", params: { name: "list_monitor_groups", arguments: {} } },
      client,
    );
    assert.equal(grpList.result.isError, false);
    assert.match(grpList.result.content[0].text, /Impulse Core/);

    const vrSnooze = await handleJsonRpcMessage(
      { jsonrpc: "2.0", id: 12, method: "tools/call", params: { name: "snooze_vendor_radar", arguments: { vendor_monitor_id: "vr_1", mute_minutes: 240 } } },
      client,
    );
    assert.equal(vrSnooze.result.isError, false);
    assert.match(vrSnooze.result.content[0].text, /muted_until/);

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

    // M20 + Anthropic Connectors Directory compliance: all 42 tools expose title + annotations.{title,readOnlyHint,destructiveHint},
    // and readOnly mode hides & blocks mutating tools.
    assert.ok(
      list.result.tools.every(
        (t) =>
          typeof t.title === "string" &&
          t.title.trim().length > 0 &&
          t.annotations &&
          typeof t.annotations.title === "string" &&
          t.annotations.title.trim().length > 0 &&
          typeof t.annotations.readOnlyHint === "boolean" &&
          typeof t.annotations.destructiveHint === "boolean",
      ),
    );
    const roList = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 5, method: "tools/list" }, client, { readOnly: true });
    assert.ok(!roList.result.tools.some((t) => t.name === "toggle_monitor_pause"));
    assert.ok(!roList.result.tools.some((t) => t.name === "snooze_vendor_radar"));
    assert.ok(roList.result.tools.some((t) => t.name === "list_monitors"));
    assert.ok(roList.result.tools.some((t) => t.name === "list_vendor_radar"));

    const roBlocked = await handleJsonRpcMessage(
      { jsonrpc: "2.0", id: 6, method: "tools/call", params: { name: "toggle_monitor_pause", arguments: { monitor_id: "m1", action: "pause" } } },
      client,
      { readOnly: true },
    );
    assert.equal(roBlocked.result.isError, true);
    assert.match(roBlocked.result.content[0].text, /read-only MCP mode/i);

    // Phase 3 AI Intelligence MCP tools (read-only allowed, mutating blocked in readOnly mode)
    const intelAnoms = await handleJsonRpcMessage(
      { jsonrpc: "2.0", id: 20, method: "tools/call", params: { name: "list_anomalies", arguments: { status: "open" } } },
      client,
      { readOnly: true },
    );
    assert.equal(intelAnoms.result.isError, false);
    assert.match(intelAnoms.result.content[0].text, /header_drift/);

    const intelAnalyze = await handleJsonRpcMessage(
      { jsonrpc: "2.0", id: 21, method: "tools/call", params: { name: "analyze_incident", arguments: { incident_id: "inc_1" } } },
      client,
    );
    assert.equal(intelAnalyze.result.isError, false);
    assert.match(intelAnalyze.result.content[0].text, /Redis pool exhaustion/);

    const intelAudit = await handleJsonRpcMessage(
      { jsonrpc: "2.0", id: 22, method: "tools/call", params: { name: "audit_setup", arguments: { config_kind: "nginx", filename: "nginx.conf", content: "proxy_read_timeout 2s;" } } },
      client,
    );
    assert.equal(intelAudit.result.isError, false);
    assert.match(intelAudit.result.content[0].text, /setup_audit/);

    const roAuditBlocked = await handleJsonRpcMessage(
      { jsonrpc: "2.0", id: 23, method: "tools/call", params: { name: "audit_setup", arguments: { content: "x" } } },
      client,
      { readOnly: true },
    );
    assert.equal(roAuditBlocked.result.isError, true);

    // P0-06: create_maintenance_window sends `name` (supporting both `name` and legacy `title`)
    const mwRes = await handleJsonRpcMessage(
      {
        jsonrpc: "2.0",
        id: 24,
        method: "tools/call",
        params: {
          name: "create_maintenance_window",
          arguments: { name: "Deploy v2", starts_at: "2026-12-20T06:00:00Z", ends_at: "2026-12-20T06:30:00Z" },
        },
      },
      client,
    );
    assert.equal(mwRes.result.isError, false);
    assert.match(mwRes.result.content[0].text, /Deploy v2/);

    const mwLegacy = await handleJsonRpcMessage(
      {
        jsonrpc: "2.0",
        id: 25,
        method: "tools/call",
        params: {
          name: "create_maintenance_window",
          arguments: { title: "Legacy Deploy", starts_at: "2026-12-20T06:00:00Z", ends_at: "2026-12-20T06:30:00Z" },
        },
      },
      client,
    );
    assert.equal(mwLegacy.result.isError, false);
    assert.match(mwLegacy.result.content[0].text, /Legacy Deploy/);

    // P0-08: list_audit_logs calls singular /v1/audit-log with category & q (and legacy action fallback)
    const auditLogs = await handleJsonRpcMessage(
      {
        jsonrpc: "2.0",
        id: 26,
        method: "tools/call",
        params: { name: "list_audit_logs", arguments: { limit: 10, category: "changes", q: "monitor" } },
      },
      client,
    );
    assert.equal(auditLogs.result.isError, false);
    assert.ok(requests.some((r) => r.url.includes("/v1/audit-log?limit=10&category=changes&q=monitor")));

    // Database Monitoring + Full Platform Parity + On-Call / Private Probes / Correlation / Workspace Status MCP tools (43 total)
    assert.equal(MCP_TOOLS.length, 43);
    const wsStatus = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 39, method: "tools/call", params: { name: "get_workspace_status", arguments: {} } }, client, { readOnly: true });
    assert.equal(wsStatus.result.isError, false);
    assert.match(wsStatus.result.content[0].text, /Primary Ops/);
    const ocList = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 40, method: "tools/call", params: { name: "list_oncall_schedules", arguments: {} } }, client, { readOnly: true });
    assert.equal(ocList.result.isError, false);
    const ppBlocked = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 41, method: "tools/call", params: { name: "create_private_probe", arguments: { name: "VPC" } } }, client, { readOnly: true });
    assert.equal(ppBlocked.result.isError, true);
    const ppList = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 42, method: "tools/call", params: { name: "list_private_probes", arguments: {} } }, client, { readOnly: true });
    assert.equal(ppList.result.isError, false);
    const igList = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 43, method: "tools/call", params: { name: "list_incident_groups", arguments: { status: "open" } } }, client, { readOnly: true });
    assert.equal(igList.result.isError, false);
    const dbList = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 27, method: "tools/call", params: { name: "list_databases", arguments: {} } }, client);
    assert.equal(dbList.result.isError, false);
    const dbGet = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 28, method: "tools/call", params: { name: "get_database", arguments: { database_id: "db_1", range: "7d" } } }, client);
    assert.equal(dbGet.result.isError, false);
    const dbDiag = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 29, method: "tools/call", params: { name: "run_database_diagnostic", arguments: { database_id: "db_1", command: "\\di" } } }, client, { readOnly: true });
    assert.equal(dbDiag.result.isError, false);
    const dbPollBlocked = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 30, method: "tools/call", params: { name: "poll_database", arguments: { database_id: "db_1" } } }, client, { readOnly: true });
    assert.equal(dbPollBlocked.result.isError, true);
    const dbRules = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 31, method: "tools/call", params: { name: "update_database_alert_rules", arguments: { database_id: "db_1", alert_preset: "intermediate" } } }, client);
    assert.equal(dbRules.result.isError, false);

    const locRes = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 32, method: "tools/call", params: { name: "list_locations", arguments: {} } }, client, { readOnly: true });
    assert.equal(locRes.result.isError, false);
    assert.match(locRes.result.content[0].text, /Silicon Valley/);
    const diagRes = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 33, method: "tools/call", params: { name: "diagnose_incident", arguments: { incident_id: "INC-1042" } } }, client, { readOnly: true });
    assert.equal(diagRes.result.isError, false);
    const agentsRes = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 34, method: "tools/call", params: { name: "list_agents", arguments: {} } }, client, { readOnly: true });
    assert.equal(agentsRes.result.isError, false);
    const synListRes = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 35, method: "tools/call", params: { name: "list_synthetics", arguments: {} } }, client, { readOnly: true });
    assert.equal(synListRes.result.isError, false);
    const synRunBlocked = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 36, method: "tools/call", params: { name: "trigger_synthetic_run", arguments: { synthetic_id: "syn_1" } } }, client, { readOnly: true });
    assert.equal(synRunBlocked.result.isError, true);
    const synRunOk = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 37, method: "tools/call", params: { name: "trigger_synthetic_run", arguments: { synthetic_id: "syn_1" } } }, client);
    assert.equal(synRunOk.result.isError, false);
    const rumRes = await handleJsonRpcMessage({ jsonrpc: "2.0", id: 38, method: "tools/call", params: { name: "list_rum_sites", arguments: {} } }, client, { readOnly: true });
    assert.equal(rumRes.result.isError, false);

    // P1-30: create_monitor schema exposes all 13 valid types (smtp/imap/pop3, no ssl)
    const createMonitorTool = MCP_TOOLS.find((t) => t.name === "create_monitor");
    assert.ok(createMonitorTool);
    const enumTypes = createMonitorTool.inputSchema.properties.type.enum;
    assert.equal(enumTypes.length, 13);
    assert.ok(!enumTypes.includes("ssl"));
    assert.ok(enumTypes.includes("smtp") && enumTypes.includes("imap") && enumTypes.includes("pop3"));

    // P0-11: isReadOnlyMode honors both IMPULSEWATCH_READ_ONLY and IMPULSEWATCH_MCP_READ_ONLY
    const prevA = process.env.IMPULSEWATCH_READ_ONLY;
    const prevB = process.env.IMPULSEWATCH_MCP_READ_ONLY;
    try {
      delete process.env.IMPULSEWATCH_MCP_READ_ONLY;
      process.env.IMPULSEWATCH_READ_ONLY = "true";
      assert.equal(isReadOnlyMode(), true);
      delete process.env.IMPULSEWATCH_READ_ONLY;
      process.env.IMPULSEWATCH_MCP_READ_ONLY = "1";
      assert.equal(isReadOnlyMode(), true);
      delete process.env.IMPULSEWATCH_MCP_READ_ONLY;
      assert.equal(isReadOnlyMode(), false);
    } finally {
      if (prevA === undefined) delete process.env.IMPULSEWATCH_READ_ONLY;
      else process.env.IMPULSEWATCH_READ_ONLY = prevA;
      if (prevB === undefined) delete process.env.IMPULSEWATCH_MCP_READ_ONLY;
      else process.env.IMPULSEWATCH_MCP_READ_ONLY = prevB;
    }
  });
});
