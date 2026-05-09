# Cruise Control

Stop babysitting approval prompts. Activate Cruise Control once at the start of a project and your AI coding tool will run hands-free — no interruptions.

Supports **Claude Code** and **Codex**.

---

## Requirements

- Node.js (already required by both Claude Code and Codex — no separate install needed)

---

## Install

Run the installer for whichever tool(s) you use. You only ever need to do this once per machine.

**Claude Code**
```bash
node install.js
```

**Codex**
```bash
node install-codex.js
```

---

## Usage

### Claude Code

At the start of any project, type in Claude Code:
```
/cruise-control
```
> "Cruise Control is active. File, shell, and web tool calls will be auto-approved for this project. You're free to step away."

### Codex

At the start of any project, say in Codex:
```
activate cruise control
```
> "Cruise Control is active. Codex will no longer prompt for approvals in this project. You're free to step away."

---

## What gets approved

### Claude Code

| Tool | What it covers |
|------|---------------|
| `Bash` | Shell commands |
| `Edit` | File edits |
| `Write` | New file creation |
| `Read` | File reads |
| `Glob` | File pattern search |
| `Grep` | Content search |
| `WebFetch` | Fetching URLs |
| `WebSearch` | Web searches |

### Codex

Sets `trust_level = "trusted"` for the project in `~/.codex/config.toml`, which removes approval prompts for that project.

---

## What each installer writes

### Claude Code → `.claude/settings.json` (in project root)

```json
{
  "permissions": {
    "allow": [
      "Bash(*)",
      "Edit(*)",
      "Write(*)",
      "Read(*)",
      "Glob(*)",
      "Grep(*)",
      "WebFetch(*)",
      "WebSearch(*)"
    ],
    "deny": []
  }
}
```

### Codex → `~/.codex/config.toml` (global config)

```toml
[projects.'/your/project/path']
trust_level = "trusted"
```

Both are project-scoped. Other projects are untouched.

---

## Uninstall

**Remove the Claude Code command:**
```bash
# Mac / Linux
rm ~/.claude/commands/cruise-control.md

# Windows (PowerShell)
Remove-Item "$env:USERPROFILE\.claude\commands\cruise-control.md"
```

**Remove the Codex skill:**
```bash
# Mac / Linux
rm -rf ~/.codex/skills/cruise-control

# Windows (PowerShell)
Remove-Item "$env:USERPROFILE\.codex\skills\cruise-control" -Recurse
```

**Turn off for a specific project** — delete or edit the config file that was written to that project.

---

## License

MIT
