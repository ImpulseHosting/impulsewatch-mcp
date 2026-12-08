# @impulsewatch/mcp

Official zero-dependency **Model Context Protocol (MCP)** server for **ImpulseWatch**. Connect Claude Code, Cursor, OpenAI Codex, Windsurf, or Antigravity directly to your live monitors, 7-day SLA telemetry, incidents, escalation ladders, audit logs, and maintenance windows.

Docs: https://docs.impulsewatch.io/developers/sdks#mcp-server · Agent Skill: https://docs.impulsewatch.io/SKILL.md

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

## Available Tools (14)
- `get_dashboard_overview` — Fleet availability %, latency, and per-monitor uptime (`24h`, `7d`, `30d`, `90d`)
- `list_monitors` / `create_monitor` / `toggle_monitor_pause`
- `run_live_probe` / `get_monitor_sla` — On-demand multi-region checks & 24h/7d/30d/90d SLA metrics
- `list_incidents` / `acknowledge_incident`
- `list_alert_channels` / `list_escalation_policies`
- `list_status_pages` / `list_maintenance_windows` / `create_maintenance_window`
- `list_audit_logs`

## License

MIT — Practical Objects, LLC dba Impulse Hosting.
