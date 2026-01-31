# Voice Dictation for macOS

A minimal macOS app for system-wide voice dictation: press a global hotkey → speak → press again → text appears at cursor.

## Quick Start

### 1. Install BMad Method

**Option A — Non-interactive (recommended if terminal prompts fail)**

Use this when the interactive installer doesn't allow you to select options correctly (e.g. in Cursor's terminal or some CI environments):

```bash
npm install
npm run bmad:install:defaults
```

This installs BMad with defaults: core + BMM module, Cursor IDE, standard paths (`_bmad-output/`, `docs/`).

**Option B — Interactive**

```bash
npm run bmad:install
# or: npx bmad-method install
```

During install you will confirm directory, select modules (BMM recommended), and choose your IDE. If prompts don't respond to arrow keys or space/enter, use Option A instead.

### 2. Kick Off the Plan

After BMad is installed, run these **slash commands in Cursor chat** (not the terminal)—e.g. type `/product-brief` in the chat input:

1. **Option A — Full planning path**

   - Run `/product-brief` — BMad will discover `docs/plan-of-work.md` and `docs/product-brief-voice-dictation.md` as input
   - Then `/create-prd` → `/create-architecture` → `/create-epics-and-stories` → `/sprint-planning`

2. **Option B — Quick flow (if scope is clear)**

   - Run `/quick-spec` to analyze the plan and produce a tech-spec with stories
   - Run `/dev-story` to implement each story

3. **Get help**

   ```
   /bmad-help
   ```

## Project Structure

```
voice-dictation-bmad/
├── docs/
│   ├── plan-of-work.md           # Phased implementation plan (Phases 0–4)
│   └── product-brief-voice-dictation.md  # Product brief for BMad workflows
├── plan-of-work.md               # Original plan (root)
├── package.json
└── README.md
```

After BMad install, an `_bmad/` folder will contain agents, workflows, and config.

## Plan Overview

| Phase | Focus |
|-------|-------|
| **0** | Spike: validate text injection (clipboard + Cmd+V) on macOS |
| **1** | Audio capture pipeline (16 kHz mono, 16-bit) |
| **2** | ASR integration (Whisper API, streaming, or local) |
| **3** | End-to-end dictation: hotkey → record → transcribe → inject |
| **4** | Polish, packaging, optional features |

See [docs/plan-of-work.md](docs/plan-of-work.md) for details.


## Notes for self:
/product-brief – Uses docs/plan-of-work.md and docs/product-brief-voice-dictation.md as context
/create-prd – Expands into full requirements
/create-architecture – Technical design
/create-epics-and-stories – Breakdown into stories
/sprint-planning – Sprint setup

## Requirements

- Node.js 20+
- macOS (target platform)

## License

MIT
