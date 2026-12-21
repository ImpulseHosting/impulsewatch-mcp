# @impulsewatch/mcp

Official zero-dependency **Model Context Protocol (MCP)** server (`v1.5.0`, 36 live tools) for **[ImpulseWatch](https://impulsewatch.io)** — the all-in-one observability platform combining **5-region quorum uptime & probe locations**, **Zero-PII PostgreSQL/MySQL/Valkey database monitoring**, **Playwright Chrome synthetics**, **Linux server agents**, **0-credit Live SRE Incident Diagnosis**, **75-vendor Vendor Radar**, **Status Pages v2**, 9-check security, cron heartbeats, and cookie-free RUM on flat whole-dollar pricing with **zero per-seat tax**.

Connect Claude Code, Cursor, OpenAI Codex, Windsurf, or Antigravity directly to your live monitors, SLA telemetry, incidents, Vendor Radar dependencies, Monitor Groups, AI Intelligence briefs, escalation ladders, audit logs, and maintenance windows.

**Links:** [Homepage](https://impulsewatch.io) · [Pricing](https://impulsewatch.io/pricing) · [Docs](https://docs.impulsewatch.io) ([MCP Guide](https://docs.impulsewatch.io/developers/sdks#mcp-server)) · [llms.txt](https://impulsewatch.io/llms.txt) · [Agent Skill](https://docs.impulsewatch.io/SKILL.md)

## Usage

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

Restrict the server to the **16 read-only tools** (hiding and blocking all 9 mutating tools) using any of:
- `IMPULSEWATCH_READ_ONLY=true`
- `IMPULSEWATCH_MCP_READ_ONLY=true`
- `--read-only` CLI flag

## Available Tools (25)

### Monitors, Incidents & Operations (14)
- `get_dashboard_overview` — Fleet availability %, latency, and per-monitor uptime (`24h`, `7d`, `30d`, `90d`)
- `list_monitors` / `create_monitor` / `toggle_monitor_pause`
- `run_live_probe` / `get_monitor_sla` — On-demand multi-region checks & 24h/7d/30d/90d SLA metrics
- `list_incidents` / `acknowledge_incident`
- `list_alert_channels` / `list_escalation_policies`
- `list_status_pages` / `list_maintenance_windows` / `create_maintenance_window`
- `list_audit_logs` — Query `GET /v1/audit-log` (`limit`, `category`, `q`)

### Vendor Radar & Monitor Groups (5)
- `list_vendor_radar` — Monitored external SaaS/Cloud/AI dependencies, Early Warning Signals, and snooze state
- `list_vendor_radar_events` — Recent external provider status transitions and maintenance notices
- `get_vendor_radar_suggestions` — Auto-detected third-party stack dependencies
- `snooze_vendor_radar` — Temporarily mute/unmute alerts for a Vendor Radar monitor
- `list_monitor_groups` — Monitor Groups with colors, descriptions, and member IDs

### AI Intelligence (6)
- `get_intelligence_status` — AI allowance, open anomaly count, and AI Data Terms state
- `list_anomalies` — Stage 1 statistical latency/error anomalies and TLS/header/DNS drifts
- `get_intelligence_briefs` — Structured AI Root Cause Briefs & Setup Audits
- `analyze_incident` — Trigger root cause & deploy regression analysis (reuses correlated briefs within 30m for 0 credits)
- `record_deploy` — Log a release marker (commit SHA, PR, changed files, diff summary)
- `audit_setup` — Cross-check Nginx/Caddy/Docker/Kubernetes/Cloudflare configs against live telemetry

### Database Monitoring (5)
- `list_databases` — List PostgreSQL, MySQL/MariaDB, and Valkey/Redis monitors with live health, pool %, cache hit %, locks, quota, and collector allowlist IPs
- `get_database` — Inspect full telemetry snapshot (slow queries, applied optimizations, dismissed/resurfaced query history, blocking locks, bloat/keyspace TTLs) and trend charts
- `poll_database` — Trigger an immediate live Remote TLS telemetry poll
- `update_database_alert_rules` — Apply Standard / Intermediate / Full SRE presets or custom Warning vs Critical thresholds & `notify_on_warning`
- `run_database_diagnostic` — Execute strict read-only zero-PII diagnostic commands (`\di`, `\dx`, `\dt+`, `SHOW PROCESSLIST;`, `INFO memory`, `MEMORY DOCTOR`, `LATENCY DOCTOR`, `SLOWLOG GET 10`)

## License

MIT — Practical Objects, LLC dba Impulse Hosting.
