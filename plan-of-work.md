
## Plan of Work

### Phase 0: Validate Prerequisites (Spike)

Prove that text injection works on macOS before building the full pipeline. Create a minimal app (or script) that:

1. Puts a known string on the clipboard.
2. Simulates Cmd+V via CGEvent (or uses Electron + robotjs/similar).
3. Verifies the text appears in the frontmost app (e.g. TextEdit).

If using Electron (as OpenWhispr does), verify that global shortcuts and paste simulation work. Document exact steps, entitlements, and permission prompts.

### Phase 1: Audio Capture Pipeline

Implement or reuse a pipeline that:

- Captures microphone input in real time.
- Produces 16 kHz mono, 16-bit chunks.
- Streams or buffers chunks for an ASR backend.

Options: (a) Native Swift/AVAudioEngine, (b) Electron + Node native addon, (c) Electron + separate Python/Node process that receives audio.

### Phase 2: ASR Integration

Integrate at least one ASR backend:

- **Simplest:** OpenAI Whisper API (non-streaming) for fast prototyping.
- **Streaming:** OpenAI Realtime API, or ufal whisper_streaming / SimulStreaming, or Baseten Whisper WebSockets.
- **Local:** whisper.cpp (via OpenWhispr or similar) or MLX-Whisper.

Deliverable: given audio chunks, obtain transcribed text (partial and/or final).

### Phase 3: End-to-End Dictation

Wire together:

- Global hotkey to start/stop recording.
- Audio capture → ASR → transcribed text.
- Text injection (clipboard + simulated paste, or Accessibility fallback).

User flow: press hotkey → speak → press again → text appears at cursor. Validate in multiple apps (TextEdit, Notes, Slack, browser).

### Phase 4: Polish and Packaging

- Error handling, permission prompts, and clear user instructions.
- Optional: custom dictionary, filler removal, snippets (per replication research).
- Build a distributable macOS app (e.g. .app bundle, optionally DMG); document build and signing if applicable.
