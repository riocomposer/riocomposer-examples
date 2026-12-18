# agent-backends

The chat can run on **pi**, **Claude Code** or **Codex**. The window looks and works the same on each; which one runs is the `agent.backend` setting (ADR 0031).

## Try it

Click the agent's name under the chat input (**pi**, **Claude Code**, **Codex**): the list says which are ready ("Claude Pro plan", "Not logged in", "Not installed"). Picking one that is ready switches the chats to it; picking one that isn't shows what to do, with the command to copy and **Check now**. The setting behind it is `agent.backend`; you can also set it in Settings. The chats reopen on it, and the footer names it ("Claude Code · haiku"):

```json
{ "agent": { "backend": "claude-code" } }
```

| Backend | Gets you | Sign in |
|---|---|---|
| `pi` (default) | Any model from any provider, OpenRouter included | In the chat, click the model name, then **Connect a provider or log in…** |
| `claude-code` | Claude, through Claude Code | Run `claude` once, or set `agent.claudeCode.apiKey` to `"$ANTHROPIC_API_KEY"` |
| `codex` | OpenAI's Codex | Run `codex login` in a terminal |

Then ask: *Look at the frame at 1s and tell me what colour it is. Then make the first clip 1 second longer.* Every backend:

- lists Rio's commands and runs `rio.look`, so it sees the frame;
- asks you with a card above the input before it changes the clip; and
- works through Rio's tools only: no shell, files or web of its own.

If a backend has no login or model, the chat says so and how to fix it instead of staying empty.

## What the scenario checks

`scenario.json` replays a scripted run on pi: the footer names the backend, the model picker ends with the connect entry, and an edit still waits for your OK. The other two backends need your own login, so they are tried by hand.
