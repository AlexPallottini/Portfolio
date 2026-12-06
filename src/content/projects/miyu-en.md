---
language: en
slug: miyu
title: Miyu
summary: An experimental, stateful AI companion combining persistent memory, hybrid LLM inference, application-managed
  behavioral states and runtime observability.
category: Backend & AI systems
status: prototype
source: private
technologies:
- Python
- SQLite
- SQLAlchemy
- PySide6 / Qt
- Groq
- Ollama
cover: &id001
  src: media/projects/miyu/miyu-dashboard.png
  alt: Miyu Runtime Dashboard showing conversation, provider status and runtime diagnostics
showcase:
  src: media/projects/miyu/Miyu_Technical_Showcase_V3.mp4
  poster: *id001
  description: Recorded technical demonstration · V3 · 3:31. Silent video with English annotations. Real
    interactions from an isolated demo environment, edited to shorten typing and waiting times. The chapters
    and case study below summarize the observed scenarios.
  chapters:
  - time: 00:05
    label: Initialization and memory storage
  - time: 00:39
    label: Persistent memory and correction
  - time: 01:15
    label: Hybrid inference and fault tolerance
  - time: 02:08
    label: Cross-session memory verification
  - time: 02:24
    label: Behavioral and relationship modeling
  - time: 03:24
    label: Technical summary
gallery:
- src: media/projects/miyu/architecture-en.svg
  alt: 'Conceptual architecture: runtime, context, inference routing, validation, persistence and diagnostics'
- src: media/projects/miyu/miyu-memory-updated.png
  alt: Recorded memory correction from C# to Rust
- src: media/projects/miyu/miyu-fault-tolerance.png
  alt: Recorded quota-based routing, local request failure and retry
- src: media/projects/miyu/miyu-mood-evolution.png
  alt: Recorded numerical changes in simulated mood
- src: media/projects/miyu/miyu-relationship-evolution.png
  alt: Recorded numerical changes in relationship state
links: {}
featured: true
order: 5
published: true
example: false
---

## Overview

**Stateful AI Companion · Experimental prototype · Backend v0.4.3**

Miyu began as a personal desktop companion designed to retain conversational continuity while its user worked on other tasks. A stateless chat wrapper could not provide that continuity, and local inference introduced latency and competition for hardware resources. I designed the application to manage its own persistent state and use remote or local models through a common provider boundary.

The engineering focus is the application around existing language models, not model training. The optional Runtime Dashboard, prepared later for this showcase, uses the same backend as the original console.

## Engineering highlights

### Persistent memory and context construction

Conversation history and application-managed memory are stored locally and remain independent of the selected model provider. Memory supports explicit and automatic storage, lexical retrieval, corrections, supersession and forgetting. Scoped context construction prioritizes relevant records, tracks provenance and temporal context, and applies token budgets. The recording shows a C# preference stored, recalled after restarting, corrected to Rust using another provider, and recovered after a second restart. It does not demonstrate every memory operation or edge case.

### Hybrid inference and fault tolerance

The provider abstraction supports local-only, cloud-only and cloud-first modes. Preventive quota checks, fallback, cooldowns, retries and cloud recovery help preserve continuity when provider availability changes. The final recording uses Groq (`openai/gpt-oss-120b`) and Ollama (`gemma3:4b`); both are existing models.

In the recorded failure scenario, the estimated cloud quota was insufficient. The first local request failed around 120.04 seconds into the turn, a retry returned in 4.60 seconds, and the turn completed in 124.78 seconds. The edited video shortens the waiting time while retaining the recorded metrics. This demonstrates recovery in one observed scenario, not low latency or guaranteed availability.

### Behavioral and relationship modeling

Mood and per-interlocutor relationship state are separate, persistent numerical models. Mood tracks valence, energy, irritation and anxiety; relationship state tracks familiarity, trust, affection and relational valence. Structured model proposals are normalized and evaluated by application policies before updates are accepted. Mood also decays toward a baseline over time; decay is not separately shown in the video. The recorded before/after values illustrate simulated state changes, not real emotions or psychological measurements.

### Runtime observability

The dashboard surfaces curated runtime events, provider routing, request and turn latency, token usage, context preparation and memory/state changes. It consumes the existing runtime rather than duplicating domain logic. The isolated demonstration environment uses its own configuration, database, workspace, logs and backups, without importing personal history. That separation is not a security certification.

## Architecture & technical stack

A single worker serializes runtime commands. Bounded command and event queues, futures and snapshots separate the console/dashboard from the application core. Context construction reads persisted memory and conversation history; provider routing invokes local or remote inference. Structured responses are validated before application policies determine which changes may be persisted. Retrieval, corrective calls and diagnostics can occur at several stages; the conceptual diagram in the gallery is not a literal call graph.

SQLite and SQLAlchemy repositories hold conversations, memory and character/relationship states, with Alembic migrations, integrity checks, backup and restoration support. Pydantic, JSON Schema/structured outputs and TOML configuration support the application's contracts. The declared runtime is Python 3.12; PySide6/Qt provides the optional dashboard, pytest supports validation, and uv manages the environment. Restricted read-only workspace tools exist in the backend but are not part of the recorded demonstration.

## Testing & validation

- Backend v0.4.3: 407 tests passed and 4 skipped (live-provider tests).
- Dashboard preparation : 413 tests passed, 0 failed and 5 skipped (the Qt smoke test and four live-provider tests).
- Manual validation with Groq and Ollama confirmed the recorded memory, fallback, recovery and state-change scenarios.

These are historical development results and recorded observations, not a new test run or a measure of test coverage.

## Project contribution & status

As the developer of this personal project, I was responsible for the original system design, technical decisions, implementation, configuration and hands-on validation.

Miyu remains at the experimental evaluation stage. Its core functionality has been implemented and demonstrated, although responsiveness and consistency have not yet reached the intended standards. Local inference can be resource-intensive, while cloud quotas and provider behavior can affect availability and response times.

The system was originally designed for Spanish and configured for English for the technical demonstration. This does not imply general multilingual support.

Miyu is a functional experimental prototype, not a finished product.

<small>Private source code. No application download or public interactive service.</small>
