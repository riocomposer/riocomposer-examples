# An agent outside Rio, over MCP

Rio serves its commands over MCP (ADR 0030 in the riocomposer repo), so Claude Code, or any MCP client, can edit this project the way Rio's own agent does: the same commands, the same argument checks, and the same rule that nothing changes without your OK.

## Connect Claude Code

1. In Rio's settings (the gear, bottom left), add `"mcp": { "enabled": true }`. Rio listens on 127.0.0.1 and writes the address and a token to `~/.riocomposer/mcp.json`, which only you can read.
2. Add Rio to Claude Code, in this folder's `.mcp.json` or with `claude mcp add rio -- rio mcp`:

   ```json
   { "mcpServers": { "rio": { "command": "rio", "args": ["mcp"] } } }
   ```

   `rio mcp` reads the token itself, so it never goes in a config file. It can start before Rio does, and it reconnects when Rio restarts.
3. Open this workspace in Rio (`rio .`), select `agent-over-mcp`, and ask Claude Code: *"In Rio, change the title of agent-over-mcp to Hello from Claude Code, then show me the frame at 2s."*

## What to look at

- Claude Code has three tools: `list_commands`, `run_command` and `propose`. Everything else is a command, including `rio.look`, which returns the frame as a picture, and `workbench.screenshot`.
- When it runs `timeline.setParam`, a card appears in the bottom-right corner of Rio: "Asked by an agent connected over MCP". The file does not change until you click OK. Cancel, and Claude Code is told nothing was changed.
- Reads (`rio.timeline`, `rio.look`, `rio.listModules`) run without asking.
- Wrong arguments are refused before anything runs, with the reason, so the agent can correct itself.

## Scenario

`scenario.json` plays the outside agent (through rio-dev): it asks to change the title, checks the card and that the file is untouched, clicks OK, and checks the file changed. See the repository README.
