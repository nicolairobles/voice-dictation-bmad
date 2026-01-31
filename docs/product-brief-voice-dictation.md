# Product Brief: Voice Dictation App for macOS

> Kickoff document for BMad workflows. Use with `/product-brief` or `/create-prd` after BMad install.

---

## Problem Statement

Users need a lightweight, reliable way to dictate text directly into any application on macOS. Current solutions (built-in dictation, third-party tools) often require switching context, have limited app support, or lack a simple global hotkey flow.

## Vision

A minimal macOS app that lets users **press a global hotkey → speak → press again → text appears at the cursor** in the frontmost app (TextEdit, Notes, Slack, browser, etc.). No app switching, no manual paste—just speak and type.

## Target Users

- Writers, developers, and knowledge workers who prefer speaking over typing
- Users with accessibility needs (RSI, motor limitations)
- Power users who want system-wide dictation without vendor lock-in

## MVP Scope

1. **Phase 0 (Spike):** Prove text injection on macOS (clipboard + Cmd+V simulation or Accessibility API)
2. **Phase 1:** Audio capture pipeline (16 kHz mono, 16-bit)
3. **Phase 2:** At least one ASR backend (Whisper API for prototyping)
4. **Phase 3:** End-to-end flow: global hotkey → record → transcribe → inject
5. **Phase 4:** Polish, packaging, optional features (custom dictionary, filler removal)

## Success Metrics

- Text appears at cursor in < 3 seconds after stopping recording (for cloud ASR)
- Works reliably in TextEdit, Notes, Slack, and a major browser
- Minimal permissions and clear user guidance

## Technical Constraints

- **Platform:** macOS only (initially)
- **ASR options:** OpenAI Whisper API (simple), streaming options, or local (whisper.cpp, MLX-Whisper)
- **Text injection:** Clipboard + simulated Cmd+V, or Accessibility API fallback
- **Packaging:** Distributable .app bundle, optionally DMG

## Reference Documents

- `docs/plan-of-work.md` — Detailed phased plan (Phases 0–4)
