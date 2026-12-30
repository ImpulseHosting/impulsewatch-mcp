# @impulsewatch/mcp

Official zero-dependency **Model Context Protocol (MCP)** server (`v1.6.0`, **42 live tools**) for **[ImpulseWatch](https://impulsewatch.io)** — combining **8-region quorum uptime & probe locations**, **On-Call Calendar Rotations**, **Private VPC & Internal Probes**, **Incident Correlation (`COR-N`)**, **Zero-PII PostgreSQL/MySQL/Valkey database diagnostics**, **Playwright Chrome synthetics**, **Linux server agents**, **Live SRE Incident Diagnosis**, **Vendor Radar**, **Status Pages v2**, and cookie-free RUM.

Connect ChatGPT, Claude, Cursor, OpenAI Codex, Windsurf, or Antigravity via **Hosted Remote OAuth 2.1 (`https://mcp.impulsewatch.io/mcp`)** or local `stdio`.

**Links:** [MCP Overview](https://impulsewatch.io/mcp) · [Homepage](https://impulsewatch.io) · [Hosted MCP](https://mcp.impulsewatch.io/mcp) · [Docs](https://docs.impulsewatch.io/developers/terraform-mcp) · [llms.txt](https://impulsewatch.io/llms.txt) · [Agent Skill](https://docs.impulsewatch.io/SKILL.md)

[![ImpulseWatch MCP server](https://glama.ai/mcp/servers/ImpulseHosting/impulsewatch-mcp/badges/score.svg)](https://glama.ai/mcp/servers/ImpulseHosting/impulsewatch-mcp)

## Option 1: Hosted Remote MCP (Recommended — OAuth 2.1 + PKCE)

Connect any Streamable HTTP MCP client (Claude, ChatGPT, Cursor, VS Code, Windsurf) directly with 1-click OAuth:

- **Server URL:** `https://mcp.impulsewatch.io/mcp`
- **Auth:** OAuth 2.1 + PKCE (`S256`) + RFC 7591 Dynamic Client Registration (`app.impulsewatch.io/auth/mcp`)
- Supports both **Full Workspace Access (Editor)** and **Read-Only Inspection (Viewer)** scopes.

## Option 2: Local `stdio` (`npx`)

```json
{
  "mcpServers": {
    "impulsewatch": {
      "command": "npx",
      "args": ["-y", "@impulsewatch/mcp"],
      "env": {
        "IMPULSEWATCH_API_KEY": "${IMPULSEWATCH_API_KEY}",
        "IMPULSEWATCH_BASE_URL": "https://api.impulsewatch.io"
      }
    }
  }
}
```

### Read-Only Mode

Restrict the server to the **29 read-only tools** (hiding and blocking all 13 mutating tools) using any of:
- `IMPULSEWATCH_READ_ONLY=true`
- `IMPULSEWATCH_MCP_READ_ONLY=true`
- `--read-only` CLI flag

## Available Tools (42)

### Monitors, Incidents, Correlation & Live SRE (17)
- `get_dashboard_overview` — Fleet availability %, latency, and per-monitor uptime (`24h`, `7d`, `30d`, `90d`)
- `list_monitors` / `create_monitor` / `toggle_monitor_pause`
- `run_live_probe` / `get_monitor_sla` — On-demand multi-region checks & 24h/7d/30d/90d SLA metrics
- `list_incidents` / `acknowledge_incident` / `diagnose_incident`
- `list_incident_groups` / `diagnose_incident_group` — Correlated outage cascades (`COR-N`)
- `list_alert_channels` / `list_escalation_policies`
- `list_status_pages` / `list_maintenance_windows` / `create_maintenance_window`
- `list_audit_logs` — Query `GET /v1/audit-log` (`limit`, `category`, `q`)

### On-Call Rotations, Probe Locations & Private VPC Probes (5)
- `list_oncall_schedules` / `who_is_on_call` — DST-aware rotation schedules, overrides, and active responder resolution
- `list_locations` — 8 active global probe POPs and static IPv4/IPv6 firewall CIDRs
- `list_private_probes` / `create_private_probe` — Outbound-only TLS 1.3 private VPC probe agents

### Vendor Radar & Monitor Groups (5)
- `list_vendor_radar` / `list_vendor_radar_events` / `get_vendor_radar_suggestions` / `snooze_vendor_radar`
- `list_monitor_groups` — Monitor Groups with colors, descriptions, and member IDs

### Pulse AI Intelligence (6)
- `get_intelligence_status` / `list_anomalies` / `get_intelligence_briefs`
- `analyze_incident` / `record_deploy` / `audit_setup`

### Database Monitoring, Server Agents, Synthetics & RUM (9)
- `list_databases` / `get_database` / `poll_database` / `update_database_alert_rules` / `run_database_diagnostic`
- `list_agents` — Linux server agents (`CPU`, `RAM`, `disk`, `systemd`, `Docker`, `reboot_required`)
- `list_synthetics` / `trigger_synthetic_run` — Multi-step Playwright Chrome checks
- `list_rum_sites` — Cookie-free Real User Monitoring sites & Core Web Vitals

## Glama MCP Server

You can browse all 42 tools, inspect the security and quality rating, and test this server online using [MCP Inspector](https://glama.ai/mcp/inspector) on the official [ImpulseWatch MCP Glama listing](https://glama.ai/mcp/servers/ImpulseHosting/impulsewatch-mcp):

<a href="https://glama.ai/mcp/servers/ImpulseHosting/impulsewatch-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/ImpulseHosting/impulsewatch-mcp/badge" alt="ImpulseWatch MCP server" />
</a>

## How ImpulseWatch MCP Compares (2026)

| Platform | Hosted OAuth 2.1 MCP | Local `stdio` (`npx`) | Live Tools | Pricing Model |
|---|---|---|---|---|
| **ImpulseWatch** | `https://mcp.impulsewatch.io/mcp` (PKCE + DCR) | `npx -y @impulsewatch/mcp` (read-only mode) | **42** (uptime, SRE diagnostics, Zero-PII DBs, Playwright, Vendor Radar, status pages) | Flat per-tier (`$0/seat`, unlimited viewers, free tier included) |
| **UptimeRobot** | Hosted remote MCP | Community wrappers | Monitors & status pages | Tiered seats + add-ons |
| **Better Stack** | Via API / integrations | Community wrappers | Uptime & incidents | Per-responder seat pricing (`$29+/responder`) |
| **Checkly** | Official MCP | CLI / stdio | Playwright checks & API monitoring | Tiered + usage overages |

## Guides & Comparisons

- [ImpulseWatch MCP Server Overview & Setup](https://impulsewatch.io/mcp)
- [Best Better Stack Alternatives (2026)](https://impulsewatch.io/compare/best-better-stack-alternatives)
- [Best UptimeRobot Alternatives (2026)](https://impulsewatch.io/compare/best-uptimerobot-alternatives)
- [Best Database Monitoring Tools for PostgreSQL, MySQL & Valkey (2026)](https://impulsewatch.io/compare/best-database-monitoring-tools)
