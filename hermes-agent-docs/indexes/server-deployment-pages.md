# Hermes Agent Server And Deployment Docs Index

Generated: 2026-06-12T14:02:05.621Z
Matched pages: 340

This index was generated from the saved docs mirror using deployment/server-related keywords.

## 1. llms-full-04ee8aacb3095705ef23117b67e0238a.txt

URL: https://hermes-agent.nousresearch.com/docs/assets/files/llms-full-04ee8aacb3095705ef23117b67e0238a.txt
Local text: `text/docs/assets/files/llms-full-04ee8aacb3095705ef23117b67e0238a.txt`
Matched: deploy, deployment, server, gateway, docker, container, cloud, production, systemd, daemon, service, nginx, reverse proxy, webhook, port, host, remote, ssh, environment, .env, secrets, security, authorization

Snippet: es Desktop after a command-line only install, simply run ```bash hermes desktop ``` ### What the Installer Does The installer handles everything automatically — all dependencies (Python, Node.js, ripgrep, ffmpeg), the repo clone, virtual environment, global `hermes` command setup, and LLM provider configuration. By the end, you're ready to chat. #### Install Layout Where the installer puts things depends on whether you're installing as a normal user or as root: | Installer | Code lives at | `hermes` binary | Data directory | |---|---|---|---| | pip install | Python site-packages | `~/.local/bin/hermes` (console_scripts) | `~/.hermes/` | | Per-user (git installer) | `~/.hermes/hermes-agent/` | `~/.local/bin/hermes` (symlink) | `~/.hermes/` | | Ro

## 2. Environment Variables Reference

URL: https://hermes-agent.nousresearch.com/docs/reference/environment-variables
Local text: `text/docs/reference/environment-variables.txt`
Matched: deploy, deployment, server, gateway, docker, container, cloud, production, systemd, daemon, service, webhook, port, host, remote, ssh, environment, .env, secrets, security, authorization

Snippet: - - Reference - Configuration Reference - Environment Variables On this page # Environment Variables Reference All variables go in `~/.hermes/.env`. You can also set them with `hermes config set VAR value`. ## LLM Providers ​ Variable Description `OPENROUTER_API_KEY` OpenRouter API key (recommended for flexibility) `OPENROUTER_BASE_URL` Override the OpenRouter-compatible base URL `HERMES_OPENROUTER_CACHE` Enable OpenRouter response caching (`1`/`true`/`yes`/`on`). Overrides `openrouter.response_cache` in config.yaml. See Response Caching . `HERMES_OP

## 3. Web Dashboard

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/web-dashboard
Local text: `text/docs/user-guide/features/web-dashboard.txt`
Matched: deploy, deployment, server, gateway, docker, container, production, systemd, service, nginx, reverse proxy, webhook, port, host, remote, ssh, environment, .env, secrets, security, authorization

Snippet: The web dashboard is a browser-based UI for managing your Hermes Agent installation. Instead of editing YAML files or running CLI commands, you can configure settings, manage API keys, and monitor sessions from a clean web interface. tip Hosted-mode auth uses Nous Portal OAuth; if you also want the dashboard to talk to a real backend, `hermes setup --portal` wires up the model and tool gateway too. See Nous Portal . ## Quick Start ​ ``` ` hermes dashboard ` ``` This starts a local web server and opens `http://127.0.0.1:9119` in your browser. The dashboard runs entirely on your machine — no data leaves localhost. ### Options ​ Flag Default Description `--port` `9119` Port to run the web server on `--host` `127.0.0.1` Bind address `--no-open`

## 4. AI Providers

URL: https://hermes-agent.nousresearch.com/docs/integrations/providers
Local text: `text/docs/integrations/providers.txt`
Matched: deploy, deployment, server, gateway, docker, container, cloud, production, systemd, daemon, service, port, host, remote, ssh, environment, .env, security, authorization

Snippet: - - Integrations - AI Providers On this page # AI Providers This page covers setting up inference providers for Hermes Agent — from cloud APIs like OpenRouter and Anthropic, to self-hosted endpoints like Ollama and vLLM, to advanced routing and fallback configurations. You need at least one provider configured to use Hermes. ## Inference Providers ​ You need at least one way to connect to an LLM. Use `hermes model` to switch providers and models interactively, or configure directly: Provider Setup Nous Portal `hermes model` (OAuth, subscription-based) OpenAI Codex `hermes model` (ChatGPT OAuth, uses Codex models) GitHub Copilot `hermes mode

## 5. Hermes Agent — Docker

URL: https://hermes-agent.nousresearch.com/docs/user-guide/docker
Local text: `text/docs/user-guide/docker.txt`
Matched: deploy, deployment, server, gateway, docker, container, cloud, production, daemon, service, reverse proxy, port, host, remote, ssh, environment, .env, secrets, security

Snippet: - - Using Hermes - Docker On this page # Hermes Agent — Docker There are two distinct ways Docker intersects with Hermes Agent: - Running Hermes IN Docker — the agent itself runs inside a container (this page's primary focus) - Docker as a terminal backend — the agent runs on your host but executes every command inside a single, persistent Docker sandbox container that survives across tool calls, `/new`, and subagents for the life of the Hermes process (see Configuration → Docker Backend ) This page covers option 1. The conta

## 6. Telegram Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/telegram
Local text: `text/docs/user-guide/messaging/telegram.txt`
Matched: deploy, deployment, server, gateway, docker, container, cloud, production, daemon, service, reverse proxy, webhook, port, host, environment, .env, secrets, security, authorization

Snippet: ational bot. Once connected, you can chat with your agent from any device, send voice memos that get auto-transcribed, receive scheduled task results, and use the agent in group chats. The integration is built on python-telegram-bot and supports text, voice, images, and file attachments. ## Step 1: Create a Bot via BotFather ​ Every Telegram bot requires an API token issued by @BotFather , Telegram's official bot management tool. - Open Telegram and search for @BotFather , or visit t.me/BotFather - Send `/newbot` - Choose a display name (e.g., "Hermes Agent") — this can be anything - Choose a username — this must be unique and end in `bot` (e.g., `my_hermes_bot`) - BotFather replies with your API token . It looks like this: ``` ` 123456

## 7. Security

URL: https://hermes-agent.nousresearch.com/docs/user-guide/security
Local text: `text/docs/user-guide/security.txt`
Matched: deploy, deployment, server, gateway, docker, container, cloud, production, service, port, host, remote, ssh, environment, .env, secrets, security, authorization

Snippet: - - Using Hermes - Security On this page # Security Hermes Agent is designed with a defense-in-depth security model. This page covers every security boundary — from command approval to container isolation to user authorization on messaging platforms. ## Overview ​ The security model has seven layers: - User authorization — who can talk to the agent (allowlists, DM pairing) - Dangerous command approval — human-in-the-loop for destructive operations - Container isolation — Docker/Singularity/Modal sandboxing with hardened se

## 8. User Stories & Use Cases

URL: https://hermes-agent.nousresearch.com/docs/user-stories
Local text: `text/docs/user-stories.txt`
Matched: deploy, deployment, server, gateway, docker, container, cloud, production, systemd, service, webhook, port, host, remote, ssh, environment, secrets, security

Snippet: 262 stories 15 categories 11 sources All 262 Dev Workflow 65 Personal Assistant 44 Integrations 26 Meta & Ecosystem 21 Creative 19 Business Ops 16 Cost Optimization 13 Content Creation 11 Research 9 Enterprise 9 Messaging 8 Privacy & Self-Hosted 8 General 6 Trading & Markets 5 Marketing 2 All sources X · Twitter 42 Hacker News 4 Reddit 15 GitHub 38 YouTube 17 Blog 20 Podcast 2 LinkedIn 3 GitHub Gist 4 Product Hunt 1 Discord 116 Blog Personal Assistant ### 'Every weekday at 9am, summarize my inbox and post to Slack' “ An agent that grows with you — not marketing fluff; it literally writes markdown skill files when it solves hard problems. Natural-language cron: 'every weekday at 9am, summarize my inbox and post to Slack.' ” Anthony Maio (Substack)

## 9. Nix & NixOS Setup

URL: https://hermes-agent.nousresearch.com/docs/getting-started/nix-setup
Local text: `text/docs/getting-started/nix-setup.txt`
Matched: deploy, deployment, server, gateway, docker, container, systemd, service, port, host, remote, ssh, environment, .env, secrets, security, authorization

Snippet: ps a Nix flake with three levels of integration: Level Who it's for What you get `nix run` / `nix profile install` Any Nix user (macOS, Linux) Pre-built binary with all deps — then use the standard CLI workflow NixOS module (native) NixOS server deployments Declarative config, hardened systemd service, managed secrets NixOS module (container) Agents that need self-modification Everything above, plus a persistent Ubuntu container where the agent can `apt`/`pip`/`npm install` What's different from the standard install The `curl | bash` installer manages Python, Node, and dependencies itself. The Nix flake replaces all of that — every Python dependency is a Nix derivation built by uv2nix , and runtime tools (Node.js, git, ripgrep, ffmpeg) are wrapped

## 10. CLI Commands Reference

URL: https://hermes-agent.nousresearch.com/docs/reference/cli-commands
Local text: `text/docs/reference/cli-commands.txt`
Matched: deploy, server, gateway, docker, container, cloud, systemd, daemon, service, webhook, port, host, ssh, environment, .env, secrets, security

Snippet: rkflows. `--yolo` Bypass dangerous-command approval prompts. `--pass-session-id` Include the session ID in the agent's system prompt. `--ignore-user-config` Ignore `~/.hermes/config.yaml` and fall back to built-in defaults. Credentials in `.env` are still loaded. `--ignore-rules` Skip auto-injection of `AGENTS.md`, `SOUL.md`, `.cursorrules`, memory, and preloaded skills. `--tui` Launch the TUI instead of the classic CLI. Equivalent to `HERMES_TUI=1`. Always wins over `display.interface`. `--cli` Force the classic prompt_toolkit REPL. Use this to override `display.interface: tui` for a single invocation. `--dev` With `--tui`: run the TypeScript sources directly via `tsx` instead of the prebuilt bundle (for TUI contributors). ## Top-level commands ​

## 11. Hermes Agent

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/autonomous-ai-agents/autonomous-ai-agents-hermes-agent
Local text: `text/docs/user-guide/skills/bundled/autonomous-ai-agents/autonomous-ai-agents-hermes-agent.txt`
Matched: server, gateway, docker, container, systemd, daemon, service, webhook, port, host, remote, ssh, environment, .env, secrets, security, authorization

Snippet: ed (installed by default) Path `skills/autonomous-ai-agents/hermes-agent` Version `2.1.0` Author Hermes Agent + Teknium License MIT Platforms linux, macos, windows Tags `hermes`, `setup`, `configuration`, `multi-agent`, `spawning`, `cli`, `gateway`, `development` Related skills `claude-code` , `codex` , `opencode` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # Hermes Agent Hermes Agent is an open-source AI agent framework by Nous Research that runs in your terminal, messaging platforms, and IDEs. It belongs to the same category as Claude Code (Anthropic), Codex (OpenAI), and OpenClaw — autono

## 12. Set Up a Team Telegram Assistant

URL: https://hermes-agent.nousresearch.com/docs/guides/team-telegram-assistant
Local text: `text/docs/guides/team-telegram-assistant.txt`
Matched: deploy, deployment, server, gateway, docker, container, production, systemd, service, port, host, remote, ssh, .env, security, authorization

Snippet: Telegram bot powered by Hermes Agent that multiple team members can use. By the end, your team will have a shared AI assistant they can message for help with code, research, system administration, and anything else — secured with per-user authorization. ## What We're Building ​ A Telegram bot that: - Any authorized team member can DM for help — code reviews, research, shell commands, debugging - Runs on your server with full tool access — terminal, file editing, web search, code execution - Per-user sessions — each person gets their own conversation context - Secure by default — only approved users can interact, with two authorization methods - Scheduled tasks — daily standups, health checks, and reminders delivered to a team channel #

## 13. FAQ & Troubleshooting

URL: https://hermes-agent.nousresearch.com/docs/reference/faq
Local text: `text/docs/reference/faq.txt`
Matched: server, gateway, docker, production, systemd, daemon, service, webhook, port, host, remote, environment, .env, security, authorization

Snippet: On this page # FAQ & Troubleshooting Quick answers and fixes for the most common questions and issues. ## Frequently Asked Questions ​ ### What LLM providers work with Hermes? ​ Hermes Agent works with any OpenAI-compatible API. Supported providers include: - OpenRouter — access hundreds of models through one API key (recommended for flexibility) - Nous Portal — Nous Research's subscription gateway — 300+ models plus web/image/TTS/browser through one OAuth login (recommended for newcomers) - OpenAI — GPT-5.4, GPT-5-codex, GPT-4.1, GPT-4o, etc. - Anthropic — Claude models (direct API, OAuth via `hermes auth add anthropic`, OpenRouter, or any compatible proxy) - Google — Gemini models (direct API via `gemini` provider, the `google-gemi

## 14. Kanban — Multi-Agent Profile Collaboration

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/kanban
Local text: `text/docs/user-guide/features/kanban.txt`
Matched: server, gateway, docker, container, systemd, daemon, service, webhook, port, host, remote, ssh, secrets, security, authorization

Snippet: triage`, `ops-review`) that accumulate memory over time. - Engineering pipelines — decompose → implement in parallel worktrees → review → iterate → PR. - Fleet work — one specialist managing N subjects (50 social accounts, 12 monitored services). For the full design rationale, comparative analysis against Cline Kanban / Paperclip / NanoClaw / Google Gemini Enterprise, and the eight canonical collaboration patterns, see `docs/hermes-kanban-v1-spec.pdf` in the repository. ## Kanban vs. `delegate_task` ​ They look similar; they are not the same primitive. `delegate_task` Kanban Shape RPC call (fork → join) Durable message queue + state machine Parent Blocks until child returns Fire-and-forget after `create` Child identity Anonymous subagent Na

## 15. Discord Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/discord
Local text: `text/docs/user-guide/messaging/discord.txt`
Matched: deploy, deployment, server, gateway, docker, production, systemd, service, webhook, port, environment, .env, secrets, security, authorization

Snippet: - - Messaging Platforms - Popular - Discord On this page # Discord Setup Hermes Agent integrates with Discord as a bot, letting you chat with your AI assistant through direct messages or server channels. The bot receives your messages, processes them through the Hermes Agent pipeline (including tool use, memory, and reasoning), and responds in real time. It supports text, voice messages, file attachments, and slash commands. Before setup, here's the part most people want to know: how Hermes behaves once it's in your server. ## How Hermes Behaves ​ Context Behavior DMs Hermes responds to every message. No `@mention` needed. Each DM has its own session. Server channels By default, Hermes only res

## 16. Matrix Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/matrix
Local text: `text/docs/user-guide/messaging/matrix.txt`
Matched: deploy, deployment, server, gateway, docker, container, systemd, service, port, host, remote, environment, .env, security, authorization

Snippet: - - Messaging Platforms - Other - Matrix On this page # Matrix Setup Hermes Agent integrates with Matrix, the open, federated messaging protocol. Matrix lets you run your own homeserver or use a public one like matrix.org — either way, you keep control of your communications. The bot connects via the `mautrix` Python SDK, processes messages through the Hermes Agent pipeline (including tool use, memory, and reasoning), and responds in real time. It supports text, file attachments, images, audio, video, and optional end-to-end encryption (E2EE). Hermes works with any Matrix homeserver — Synapse, Conduit, Dendrite, or matrix.org. Before setup, here's the part most people want to know: how He

## 17. WhatsApp Business Cloud API Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/whatsapp-cloud
Local text: `text/docs/user-guide/messaging/whatsapp-cloud.txt`
Matched: deploy, deployment, server, gateway, cloud, production, service, nginx, reverse proxy, webhook, port, host, .env, secrets, security

Snippet: - - Messaging Platforms - Popular - WhatsApp Business (Cloud API) On this page # WhatsApp Business Cloud API Setup Hermes can connect to WhatsApp through Meta's official WhatsApp Business Cloud API. This is the production-grade path: no Node.js bridge subprocess, no QR codes, no account-ban risk. In exchange: - You need a Meta Business account (not personal WhatsApp). - The bot operates on a dedicated business phone number, not your personal number. - The Hermes gateway needs a public HTTPS URL so Meta can deliver inbound messages via webhook. - Replies more

## 18. Optional Skills Catalog

URL: https://hermes-agent.nousresearch.com/docs/reference/optional-skills-catalog
Local text: `text/docs/reference/optional-skills-catalog.txt`
Matched: deploy, deployment, server, gateway, docker, container, cloud, production, service, port, host, ssh, secrets, security

Snippet: ckchain ​ Skill Description evm Read-only EVM client: wallets, tokens, gas across 8 chains. hyperliquid Hyperliquid market data, account history, trade review. solana Query Solana blockchain data with USD pricing — wallet balances, token portfolios with values, transaction details, NFTs, whale detection, and live network stats. Uses Solana RPC + CoinGecko. No API key required. ## communication ​ Skill Description one-three-one-rule Structured decision-making framework for technical proposals and trade-off analysis. When the user faces a choice between multiple approaches (architecture decisions, tool selection, refactoring strategies, migration paths), this skill p... ## creative ​ Skill Description baoyu-article-illustrator Article illustr

## 19. Configuration

URL: https://hermes-agent.nousresearch.com/docs/user-guide/configuration
Local text: `text/docs/user-guide/configuration.txt`
Matched: server, gateway, docker, container, cloud, daemon, port, host, remote, ssh, environment, .env, secrets, security

Snippet: - - Using Hermes - Configuration On this page # Configuration All settings are stored in the `~/.hermes/` directory for easy access. Easiest path to a working `config.yaml` Run `hermes setup --portal` — one OAuth gets you a model provider and all four Tool Gateway tools without hand-editing YAML. Portal subscribers also get 10% off token-billed providers. See Nous Portal . ## Directory Structure ​ ``` ` ~/.hermes/ ├── config.yaml # Settings (model, terminal, TTS, compression, etc.) ├── .env # API keys and secrets ├── auth.json # OAuth provider credentials (Nous Portal, etc.) ├── SOUL.md # Primary agent identity (slot #1 in system prompt) ├── memories/ # Persistent memory (MEMORY.md, USER.md) ├──

## 20. Microsoft Graph Webhook Listener

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/msgraph-webhook
Local text: `text/docs/user-guide/messaging/msgraph-webhook.txt`
Matched: deploy, deployment, gateway, cloud, production, service, nginx, reverse proxy, webhook, port, host, environment, .env, security

Snippet: - - Messaging Platforms - Microsoft 365 - Microsoft Graph Webhook Listener On this page # Microsoft Graph Webhook Listener The `msgraph_webhook` gateway platform is an inbound event listener. It's how Hermes receives change notifications from Microsoft Graph — "a Teams meeting ended," "a new message landed in this chat," "this calendar event was updated." Different from the `teams` platform (which is a chat bot users type to) — this one is M365 telling Hermes something happened, not a person. Right now the primary consumer is the Teams meeting summary pipeline: Graph

## 21. Open WebUI Integration

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/open-webui
Local text: `text/docs/user-guide/messaging/open-webui.txt`
Matched: server, gateway, docker, container, systemd, service, webhook, port, host, remote, ssh, environment, .env, authorization

Snippet: - - Messaging Platforms - Other - Open WebUI On this page # Open WebUI Integration Open WebUI (126k★) is the most popular self-hosted chat interface for AI. With Hermes Agent's built-in API server, you can use Open WebUI as a polished web frontend for your agent — complete with conversation management, user accounts, and a modern chat interface. ## Architecture ​ Open WebUI connects to Hermes Agent's API server just like it would connect to OpenAI. Hermes handles the requests with its full toolset — terminal, file operations, web search, memory, skills — and returns the final response. Runtime location The API server is a Hermes agent

## 22. Microsoft Teams Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/teams
Local text: `text/docs/user-guide/messaging/teams.txt`
Matched: deploy, deployment, server, gateway, docker, container, cloud, production, webhook, port, host, environment, .env, security

Snippet: - - Messaging Platforms - Microsoft 365 - Microsoft Teams On this page # Microsoft Teams Setup Connect Hermes Agent to Microsoft Teams as a bot. Unlike Slack's Socket Mode, Teams delivers messages by calling a public HTTPS webhook , so your instance needs a publicly reachable endpoint — either a dev tunnel (local dev) or a real domain (production). Need meeting summaries from Microsoft Graph events rather than normal bot conversations? Use the dedicated setup page: Teams Meetings . Run `hermes gateway setup` and pick Microsoft Teams for a guided walk-through. ## How the Bot Responds ​ Context Behavior Personal chat (DM) Bot responds to every message. No @mention needed. Group chat Bot only responds when @mentioned. Channel Bot o

## 23. Quickstart

URL: https://hermes-agent.nousresearch.com/docs/getting-started/quickstart
Local text: `text/docs/getting-started/quickstart.txt`
Matched: deploy, server, gateway, docker, container, cloud, port, host, remote, ssh, .env, secrets, security

Snippet: o this first Then do this I just want Hermes working on my machine `hermes setup` Run a real chat and verify it responds I already know my provider `hermes model` Save the config, then start chatting I want a bot or always-on setup `hermes gateway setup` after CLI works Connect Telegram, Discord, Slack, or another platform I want a local or self-hosted model `hermes model` → custom endpoint Verify the endpoint, model name, and context length I want multi-provider fallback `hermes model` first Add routing and fallback only after the base chat works Rule of thumb: if Hermes cannot complete a normal chat, do not add more features yet. Get one clean conversation working first, then layer on gateway, cron, skills, voice, or routing. ## 1. Install Hermes

## 24. API Server

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/api-server
Local text: `text/docs/user-guide/features/api-server.txt`
Matched: deploy, deployment, server, gateway, docker, container, port, host, remote, environment, .env, security, authorization

Snippet: - - Features - Management - API Server On this page # API Server The API server exposes hermes-agent as an OpenAI-compatible HTTP endpoint. Any frontend that speaks the OpenAI format — Open WebUI, LobeChat, LibreChat, NextChat, ChatBox, and hundreds more — can connect to hermes-agent and use it as a backend. Your agent handles requests with its full toolset (terminal, file operations, web search, memory, skills) and returns the final response. When streaming, tool progress indicators appear inline so frontends can show what the agent is doing

## 25. Mattermost Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/mattermost
Local text: `text/docs/user-guide/messaging/mattermost.txt`
Matched: deploy, deployment, server, gateway, cloud, systemd, service, nginx, port, host, .env, security, authorization

Snippet: - - Messaging Platforms - Other - Mattermost On this page # Mattermost Setup Hermes Agent integrates with Mattermost as a bot, letting you chat with your AI assistant through direct messages or team channels. Mattermost is a self-hosted, open-source Slack alternative — you run it on your own infrastructure, keeping full control of your data. The bot connects via Mattermost's REST API (v4) and WebSocket for real-time events, processes messages through the Hermes Agent pipeline (including tool use, memory, and reasoning), and responds in real time. It supports text, file attachments, images, and slash commands. No external Mattermost library is required — the adapter uses `aiohttp`, which is already a Hermes dependency. Before setup, here's

## 26. Profile Distributions: Share a Whole Agent

URL: https://hermes-agent.nousresearch.com/docs/user-guide/profile-distributions
Local text: `text/docs/user-guide/profile-distributions.txt`
Matched: deploy, server, gateway, docker, production, port, host, remote, ssh, environment, .env, secrets, security

Snippet: file is a local agent, a distribution is that agent made shareable. ## What this means ​ Before distributions, sharing a Hermes agent meant sending someone: - Your SOUL.md - A list of skills to install - Your config.yaml, minus the secrets - A description of which MCP servers you wired up - Any cron jobs you scheduled - Instructions for which env vars to set …and hoping they assembled it correctly. Every version bump or bug fix meant repeating the handoff. With distributions, all of that lives in one git repo: ``` ` my-research-agent/ ├── distribution.yaml # manifest: name, version, env-var requirements ├── SOUL.md # the agent's personality / system prompt ├── config.yaml # model, temperature, reasoning, tool defaults ├── skills

## 27. Claude Code

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/autonomous-ai-agents/autonomous-ai-agents-claude-code
Local text: `text/docs/user-guide/skills/bundled/autonomous-ai-agents/autonomous-ai-agents-claude-code.txt`
Matched: deploy, server, docker, production, service, port, host, remote, environment, .env, secrets, security, authorization

Snippet: fic session by ID or name `claude auth login` Sign in (add `--console` for API billing, `--sso` for Enterprise) `claude auth status` Check login status (returns JSON; `--text` for human-readable) `claude mcp add <name> -- <cmd>` Add an MCP server `claude mcp list` List configured MCP servers `claude mcp remove <name>` Remove an MCP server `claude agents` List configured agents `claude doctor` Run health checks on installation and auto-updater `claude update` / `claude upgrade` Update Claude Code to latest version `claude remote-control` Start server to control Claude from claude.ai or mobile app `claude install [target]` Install native build (stable, latest, or specific version) `claude setup-token` Set up long-lived auth token (requires subscription

## 28. Microsoft Foundry

URL: https://hermes-agent.nousresearch.com/docs/guides/azure-foundry
Local text: `text/docs/guides/azure-foundry.txt`
Matched: deploy, deployment, container, cloud, production, service, port, host, environment, .env, secrets, authorization

Snippet: - - Guides & Tutorials - Microsoft Foundry On this page # Microsoft Foundry Hermes Agent's `azure-foundry` provider supports Microsoft Foundry (formerly Azure AI Foundry) and Azure OpenAI. A single Foundry resource can host models with two different wire formats: - OpenAI-style — `POST /v1/chat/completions` on endpoints like `https://<resource>.openai.azure.com/openai/v1`. Used for GPT-4.x, GPT-5.x, Llama, Mistral, and most open-weight models. - Anthropic-style — `POST /v1/messages` on endpoints like `https://<resource>.services.ai.azure.com/anthropic`. Used when Microsoft Foundry serves Claude models via the Anthropic Messages

## 29. Desktop App

URL: https://hermes-agent.nousresearch.com/docs/user-guide/desktop
Local text: `text/docs/user-guide/desktop.txt`
Matched: server, gateway, systemd, service, reverse proxy, port, host, remote, environment, .env, secrets, security

Snippet: - - Using Hermes - Desktop App On this page # Desktop App The Hermes desktop app is a native app built around the same agent you get from the CLI and the gateway — same config, same API keys, same sessions, same skills, same memory. It is not a separate product or a lightweight clone; it uses the same Hermes Agent core and settings, and drives it through a modern & thoughtfully designed UI. If you have used `hermes` in a terminal, everything you set up there is already here, and anything you do here shows up there. It runs on macOS, Windows, and Linux . Which interface is which? Hermes has several front ends that all talk to the same agent: - Desktop App (this pa

## 30. Tools & Toolsets

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/tools
Local text: `text/docs/user-guide/features/tools.txt`
Matched: server, gateway, docker, container, cloud, port, host, remote, ssh, environment, .env, security

Snippet: X (Twitter) Search. Terminal & Files `terminal`, `process`, `read_file`, `patch` Execute commands and manipulate files. Browser `browser_navigate`, `browser_snapshot`, `browser_vision` Interactive browser automation with text and vision support. Media `vision_analyze`, `image_generate`, `text_to_speech` Multimodal analysis and generation. Agent orchestration `todo`, `clarify`, `execute_code`, `delegate_task` Planning, clarification, code execution, and subagent delegation. Memory & recall `memory`, `session_search` Persistent memory and session search. Automation & delivery `cronjob`, `send_message` Scheduled tasks with create/list/update/pause/resume/run/remove actions, plus outbound messaging delivery. Integrations `ha_*`, MCP server tools Home Ass

## 31. DingTalk Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/dingtalk
Local text: `text/docs/user-guide/messaging/dingtalk.txt`
Matched: deploy, deployment, server, gateway, cloud, systemd, service, webhook, port, environment, .env, security

Snippet: gent integrates with DingTalk (钉钉) as a chatbot, letting you chat with your AI assistant through direct messages or group chats. The bot connects via DingTalk's Stream Mode — a long-lived WebSocket connection that requires no public URL or webhook server — and replies using markdown-formatted messages through DingTalk's session webhook API. Before setup, here's the part most people want to know: how Hermes behaves once it's in your DingTalk workspace. ## How Hermes Behaves ​ Context Behavior DMs (1:1 chat) Hermes responds to every message. No `@mention` needed. Each DM has its own session. Group chats Hermes responds when you `@mention` it. Without a mention, Hermes ignores the message. Shared groups with multiple users By default, Hermes isolate

## 32. Webhooks

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/webhooks
Local text: `text/docs/user-guide/messaging/webhooks.txt`
Matched: deploy, server, gateway, docker, service, webhook, port, host, ssh, environment, .env, security

Snippet: - - Messaging Platforms - Other - Webhooks On this page # Webhooks Receive events from external services (GitHub, GitLab, JIRA, Stripe, etc.) and trigger Hermes agent runs automatically. The webhook adapter runs an HTTP server that accepts POST requests, validates HMAC signatures, transforms payloads into agent prompts, and routes responses back to the source or to another configured platform. The agent processes the event and can respond by posting comments on PRs, sending messages to Telegram/Discord, or logging the result. ## Video Tutorial

## 33. WeCom Callback (Self-Built App)

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/wecom-callback
Local text: `text/docs/user-guide/messaging/wecom-callback.txt`
Matched: server, gateway, cloud, systemd, service, nginx, reverse proxy, webhook, port, host, environment, .env

Snippet: - - Messaging Platforms - Chinese platforms - WeCom Callback (Self-Built App) On this page # WeCom Callback (Self-Built App) Connect Hermes to WeCom (Enterprise WeChat) as a self-built enterprise application using the callback/webhook model. WeCom Bot vs WeCom Callback Hermes supports two WeCom integration modes: - WeCom Bot — bot-style, connects via WebSocket. Simpler setup, works in group chats. - WeCom Callback (this page) — self-built app, receives encrypted XML callbacks. Shows as a first-class app in users' WeCom sidebar. Supports multi-corp routing. See also: WeCom Bot for the bot-style integration. Run `hermes gateway setup` and pick WeCom Callback for a guided walk-through. ## How It Works ​ - You register a self-built

## 34. Pinggy Tunnel

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/devops/devops-pinggy-tunnel
Local text: `text/docs/user-guide/skills/optional/devops/devops-pinggy-tunnel.txt`
Matched: server, gateway, container, cloud, daemon, service, webhook, port, host, remote, ssh, authorization

Snippet: - - Features - Skills - Optional - devops - Pinggy Tunnel On this page # Pinggy Tunnel Zero-install localhost tunnels over SSH via Pinggy. ## Skill metadata ​ Source Optional — install with `hermes skills install official/devops/pinggy-tunnel` Path `optional-skills/devops/pinggy-tunnel` Version `0.1.0` Author Teknium (teknium1), Hermes Agent License MIT Platforms linux, macos, windows Tags `Pinggy`, `Tunnel`, `Networking`, `SSH`, `Webhook`, `Localhost` Related skills `cloudflared-quick-tunnel`, `webhook-subscriptions` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes

## 35. Hermes Agent

URL: https://hermes-agent.nousresearch.com/docs/
Local text: `text/docs/index.txt`
Matched: deploy, server, gateway, docker, container, cloud, port, ssh, environment, security, authorization

Snippet: hermes-agent.nousresearch.com/install.ps1) ` ``` See the full Installation Guide for what the installer does, the per-user vs root layout, and Windows-specific notes. Fastest path to a working agent After installing, run `hermes setup --portal` — one OAuth covers a model plus all four Tool Gateway tools (web search, image generation, TTS, browser). See Nous Portal . ## What is Hermes Agent? ​ It's not a coding copilot tethered to an IDE or a chatbot wrapper around a single API. It's an autonomous agent that gets more capable the longer it runs. It lives wherever you put it — a $5 VPS, a GPU cluster, or serverless infrastructure (Daytona, Modal) that costs nearly nothing when idle. Talk to it from Telegram while it works on a cloud VM you never

## 36. Creating Skills

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/creating-skills
Local text: `text/docs/developer-guide/creating-skills.txt`
Matched: gateway, docker, container, service, port, host, remote, environment, .env, secrets, security

Snippet: existing tools - It wraps an external CLI or API that the agent can call via `terminal` or `web_extract` - It doesn't need custom Python integration or API key management baked into the agent - Examples: arXiv search, git workflows, Docker management, PDF processing, email via CLI tools Make it a Tool when: - It requires end-to-end integration with API keys, auth flows, or multi-component configuration - It needs custom processing logic that must execute precisely every time - It handles binary data, streaming, or real-time events - Examples: browser automation, TTS, vision analysis ## Skill Directory Structure ​ Bundled skills live in `skills/` organized by category. Official optional skills use the same structure in `optional-sk

## 37. OAuth over SSH / Remote Hosts

URL: https://hermes-agent.nousresearch.com/docs/guides/oauth-over-ssh
Local text: `text/docs/guides/oauth-over-ssh.txt`
Matched: server, gateway, cloud, systemd, service, port, host, remote, ssh, security, authorization

Snippet: - - Guides & Tutorials - OAuth over SSH / Remote Hosts On this page # OAuth over SSH / Remote Hosts Some Hermes providers — xAI Grok OAuth , Spotify , and remote MCP servers (Linear, Sentry, Atlassian, Asana, Figma, …) — use a loopback redirect OAuth flow. The auth server redirects your browser to `http://127.0.0.1:<port>/callback` so a tiny HTTP listener started by Hermes can grab the authorization code. This works perfectly when Hermes and your browser are on the same machine. It breaks the moment they aren't: your laptop's browser tries to rea

## 38. Operate the Teams Meeting Pipeline

URL: https://hermes-agent.nousresearch.com/docs/guides/operate-teams-meeting-pipeline
Local text: `text/docs/guides/operate-teams-meeting-pipeline.txt`
Matched: deploy, deployment, gateway, production, systemd, daemon, service, webhook, remote, environment, .env

Snippet: ams-pipeline subscriptions ` ``` ### Renew near-expiry subscriptions ​ ``` ` hermes teams-pipeline maintain-subscriptions hermes teams-pipeline maintain-subscriptions --dry-run ` ``` ### Automating subscription renewal (REQUIRED for production) ​ Microsoft Graph subscriptions expire in at most 72 hours. If nothing renews them, meeting notifications silently stop after 3 days and the pipeline looks "broken." This is the #1 operational failure mode for any Graph-backed integration. You MUST run `maintain-subscriptions` on a schedule. Pick one of these three options: #### Option 1: Hermes cron (recommended if you already run the Hermes gateway) ​ Hermes ships a built-in cron scheduler. The `--no-agent` mode runs a script as the job (rather

## 39. Automated GitHub PR Comments with Webhooks

URL: https://hermes-agent.nousresearch.com/docs/guides/webhook-github-pr-review
Local text: `text/docs/guides/webhook-github-pr-review.txt`
Matched: server, gateway, docker, production, service, webhook, port, host, ssh, environment, security

Snippet: - - Guides & Tutorials - GitHub PR Reviews via Webhook On this page # Automated GitHub PR Comments with Webhooks This guide walks you through connecting Hermes Agent to GitHub so it automatically fetches a pull request's diff, analyzes the code changes, and posts a comment — triggered by a webhook event with no manual prompting. When a PR is opened or updated, GitHub sends a webhook POST to your Hermes instance. Hermes runs the agent with a prompt that instructs it to retrieve the diff via the `gh` CLI, and the response is posted back to the PR thread. Wan

## 40. Scheduled Tasks (Cron)

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/cron
Local text: `text/docs/user-guide/features/cron.txt`
Matched: deploy, server, gateway, daemon, service, nginx, port, ssh, environment, .env, security

Snippet: of this is available to Hermes itself through the `cronjob` tool, so you can create, pause, edit, and remove jobs by asking in plain language — no CLI required. tip Cron jobs use whatever provider `hermes model` selected. `hermes setup --portal` is the lowest-friction option for unattended runs since OAuth refresh is automatic. See Nous Portal . warning Cron-run sessions cannot recursively create more cron jobs. Hermes disables cron management tools inside cron executions to prevent runaway scheduling loops. ## Creating scheduled tasks ​ ### In chat with `/cron` ​ ``` ` /cron add 30m "Remind me to check the build" /cron add "every 2h" "Check server status" /cron add "every 1h" "Summarize new feed items" --skill blogwatcher /cron add "every

## 41. MCP (Model Context Protocol)

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp
Local text: `text/docs/user-guide/features/mcp.txt`
Matched: server, gateway, service, port, host, remote, ssh, environment, .env, security, authorization

Snippet: - - Integrations - MCP (Model Context Protocol) On this page # MCP (Model Context Protocol) MCP lets Hermes Agent connect to external tool servers so the agent can use tools that live outside Hermes itself — GitHub, databases, file systems, browser stacks, internal APIs, and more. If you have ever wanted Hermes to use a tool that already exists somewhere else, MCP is usually the cleanest way to do it. ## What MCP gives you ​ - Access to external tool ecosystems without writing a native Hermes tool first - Local stdio servers and remote HTTP MCP servers in the same config - Automatic tool discovery and registration at startup - Utility wrappe

## 42. Skills System

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/skills
Local text: `text/docs/user-guide/features/skills.txt`
Matched: deploy, deployment, server, gateway, service, port, host, environment, .env, secrets, security

Snippet: rms. If omitted, the skill loads on all platforms. ## Skill output and media delivery ​ When a skill response (or any agent response) includes a bare absolute path to a media file — for example `/home/user/screenshots/diagram.png` — the gateway auto-detects it, strips it from the visible text, and delivers the file natively to the user's chat (Telegram photo, Discord attachment, etc.) instead of leaving the raw path in the message. For audio specifically, the `[[audio_as_voice]]` directive promotes audio files to native voice-message bubbles on platforms that support them (Telegram, WhatsApp). ### Forcing document-style delivery: `[[as_document]]` ​ Sometimes you want the opposite of inline preview: you want the file delivered as a downloadabl

## 43. Web Search & Extract

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/web-search
Local text: `text/docs/user-guide/features/web-search.txt`
Matched: server, gateway, docker, container, cloud, production, service, port, host, environment, .env

Snippet: lection. Providers are chosen via `hermes tools` or set directly in `config.yaml`. ## Backends ​ Provider Env Var Search Extract Free tier Firecrawl (default) `FIRECRAWL_API_KEY` ✔ ✔ 500 credits/mo SearXNG `SEARXNG_URL` ✔ — ✔ Free (self-hosted) Brave Search (free tier) `BRAVE_SEARCH_API_KEY` ✔ — 2 000 queries/mo DDGS (DuckDuckGo) — (no key) ✔ — ✔ Free Tavily `TAVILY_API_KEY` ✔ ✔ 1 000 searches/mo Exa `EXA_API_KEY` ✔ ✔ 1 000 searches/mo Parallel `PARALLEL_API_KEY` ✔ ✔ Paid xAI (Grok) `XAI_API_KEY` or `hermes auth login xai-oauth` ✔ — Paid (SuperGrok or per-token) Brave Search, DDGS, and xAI are search-only — pair any of them with Firecrawl/Tavily/Exa/Parallel when you also need `web_extract`. DDGS uses the `ddgs` Python package under the hood; if

## 44. Messaging Gateway

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/
Local text: `text/docs/user-guide/messaging/index.txt`
Matched: deploy, server, gateway, cloud, systemd, service, webhook, port, host, environment, security

Snippet: - - Messaging Platforms - Messaging Gateway On this page # Messaging Gateway Chat with Hermes from Telegram, Discord, Slack, WhatsApp, Signal, SMS, Email, Home Assistant, Mattermost, Matrix, DingTalk, Feishu/Lark, WeCom, Weixin, BlueBubbles (iMessage), QQ, Yuanbao, Microsoft Teams, LINE, ntfy, or your browser. The gateway is a single background process that connects to all your configured platforms, handles sessions, runs cron jobs, and delivers voice messages. For the full voice feature set — including CLI microphone mode, spoken replies in mess

## 45. Email Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/email
Local text: `text/docs/user-guide/messaging/email.txt`
Matched: deploy, server, gateway, production, daemon, service, port, host, environment, .env, security

Snippet: an receive and reply to emails using standard IMAP and SMTP protocols. Send an email to the agent's address and it replies in-thread — no special client or bot API needed. Works with Gmail, Outlook, Yahoo, Fastmail, or any provider that supports IMAP/SMTP. Gateway adapter only: no external dependencies This page covers the Email gateway adapter, which uses Python's built-in `imaplib`, `smtplib`, and `email` modules. No additional packages or external services are required for this gateway path. This is separate from the bundled Himalaya email skill , which lets the agent manage email through terminal commands and requires the external `himalaya` CLI plus a Himalaya config file. Use case What to configure External dependency Let people email the He

## 46. ntfy

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/ntfy
Local text: `text/docs/user-guide/messaging/ntfy.txt`
Matched: deploy, server, gateway, docker, daemon, service, port, host, environment, .env, authorization

Snippet: - - Messaging Platforms - Other - ntfy On this page # ntfy ntfy is a simple HTTP-based pub-sub notification service. It works with the free public server at `ntfy.sh` or any self-hosted instance, and supports any client that can make HTTP requests — phones, browsers, scripts, watches. ntfy makes a great lightweight push channel for Hermes: subscribe to a topic from the ntfy mobile app , send messages to the topic to talk to the agent, get the response back on your phone. Run `hermes gateway setup` and pick ntfy for a guided walk-through. ## Prerequisites ​ - A topic name (any unique string — `hermes-myname-2026` wor

## 47. Signal Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/signal
Local text: `text/docs/user-guide/messaging/signal.txt`
Matched: server, gateway, docker, cloud, systemd, daemon, service, port, environment, .env, security

Snippet: - - Messaging Platforms - Popular - Signal On this page # Signal Setup Hermes connects to Signal through the signal-cli daemon running in HTTP mode. The adapter streams messages in real-time via SSE (Server-Sent Events) and sends responses via JSON-RPC. Signal is the most privacy-focused mainstream messenger — end-to-end encrypted by default, open-source protocol, minimal metadata collection. This makes it ideal for security-sensitive agent workflows. No New Python Dependencies The Signal adapter uses `httpx` (already a core Hermes dependency) for all communication. No additional Python packages are required. You just need signal-

## 48. Web Pentest

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/security/security-web-pentest
Local text: `text/docs/user-guide/skills/optional/security/security-web-pentest.txt`
Matched: docker, cloud, production, service, webhook, port, host, environment, secrets, security, authorization

Snippet: - - Features - Skills - Optional - security - Web Pentest On this page # Web Pentest Authorized web application penetration testing — reconnaissance, vulnerability analysis, proof-based exploitation, and professional reporting. Adapts Shannon's "No Exploit, No Report" methodology with hard guardrails for scope, authorization, and aux-client leakage. Active testing against running applications you own or have written authorization to test. ## Skill metadata ​ Source Optional — install with `hermes skills install official/security/web-pentest`

## 49. Windows (WSL2) Guide

URL: https://hermes-agent.nousresearch.com/docs/user-guide/windows-wsl-quickstart
Local text: `text/docs/user-guide/windows-wsl-quickstart.txt`
Matched: server, gateway, cloud, systemd, service, webhook, port, host, ssh, environment, .env

Snippet: - - Using Hermes - Windows (WSL2) On this page # Windows (WSL2) Guide Hermes Agent now supports both native Windows and WSL2. This page covers the WSL2 path; for the native PowerShell install see the dedicated Windows (Native) Guide . When to pick WSL2 over native: - You want to use the dashboard's embedded terminal (`/chat` tab) — that pane requires a POSIX PTY and is WSL2-only. - You're doing POSIX-heavy development work and want your Hermes sessions to share the same filesystem / paths as your dev tools. - You already have a WSL2 environment and don't want to maintain a second install. When

## 50. Register a Microsoft Graph Application

URL: https://hermes-agent.nousresearch.com/docs/guides/microsoft-graph-app-registration
Local text: `text/docs/guides/microsoft-graph-app-registration.txt`
Matched: gateway, production, daemon, webhook, port, host, remote, ssh, .env, secrets

Snippet: des & Tutorials - Register a Microsoft Graph Application On this page # Register a Microsoft Graph Application The Teams meeting pipeline reads meeting transcripts, recordings, and related artifacts from Microsoft Graph using app-only (daemon) authentication — no user sign-in, no interactive consent per meeting. That requires an Azure AD application registration with admin-consented application permissions. This guide walks through: - Creating the app registration - Creating a client secret - Granting the Graph API permissions the pipeline needs - Admin-consenting those permissions - (Optional) Scoping the app to specific users with an Application Access Policy You need tenant admin rights (or an admin to grant consent on your behalf)

## 51. Tips & Best Practices

URL: https://hermes-agent.nousresearch.com/docs/guides/tips
Local text: `text/docs/guides/tips.txt`
Matched: deploy, gateway, docker, container, production, port, host, environment, .env, security

Snippet: quick-wins collection of practical tips that make you immediately more effective with Hermes Agent. Each section targets a different aspect — scan the headers and jump to what's relevant. Confused which model to pick? Run `hermes setup --portal` — you get 300+ models including Claude, GPT-5, and Gemini under one subscription. See Nous Portal . ## Getting the Best Results ​ ### Be Specific About What You Want ​ Vague prompts produce vague results. Instead of "fix the code," say "fix the TypeError in `api/handlers.py` on line 47 — the `process_request()` function receives `None` from `parse_body()`." The more context you give, the fewer iterations you need. ### Provide Context Up Front ​ Front-load your request with the relevant details: file

## 52. Browser Automation

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/browser
Local text: `text/docs/user-guide/features/browser.txt`
Matched: server, gateway, docker, container, cloud, port, host, remote, environment, .env

Snippet: - - Features - Media & Web - Browser On this page # Browser Automation Hermes Agent includes a full browser automation toolset with multiple backend options: - Browserbase cloud mode via Browserbase for managed cloud browsers and anti-bot tooling - Browser Use cloud mode via Browser Use as an alternative cloud browser provider - Firecrawl cloud mode via Firecrawl for cloud browsers with built-in scraping - Camofox local mode via Camofox for local anti-detection browsing (Firefox-based fingerprint spoofing) - Local Chromium-family CDP — connect browser tools to your own Chrome, Brave, Chromium, or Edge instance using `/browser connect` - Local browser mode via the `agent-bro

## 53. Event Hooks

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/hooks
Local text: `text/docs/user-guide/features/hooks.txt`
Matched: deploy, server, gateway, daemon, service, webhook, port, environment, secrets, security

Snippet: - - Features - Automation - Event Hooks On this page # Event Hooks Hermes has three hook systems that run custom code at key lifecycle points: System Registered via Runs in Use case Gateway hooks `HOOK.yaml` + `handler.py` in `~/.hermes/hooks/` Gateway only Logging, alerts, webhooks Plugin hooks `ctx.register_hook()` in a plugin CLI + Gateway Tool interception, metrics, guardrails Shell hooks `hooks:` block in `~/.hermes/config.yaml` pointing at shell scripts CLI + Gateway Drop-in scripts for blocking, auto-formatting, context injection All three systems are non-blocking — errors in any hook are caught and logged, never crashing the agent. ## Gateway Event Hooks ​ Gateway hooks fire automa

## 54. Nous Tool Gateway

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/tool-gateway
Local text: `text/docs/user-guide/features/tool-gateway.txt`
Matched: deploy, deployment, server, gateway, cloud, port, host, remote, environment, .env

Snippet: - - Features - Tool Gateway On this page # Nous Tool Gateway One subscription. Every tool built in. The Tool Gateway is included with every paid Nous Portal subscription. It routes Hermes' tool calls — web search, image generation, text-to-speech, and cloud browser automation — through infrastructure Nous already runs, so you don't have to sign up with Firecrawl, FAL, OpenAI, Browser Use, or anyone else just to make your agent useful. Start or manage subscription → ## What's included ​ Tool What you get 🔍 Web search & extra

## 55. Feishu / Lark Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/feishu
Local text: `text/docs/user-guide/messaging/feishu.txt`
Matched: server, gateway, production, webhook, port, host, remote, environment, .env, security

Snippet: ates with Feishu and Lark as a full-featured bot. Once connected, you can chat with the agent in direct messages or group chats, receive cron job results in a home chat, and send text, images, audio, and file attachments through the normal gateway flow. The integration supports both connection modes: - `websocket` — recommended; Hermes opens the outbound connection and you do not need a public webhook endpoint - `webhook` — useful when you want Feishu/Lark to push events into your gateway over HTTP ## How Hermes Behaves ​ Context Behavior Direct messages Hermes responds to every message. Group chats Hermes responds only when the bot is @mentioned in the chat. Shared group chats By default, session history is isolated per user inside a shared

## 56. SMS Setup (Twilio)

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/sms
Local text: `text/docs/user-guide/messaging/sms.txt`
Matched: server, gateway, cloud, production, webhook, port, host, environment, .env, security

Snippet: p (Twilio) Hermes connects to SMS through the Twilio API. People text your Twilio phone number and get AI responses back — same conversational experience as Telegram or Discord, but over standard text messages. Shared Credentials The SMS gateway shares credentials with the optional telephony skill . If you've already set up Twilio for voice calls or one-off SMS, the gateway works with the same `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and `TWILIO_PHONE_NUMBER`. ## Prerequisites ​ - Twilio account — Sign up at twilio.com (free trial available) - A Twilio phone number with SMS capability - A publicly accessible server — Twilio sends webhooks to your server when SMS arrives - aiohttp — `pip install 'hermes-agent[sms]'` ## Step 1: Get Your

## 57. Rest Graphql Debug

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/software-development/software-development-rest-graphql-debug
Local text: `text/docs/user-guide/skills/optional/software-development/software-development-rest-graphql-debug.txt`
Matched: server, cloud, production, webhook, port, host, environment, .env, security, authorization

Snippet: act` for vendor docs. Isolate the failing layer before guessing at the fix. ## When to Use ​ - API returns unexpected status or body - Auth fails (401/403 after token refresh, OAuth, API key) - Works in Postman but fails in code - Webhook / callback integration debugging - Building or reviewing API integration tests - Rate limiting or pagination issues Skip for UI rendering, DB query tuning, or DNS/firewall infra (escalate). ## Core Principle ​ Isolate the layer, then fix. A 200 OK can hide broken data. A 500 can mask a one-character auth typo. Walk the chain in order; never skip a step. ``` ` 1. Connectivity → can we reach the host at all? 1.5 Timeouts → connect-slow vs read-slow? 2. TLS/SSL → cert valid and trusted? 3. Auth →

## 58. Page Agent

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/web-development/web-development-page-agent
Local text: `text/docs/user-guide/skills/optional/web-development/web-development-page-agent.txt`
Matched: deploy, deployment, server, gateway, cloud, production, port, host, .env, security

Snippet: sion required. Use this skill when the user is a web developer who wants to add an AI copilot to their SaaS / admin panel / B2B tool, make a legacy web app accessible via natural language, or evaluate page-agent against a local (Ollama) or cloud (Qwen / OpenAI / OpenRouter) LLM. NOT for server-side browser automation — point those users to Hermes' built-in browser tool instead. ## Skill metadata ​ Source Optional — install with `hermes skills install official/web-development/page-agent` Path `optional-skills/web-development/page-agent` Version `1.0.0` Author Hermes Agent License MIT Platforms linux, macos, windows Tags `web`, `javascript`, `agent`, `browser`, `gui`, `alibaba`, `embed`, `copilot`, `saas` ## Reference: full SKILL.md ​ info The f

## 59. Windows (Native) Guide

URL: https://hermes-agent.nousresearch.com/docs/user-guide/windows-native
Local text: `text/docs/user-guide/windows-native.txt`
Matched: server, gateway, docker, systemd, service, port, host, environment, .env, secrets

Snippet: - - Using Hermes - Windows (Native) On this page # Windows (Native) Guide Hermes runs natively on Windows 10 and Windows 11 — no WSL, no Cygwin, no Docker. This page is the deep dive: what works natively, what's WSL-only, what the installer actually does, and the Windows-specific knobs you might need to touch. If you just want to install, the one-liner on the landing page or Installation page is all you need. Come back here when something surprises you. Want WSL instead? If you prefer a real POSIX environment (for the dashboard's embedded terminal, `fork` semantics, Linux-style file watchers, etc.), see the Windows (WSL2) Guide . Both coexist cleanly: native

## 60. Adding a Platform Adapter

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/adding-platform-adapters
Local text: `text/docs/developer-guide/adding-platform-adapters.txt`
Matched: server, gateway, service, webhook, port, environment, .env, security, authorization

Snippet: - - Developer Guide - Extending - Adding a Platform Adapter On this page # Adding a Platform Adapter This guide covers adding a new messaging platform to the Hermes gateway. A platform adapter connects Hermes to an external messaging service (Telegram, Discord, WeCom, etc.) so users can interact with the agent through that service. tip There are two ways to add a platform: - Plugin (recommended for community/third-party): Drop a plugin directory into `~/.hermes/plugins/` — zero core code changes needed. See Plugin Path below. - Built-in : Modify 20+ files across code, config, and docs. Use the Built-in Checklist below. ## Architecture Overview ​ ``` ` User ↔ Messaging

## 61. Gateway Internals

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/gateway-internals
Local text: `text/docs/developer-guide/gateway-internals.txt`
Matched: server, gateway, cloud, service, webhook, port, environment, .env, authorization

Snippet: - - Developer Guide - Architecture - Gateway Internals On this page # Gateway Internals The messaging gateway is the long-running process that connects Hermes to 20+ external messaging platforms through a unified architecture. ## Key Files ​ File Purpose `gateway/run.py` `GatewayRunner` — main loop, slash commands, message dispatch (large file; check git for current LOC) `gateway/session.py` `SessionStore` — conversation persistence and session key construction `gateway/delivery.py` Outbound message delivery to target platforms/channels `gateway

## 62. Tools Runtime

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/tools-runtime
Local text: `text/docs/developer-guide/tools-runtime.txt`
Matched: server, gateway, docker, service, port, remote, ssh, environment, .env

Snippet: ermes tools are self-registering functions grouped into toolsets and executed through a central registry/dispatch system. Primary files: - `tools/registry.py` - `model_tools.py` - `toolsets.py` - `tools/terminal_tool.py` - `tools/environments/*` ## Tool registration model ​ Each tool module calls `registry.register(...)` at import time. `model_tools.py` is responsible for importing/discovering tool modules and building the schema list used by the model. ### How `registry.register()` works ​ Every tool file in `tools/` calls `registry.register()` at module level to declare itself. The function signature is: ``` ` registry . register ( name = "terminal" , # Unique tool name (used in API schemas) toolset = "terminal" , # Toolset thi

## 63. Installation

URL: https://hermes-agent.nousresearch.com/docs/getting-started/installation
Local text: `text/docs/getting-started/installation.txt`
Matched: deploy, deployment, gateway, container, cloud, systemd, service, port, environment

Snippet: sktop after a command-line only install, simply run ``` ` hermes desktop ` ``` ### What the Installer Does ​ The installer handles everything automatically — all dependencies (Python, Node.js, ripgrep, ffmpeg), the repo clone, virtual environment, global `hermes` command setup, and LLM provider configuration. By the end, you're ready to chat. #### Install Layout ​ Where the installer puts things depends on whether you're installing as a normal user or as root: Installer Code lives at `hermes` binary Data directory pip install Python site-packages `~/.local/bin/hermes` (console_scripts) `~/.hermes/` Per-user (git installer) `~/.hermes/hermes-agent/` `~/.local/bin/hermes` (symlink) `~/.hermes/` Root-mode (`sudo curl … | sudo bash`) `/usr/local

## 64. Automation Blueprints

URL: https://hermes-agent.nousresearch.com/docs/guides/automation-blueprints
Local text: `text/docs/guides/automation-blueprints.txt`
Matched: deploy, deployment, server, service, webhook, port, environment, secrets, security

Snippet: - - Guides & Tutorials - Automation Blueprints On this page # Automation Blueprints Copy-paste blueprints for common automation patterns. Each blueprint uses Hermes's built-in cron scheduler for time-based triggers and webhook platform for event-driven triggers. Every blueprint works with any model — not locked to a single provider. For parameterized blueprints with forms instead of cron syntax, see the Automation Blueprints Catalog . Three Trigger Types Trigger How Tool Schedule Runs on a cadence (hourly, nightly, weekly) `cronjob` tool or `/cron` slash command GitHub Event Fires on PR opens, pushes, issues, CI results Webhook platform (`hermes webhook subscribe`) API Call External service POSTs JSON to your endpoint Webhook

## 65. AWS Bedrock

URL: https://hermes-agent.nousresearch.com/docs/guides/aws-bedrock
Local text: `text/docs/guides/aws-bedrock.txt`
Matched: deploy, deployment, gateway, container, cloud, service, port, environment, .env

Snippet: - - Guides & Tutorials - AWS Bedrock On this page # AWS Bedrock Hermes Agent supports Amazon Bedrock as a native provider using the Converse API — not the OpenAI-compatible endpoint. This gives you full access to the Bedrock ecosystem: IAM authentication, Guardrails, cross-region inference profiles, and all foundation models. ## Prerequisites ​ - AWS credentials — any source supported by the boto3 credential chain : - IAM instance role (EC2, ECS, Lambda — zero config) - `AWS_ACCESS_KEY_ID` + `AWS_SECRET_ACCESS_KEY` environment variables - `AWS_PROFILE` for SSO or named profiles - `a

## 66. Build a Hermes Plugin

URL: https://hermes-agent.nousresearch.com/docs/guides/build-a-hermes-plugin
Local text: `text/docs/guides/build-a-hermes-plugin.txt`
Matched: deploy, deployment, server, gateway, service, port, environment, .env, security

Snippet: Hermes Plugin This guide walks through building a complete Hermes plugin from scratch. By the end you'll have a working plugin with multiple tools, lifecycle hooks, shipped data files, and a bundled skill — everything the plugin system supports. Not sure which guide you need? Hermes has several distinct pluggable interfaces — some use Python `register_*` APIs, others are config-driven or drop-in directories. Use this map first: If you want to add… Read Custom tools, hooks, slash commands, skills, or CLI subcommands This guide (the general plugin surface) An LLM / inference backend (new provider) Model Provider Plugins A gateway channel (Discord/Telegram/IRC/Teams/etc.) Adding Platform Adapters A memory backend (Honcho/Mem0/Supermemory/etc.) Memory

## 67. Run Hermes Locally with Ollama — Zero API Cost

URL: https://hermes-agent.nousresearch.com/docs/guides/local-ollama-setup
Local text: `text/docs/guides/local-ollama-setup.txt`
Matched: server, gateway, cloud, systemd, service, port, host, environment, .env

Snippet: On this page # Run Hermes Locally with Ollama — Zero API Cost ## The Problem ​ Cloud LLM APIs charge per token. A heavy coding session can cost $5–20. For personal projects, learning, or privacy-sensitive work, that adds up — and you're sending every conversation to a third party. ## What This Guide Solves ​ You'll set up Hermes Agent running entirely on your own hardware, using Ollama as the model backend. No API keys, no subscriptions, no data leaving your machine. Once configured, Hermes works exactly like it does with OpenRouter or Anthropic — terminal commands, file editing, web brows

## 68. xAI Grok OAuth (SuperGrok / X Premium+)

URL: https://hermes-agent.nousresearch.com/docs/guides/xai-grok-oauth
Local text: `text/docs/guides/xai-grok-oauth.txt`
Matched: server, container, cloud, port, host, remote, ssh, environment, authorization

Snippet: - - Guides & Tutorials - xAI Grok OAuth (SuperGrok / X Premium+) On this page # xAI Grok OAuth (SuperGrok / X Premium+) Hermes Agent supports xAI Grok through a browser-based OAuth login flow against accounts.x.ai , using either a SuperGrok subscription ( grok.com ) or an X Premium+ subscription (linked X account). No `XAI_API_KEY` is required — log in once and Hermes automatically refreshes your session in the background. When you sign in with an X account that has Premium+, xAI automatically links the subscription status to your xAI session, so the OAuth flow works the same as it does for direct SuperGrok subscribers. The transport reuses the `

## 69. Nous Portal

URL: https://hermes-agent.nousresearch.com/docs/integrations/nous-portal
Local text: `text/docs/integrations/nous-portal.txt`
Matched: server, gateway, cloud, port, host, remote, ssh, environment, .env

Snippet: - - Integrations - Nous Portal On this page # Nous Portal Nous Portal is Nous Research's unified subscription gateway and the recommended way to run Hermes Agent . One OAuth login replaces the juggling act of separate accounts, API keys, and billing relationships across every model lab, search API, image generator, and browser provider you'd otherwise need to wire up by hand. If you only have time to set up one thing, set up this. The fastest path: ``` ` hermes setup --portal ` ``` That single command runs the Portal OAuth, lets yo

## 70. Voice Mode

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/voice-mode
Local text: `text/docs/user-guide/features/voice-mode.txt`
Matched: server, gateway, docker, container, cloud, port, host, environment, .env

Snippet: - - Features - Media & Web - Voice Mode On this page # Voice Mode Hermes Agent supports full voice interaction across CLI and messaging platforms. Talk to the agent using your microphone, hear spoken replies, and have live voice conversations in Discord voice channels. If you want a practical setup walkthrough with recommended configurations and real usage patterns, see Use Voice Mode with Hermes . ## Prerequisites ​ Before using voice features, make sure you have: - Hermes Agent installed — `pip install hermes-agent` (see Installation ) - An LLM provider configured — run `hermes model` o

## 71. Home Assistant Integration

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/homeassistant
Local text: `text/docs/user-guide/messaging/homeassistant.txt`
Matched: server, gateway, service, port, host, environment, .env, security, authorization

Snippet: - - Messaging Platforms - Other - Home Assistant On this page # Home Assistant Integration Hermes Agent integrates with Home Assistant in two ways: - Gateway platform — subscribes to real-time state changes via WebSocket and responds to events - Smart home tools — four LLM-callable tools for querying and controlling devices via the REST API ## Setup ​ ### 1. Create a Long-Lived Access Token ​ - Open your Home Assistant instance - Go to your Profile (click your name in the sidebar) - Scroll to Long-Lived Access Tokens - Click Create Token , give it a name like "Hermes Agent" - Copy the token ### 2. Configure Environment Variables ​ ``` ` # Add

## 72. Microsoft Teams Meetings

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/teams-meetings
Local text: `text/docs/user-guide/messaging/teams-meetings.txt`
Matched: deploy, deployment, gateway, docker, systemd, webhook, port, host, .env

Snippet: ft Graph meeting events, fetch transcripts first, fall back to recordings plus STT when needed, and deliver a structured summary to downstream sinks. Prerequisites: see Microsoft Teams for the underlying bot/credential setup. Run `hermes gateway setup` and pick Teams Meetings for a guided walk-through. This page focuses on setup and enablement: - Graph credentials - webhook listener configuration - Teams delivery modes - pipeline config shape For day-2 operations, go-live checks, and the operator worksheet, use the dedicated guide: Operate the Teams Meeting Pipeline . ## What This Feature Does ​ The pipeline: - receives Microsoft Graph webhook events - resolves the meeting and prefers transcript artifacts first - falls back to rec

## 73. Weixin (WeChat)

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/weixin
Local text: `text/docs/user-guide/messaging/weixin.txt`
Matched: deploy, deployment, server, gateway, service, webhook, port, environment, .env

Snippet: WeChat (微信), Tencent's personal messaging platform. The adapter uses Tencent's iLink Bot API for personal WeChat accounts — this is distinct from WeCom (Enterprise WeChat). Messages are delivered via long-polling, so no public endpoint or webhook is required. info This adapter is for personal WeChat accounts (微信). If you need enterprise/corporate WeChat, see the WeCom adapter instead. iLink bot identity — ordinary WeChat groups may not work QR login connects Hermes to an iLink bot identity (e.g. `a5ace6fd482e@im.bot`), not a fully scriptable ordinary personal WeChat account. Consequences: - The iLink bot identity generally cannot be invited into ordinary WeChat groups the way a normal contact can. - iLink typically does not deliver ordinary WeC

## 74. Yuanbao

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/yuanbao
Local text: `text/docs/user-guide/messaging/yuanbao.txt`
Matched: deploy, deployment, server, gateway, cloud, production, port, environment, .env

Snippet: - - Messaging Platforms - Chinese platforms - Yuanbao On this page # Yuanbao Connect Hermes to Yuanbao , Tencent's enterprise messaging platform. The adapter uses a WebSocket gateway for real-time message delivery and supports both direct (C2C) and group conversations. info Yuanbao is an enterprise messaging platform primarily used within Tencent and enterprise environments. It uses WebSocket for real-time communication, HMAC-based authentication, and supports rich media including images, files, and voice messages. ## Prerequisites ​ - A Yuanbao account with bot creation permissions - Yuanbao APP_ID and APP_SECRET (from platform admin) - Python packages: `websockets` and `httpx`

## 75. Profiles: Running Multiple Agents

URL: https://hermes-agent.nousresearch.com/docs/user-guide/profiles
Local text: `text/docs/user-guide/profiles.txt`
Matched: gateway, docker, container, systemd, service, port, environment, .env, security

Snippet: - - Using Hermes - Profiles: Running Multiple Agents On this page # Profiles: Running Multiple Agents Run multiple independent Hermes agents on the same machine — each with its own config, API keys, memory, sessions, skills, and gateway state. ## What are profiles? ​ A profile is a separate Hermes home directory. Each profile gets its own directory containing its own `config.yaml`, `.env`, `SOUL.md`, memories, sessions, skills, cron jobs, and state database. Profiles let you run separate agents for different purposes — a coding assistant, a personal bot, a research agent — without mixing up Hermes state. When you create a profile, it automatically becomes its own command. Create a profile called `coder` and you immediately have `coder

## 76. Bitwarden Secrets Manager

URL: https://hermes-agent.nousresearch.com/docs/user-guide/secrets/bitwarden
Local text: `text/docs/user-guide/secrets/bitwarden.txt`
Matched: server, gateway, cloud, port, host, environment, .env, secrets, security

Snippet: - - Using Hermes - Secrets - Bitwarden Secrets Manager On this page # Bitwarden Secrets Manager Pull API keys from Bitwarden Secrets Manager at process startup instead of storing them in plaintext inside `~/.hermes/.env`. One bootstrap secret (a machine-account access token) replaces N per-provider keys, and rotating a credential becomes a single change in the Bitwarden web app. ## How it works ​ - You create a machine account in Bitwarden Secrets Manager, give it read access to a project, and generate an access token . - He

## 77. Notion

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/productivity/productivity-notion
Local text: `text/docs/user-guide/skills/bundled/productivity/productivity-notion.txt`
Matched: deploy, server, service, webhook, port, host, .env, secrets, authorization

Snippet: on Talk to Notion two ways. Same integration token works for both — pick by what's available. ◆ `ntn` CLI — Notion's official CLI. Shorter syntax, one-line file uploads, required for Workers. macOS + Linux only as of May 2026 (Windows support "coming soon"). Default when installed. ◆ HTTP + curl — works everywhere including Windows. Default fallback when `ntn` isn't installed. ## Setup ​ ### 1. Get an integration token (required for both paths) ​ - Create an integration at https://notion.so/my-integrations - Copy the API key (starts with `ntn_` or `secret_`) - Store in `${HERMES_HOME:-~/.hermes}/.env`: ``` ` NOTION_API_KEY=ntn_your_key_here ` ``` - Share target pages/databases with the integration in Notion: page menu `...` → `Connect

## 78. Concept Diagrams

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/creative/creative-concept-diagrams
Local text: `text/docs/user-guide/skills/optional/creative/creative-concept-diagrams.txt`
Matched: deploy, server, container, cloud, production, service, port, host, security

Snippet: es), anatomy, floor plans, cross-sections, narrative journeys (lifecycle of X, process of Y), hub-spoke system integrations (smart city, IoT), and exploded layer views. If a more specialized skill exists for the subject (dedicated software/cloud architecture, hand-drawn sketches, animated explainers, etc.), prefer that — otherwise this skill can also serve as a general-purpose SVG diagram fallback with a clean educational look. Ships with 15 example diagrams. ## Skill metadata ​ Source Optional — install with `hermes skills install official/creative/concept-diagrams` Path `optional-skills/creative/concept-diagrams` Version `0.1.0` Author v1k22 (original PR), ported into hermes-agent License MIT Platforms linux, macos, windows Tags `diagrams`, `svg

## 79. Modal Serverless Gpu

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-modal
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-modal.txt`
Matched: deploy, deployment, server, container, cloud, service, port, remote, secrets

Snippet: - - Features - Skills - Optional - mlops - Modal Serverless Gpu On this page # Modal Serverless Gpu Serverless GPU cloud platform for running ML workloads. Use when you need on-demand GPU access without infrastructure management, deploying ML models as APIs, or running batch jobs with automatic scaling. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mlops/modal` Path `optional-skills/mlops/modal` Version `1.0.0` Author Orchestra Research License MIT Dependencies `modal>=0.64.0` Platforms linux, macos, windows Tags `Infras

## 80. Telephony

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/productivity/productivity-telephony
Local text: `text/docs/user-guide/skills/optional/productivity/productivity-telephony.txt`
Matched: deploy, deployment, server, gateway, service, webhook, port, host, .env

Snippet: This optional skill gives Hermes practical phone capabilities while keeping telephony out of the core tool list. It ships with a helper script, `scripts/telephony.py`, that can: - save provider credentials into `${HERMES_HOME:-~/.hermes}/.env` - search for and buy a Twilio phone number - remember that owned number for later sessions - send SMS / MMS from the owned number - poll inbound SMS for that number with no webhook server required - make direct Twilio calls using TwiML `<Say>` or `<Play>` - import the owned Twilio number into Vapi - place outbound AI calls through Bland.ai or Vapi ## What this solves ​ This skill is meant to cover the practical phone tasks users actually want: - outbound calls - texting - owning a reusa

## 81. Oss Forensics

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/security/security-oss-forensics
Local text: `text/docs/user-guide/skills/optional/security/security-oss-forensics.txt`
Matched: cloud, production, service, port, remote, environment, secrets, security, authorization

Snippet: - - Features - Skills - Optional - security - Oss Forensics On this page # Oss Forensics Supply chain investigation, evidence recovery, and forensic analysis for GitHub repositories. Covers deleted commit recovery, force-push detection, IOC extraction, multi-source evidence collection, hypothesis formation/validation, and structured forensic reporting. Inspired by RAPTOR's 1800+ line OSS Forensics system. ## Skill metadata ​ Source Optional — install with `hermes skills install official/security/oss-forensics` Path `optional-skills/security/o

## 82. Architecture

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/architecture
Local text: `text/docs/developer-guide/architecture.txt`
Matched: server, gateway, docker, webhook, port, ssh, environment, authorization

Snippet: rient yourself in the codebase, then dive into subsystem-specific docs for implementation details. ## System Overview ​ ``` ` ┌─────────────────────────────────────────────────────────────────────┐ │ Entry Points │ │ │ │ CLI (cli.py) Gateway (gateway/run.py) ACP (acp_adapter/) │ │ Batch Runner API Server Python Library │ └──────────┬──────────────┬───────────────────────┬───────────────────┘ │ │ │ ▼ ▼ ▼ ┌─────────────────────────────────────────────────────────────────────┐ │ AIAgent (run_agent.py) │ │ │ │ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ │ │ │ Prompt │ │ Provider │ │ Tool │ │ │ │ Builder │ │ Resolution │ │ Dispatch │ │ │ │ (prompt_ │ │ (runtime_ │ │ (model_ │ │ │ │ builder.py) │ │ provider.py)│ │ tools.py) │ │ │

## 83. Contributing

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/contributing
Local text: `text/docs/developer-guide/contributing.txt`
Matched: gateway, docker, container, port, environment, .env, secrets, security

Snippet: - - Developer Guide - Contributing On this page # Contributing Thank you for contributing to Hermes Agent! This guide covers setting up your dev environment, understanding the codebase, and getting your PR merged. ## Contribution Priorities ​ We value contributions in this order: - Bug fixes — crashes, incorrect behavior, data loss - Cross-platform compatibility — macOS, different Linux distros, WSL2 - Security hardening — shell injection, prompt injection, path traversal - Performance and robustness — retry logic, error handling, graceful degradation - New skills — broadly useful ones (see Creating Skills ) - New tools — rarely needed; most c

## 84. Google Gemini

URL: https://hermes-agent.nousresearch.com/docs/guides/google-gemini
Local text: `text/docs/guides/google-gemini.txt`
Matched: deploy, deployment, gateway, cloud, production, port, host, .env

Snippet: On this page # Google Gemini Hermes Agent supports Google Gemini as a native provider using the Google AI Studio / Gemini API — not the OpenAI-compatible endpoint. This lets Hermes translate its internal OpenAI-shaped message and tool loop into Gemini's native `generateContent` API while preserving tool calling, streaming, multimodal inputs, and Gemini-specific response metadata. Hermes also supports a separate Google Gemini (OAuth) provider that uses the same Cloud Code Assist backend as Google's Gemini CLI. Use the API-key provider (`gemini`) for the lowes

## 85. Migrate from OpenClaw

URL: https://hermes-agent.nousresearch.com/docs/guides/migrate-from-openclaw
Local text: `text/docs/guides/migrate-from-openclaw.txt`
Matched: server, gateway, docker, webhook, port, environment, .env, secrets

Snippet: - - Guides & Tutorials - Migrate from OpenClaw On this page # Migrate from OpenClaw `hermes claw migrate` imports your OpenClaw (or legacy Clawdbot/Moldbot) setup into Hermes. This guide covers exactly what gets migrated, the config key mappings, and what to verify after migration. tip If your OpenClaw setup was multi-provider, `hermes setup --portal` collapses it to one OAuth — 300+ models plus the Tool Gateway in a single login. See Nous Portal . ## Quick start ​ ``` ` # Preview then migrate (always shows a preview first, then asks to confirm) hermes claw migrate # Preview only, no changes hermes claw migrate -

## 86. Run Hermes Agent with Nous Portal

URL: https://hermes-agent.nousresearch.com/docs/guides/run-hermes-with-nous-portal
Local text: `text/docs/guides/run-hermes-with-nous-portal.txt`
Matched: server, gateway, cloud, port, host, remote, ssh, .env

Snippet: - - Guides & Tutorials - Run Hermes Agent with Nous Portal On this page # Run Hermes Agent with Nous Portal This guide walks you through running Hermes Agent on a Nous Portal subscription end to end — from signing up to verifying that every tool routes correctly. If you just want the overview of what the Portal is and what's in the subscription, see the Nous Portal integration page . This page is the task script. ## Prerequisites ​ - Hermes Agent installed ( Quickstart ) - A web browser on the machine you're setting up (or SSH port forwarding — see OAuth ove

## 87. Slash Commands Reference

URL: https://hermes-agent.nousresearch.com/docs/reference/slash-commands
Local text: `text/docs/reference/slash-commands.txt`
Matched: deploy, server, gateway, port, host, environment, .env, security

Snippet: slash-command surfaces, both driven by a central `COMMAND_REGISTRY` in `hermes_cli/commands.py`: - Interactive CLI slash commands — dispatched by `cli.py`, with autocomplete from the registry - Messaging slash commands — dispatched by `gateway/run.py`, with help text and platform menus generated from the registry Installed skills are also exposed as dynamic slash commands on both surfaces. That includes bundled skills like `/plan`, which opens plan mode and saves markdown plans under `.hermes/plans/` relative to the active workspace/backend working directory. ## Permissions and admin/user split ​ Every messaging platform that supports a per-user allowlist (Telegram, Discord, Slack, Matrix, Mattermost, Signal, …) also supports a two-tier slas

## 88. Built-in Plugins

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/built-in-plugins
Local text: `text/docs/user-guide/features/built-in-plugins.txt`
Matched: gateway, cloud, production, port, host, environment, .env, security

Snippet: ​ The repo ships these bundled plugins under `plugins/`. All are opt-in — enable them via `hermes plugins enable <name>`. Plugin Kind Purpose `disk-cleanup` hooks + slash command Auto-track ephemeral files and clean them on session end `security-guidance` hooks Pattern-match dangerous code on `write_file`/`patch` and append a security warning (or block) — 25 rules (Apache-2.0 fork of Anthropic's `claude-plugins-official` patterns) `observability/langfuse` hooks Trace turns / LLM calls / tools to Langfuse `observability/nemo_relay` hooks Relay observability events (turns / LLM calls / tools) to an NVIDIA NeMo endpoint `teams_pipeline` standalone Microsoft Teams meeting pipeline — Graph-backed, transcript-first meeting summaries `spotify` backend (7

## 89. Credential Pools

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/credential-pools
Local text: `text/docs/user-guide/features/credential-pools.txt`
Matched: server, gateway, systemd, port, host, environment, .env, secrets

Snippet: on; fallback providers are cross-provider failover. Pools are tried first — if all pool keys are exhausted, then the fallback provider activates. tip Credential pools are mainly for API-key providers (OpenRouter, Anthropic). A single Nous Portal OAuth covers 300+ models, so most users don't need a pool when on Portal. ## How It Works ​ ``` ` Your request → Pick key from pool (round_robin / least_used / fill_first / random) → Send to provider → 429 rate limit? → Plan/usage limit reached (e.g. ChatGPT/Codex "usage limit reached")? → Rotate to next pool key immediately (no retry — the cap won't clear on retry) → Generic / transient 429? → Retry same key once (transient blip) → Second 429 → rotate to next pool key → All keys exhausted → fall

## 90. Spotify

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/spotify
Local text: `text/docs/user-guide/features/spotify.txt`
Matched: container, port, host, remote, ssh, environment, .env, authorization

Snippet: the app registration inline: - Opens `https://developer.spotify.com/dashboard` in your browser - Prints the exact values to paste into Spotify's "Create app" form - Prompts you for the Client ID you get back - Saves it to `~/.hermes/.env` so future runs skip this step - Continues straight into the OAuth consent flow After you approve, tokens are written under `providers.spotify` in `~/.hermes/auth.json`. The active inference provider is NOT changed — Spotify auth is independent of your LLM provider. ### Creating the Spotify app (what the wizard asks for) ​ When the dashboard opens, click Create app and fill in: Field Value App name anything (e.g. `hermes-agent`) App description anything (e.g. `personal Hermes integration`) Website leav

## 91. BlueBubbles (iMessage)

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/bluebubbles
Local text: `text/docs/user-guide/messaging/bluebubbles.txt`
Matched: server, gateway, cloud, webhook, port, host, environment, .env

Snippet: - - Messaging Platforms - Other - BlueBubbles (iMessage) On this page # BlueBubbles (iMessage) Connect Hermes to Apple iMessage via BlueBubbles — a free, open-source macOS server that bridges iMessage to any device. ## Prerequisites ​ - A Mac (always on) running BlueBubbles Server - Apple ID signed into Messages.app on that Mac - BlueBubbles Server v1.0.0+ (webhooks require this version) - Network connectivity between Hermes and the BlueBubbles server ## Setup ​ ### 1. Install BlueBubbles Server ​ Download and install from bluebubbles.app . Complete the setup wizard — sign in with your Apple ID and configure a connection method (local network, Ngrok, Cloudflare, or Dyn

## 92. Google Chat Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/google_chat
Local text: `text/docs/user-guide/messaging/google_chat.txt`
Matched: gateway, cloud, service, port, host, .env, security, authorization

Snippet: - - Messaging Platforms - Other - Google Chat On this page # Google Chat Setup Connect Hermes Agent to Google Chat as a bot. The integration uses Cloud Pub/Sub pull subscriptions for inbound events and the Chat REST API for outbound messages. Equivalent ergonomics to Slack Socket Mode or Telegram long-polling: your Hermes process does not need a public URL, a tunnel, or a TLS certificate. It connects, authenticates, and listens on a subscription — the same way a Telegram bot listens on a token. Run `hermes gateway setup` and pick Google Chat for a guided walk-through. Workspace edition Google Chat is part of Google Workspace. You can use this integration w

## 93. LINE Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/line
Local text: `text/docs/user-guide/messaging/line.txt`
Matched: gateway, cloud, production, webhook, port, host, environment, .env

Snippet: platform plugin under `plugins/platforms/line/` — no core edits, just enable it like any other platform. LINE is the dominant messaging app in Japan, Taiwan, and Thailand. If your users live there, this is how they reach you. Run `hermes gateway setup` and pick LINE for a guided walk-through. ## How the bot responds ​ Context Behavior 1:1 chat (`U` IDs) Responds to every message Group chat (`C` IDs) Responds when the group is on the allowlist Multi-user room (`R` IDs) Responds when the room is on the allowlist Inbound text, images, audio, video, files, stickers, and locations are all handled. Outbound text uses the free reply token first (single-use, ~60s window) and falls back to the metered Push API when the token has expired. ## Step 1: Cre

## 94. Photon iMessage

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/photon
Local text: `text/docs/user-guide/messaging/photon.txt`
Matched: server, gateway, service, webhook, port, host, .env, authorization

Snippet: - - Messaging Platforms - Other - Photon iMessage On this page # Photon iMessage Connect Hermes to iMessage through Photon , a managed service that handles the Apple line allocation and abuse-prevention layer so you don't have to run your own Mac relay. The free tier uses Photon's shared iMessage line pool — different recipients may see different sending numbers, but each conversation stays stable. The paid Business tier gives every user the same dedicated number; the plugin supports both, and the free tier is the recommended starting point. Free to start Photon's shared-line pool is free. No subscription is required to send your first iMessage

## 95. Slack Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/slack
Local text: `text/docs/user-guide/messaging/slack.txt`
Matched: server, gateway, service, port, environment, .env, security, authorization

Snippet: ect Hermes Agent to Slack as a bot using Socket Mode. Socket Mode uses WebSockets instead of public HTTP endpoints, so your Hermes instance doesn't need to be publicly accessible — it works behind firewalls, on your laptop, or on a private server. Classic Slack Apps Deprecated Classic Slack apps (using RTM API) were fully deprecated in March 2025 . Hermes uses the modern Bolt SDK with Socket Mode. If you have an old classic app, you must create a new one following the steps below. ## Overview ​ Component Value Library `slack-bolt` / `slack_sdk` for Python (Socket Mode) Connection WebSocket — no public URL required Auth tokens needed Bot Token (`xoxb-`) + App-Level Token (`xapp-`) User identification Slack Member IDs (e.g., `U01ABC2DEF3`) ## Ste

## 96. WhatsApp Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/whatsapp
Local text: `text/docs/user-guide/messaging/whatsapp.txt`
Matched: gateway, container, cloud, service, webhook, port, .env, security

Snippet: connects to WhatsApp through a built-in bridge based on Baileys . This works by emulating a WhatsApp Web session — not through the official WhatsApp Business API. No Meta developer account or Business verification is required. Run `hermes gateway setup` and pick WhatsApp for a guided walk-through. Two WhatsApp integrations This page is for the Baileys bridge — quick to set up, personal accounts, no public URL needed, ban risk. If you're running a real business bot and want stability, see the WhatsApp Business Cloud API guide instead. It's the official Meta-supported path: no account ban risk, but requires a Meta Business account and a public webhook URL. The two adapters can also run in parallel against different phone numbers if you have a reaso

## 97. Sessions

URL: https://hermes-agent.nousresearch.com/docs/user-guide/sessions
Local text: `text/docs/user-guide/sessions.txt`
Matched: deploy, deployment, server, gateway, docker, webhook, port, secrets

Snippet: any content Hermes explicitly injects for that turn. Media attachments are handled as turn-scoped inputs: - Images may be attached natively to the next model call, or pre-analyzed into a text description when the active model does not support native vision. - Audio is transcribed into text when speech-to-text is configured. - Text documents can have their extracted text included; other document types are usually represented by a saved local path and a short note. - Attachment paths and extracted/derived text can appear in the transcript, but the raw image, audio, or binary file bytes are not repeatedly copied into future prompts. For example, if a user sends an image and asks Hermes to make a meme from it, Hermes may inspect that image once

## 98. Github Repo Management

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/github/github-github-repo-management
Local text: `text/docs/user-guide/skills/bundled/github/github-github-repo-management.txt`
Matched: deploy, port, remote, ssh, environment, .env, secrets, authorization

Snippet: - - Features - Skills - Bundled - github - Github Repo Management On this page # Github Repo Management Clone/create/fork repos; manage remotes, releases. ## Skill metadata ​ Source Bundled (installed by default) Path `skills/github/github-repo-management` Version `1.1.0` Author Hermes Agent License MIT Platforms linux, macos, windows Tags `GitHub`, `Repositories`, `Git`, `Releases`, `Secrets`, `Configuration` Related skills `github-auth` , `github-pr-workflow` , `github-issues` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as inst

## 99. Serving Llms Vllm

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/mlops/mlops-inference-vllm
Local text: `text/docs/user-guide/skills/bundled/mlops/mlops-inference-vllm.txt`
Matched: deploy, deployment, server, docker, production, port, host, remote

Snippet: /mlops/inference/vllm` Version `1.0.0` Author Orchestra Research License MIT Dependencies `vllm`, `torch`, `transformers` Platforms linux, macos Tags `vLLM`, `Inference Serving`, `PagedAttention`, `Continuous Batching`, `High Throughput`, `Production`, `OpenAI API`, `Quantization`, `Tensor Parallelism` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # vLLM - High-Performance LLM Serving ## When to use ​ Use when deploying production LLM APIs, optimizing inference latency/throughput, or serving models with limited GPU memory. Supports OpenAI-compatible endpoints, quantization (GPTQ/AWQ/FP8), an

## 100. Llm Wiki

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/research/research-llm-wiki
Local text: `text/docs/user-guide/skills/bundled/research/research-llm-wiki.txt`
Matched: server, systemd, daemon, service, port, remote, environment, .env

Snippet: ion and an existing wiki is present at the configured path - Asks to lint, audit, or health-check their wiki - References their wiki, knowledge base, or "notes" in a research context ## Wiki Location ​ Location: Set via `WIKI_PATH` environment variable (e.g. in `${HERMES_HOME:-~/.hermes}/.env`). If unset, defaults to `~/wiki`. ``` ` WIKI = " ${WIKI_PATH :- $HOME / wiki} " ` ``` The wiki is just a directory of markdown files — open it in Obsidian, VS Code, or any editor. No database, no special tooling required. ## Architecture: Three Layers ​ ``` ` wiki/ ├── SCHEMA.md # Conventions, structure rules, domain config ├── index.md # Sectioned content catalog with one-line summaries ├── log.md # Chronological action log (append-only, rota

## 101. Python Debugpy

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/software-development/software-development-python-debugpy
Local text: `text/docs/user-guide/skills/bundled/software-development/software-development-python-debugpy.txt`
Matched: server, gateway, daemon, port, host, remote, environment, security

Snippet: - - Features - Skills - Bundled - software-development - Python Debugpy On this page # Python Debugpy Debug Python: pdb REPL + debugpy remote (DAP). ## Skill metadata ​ Source Bundled (installed by default) Path `skills/software-development/python-debugpy` Version `1.0.0` Author Hermes Agent License MIT Platforms linux, macos Tags `debugging`, `python`, `pdb`, `debugpy`, `breakpoints`, `dap`, `post-mortem` Related skills `systematic-debugging` , `node-inspect-debugger` , `debugging-hermes-tui-commands` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is wh

## 102. Docker Management

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/devops/devops-docker-management
Local text: `text/docs/user-guide/skills/optional/devops/devops-docker-management.txt`
Matched: docker, container, service, nginx, port, host, environment, security

Snippet: - - Features - Skills - Optional - devops - Docker Management On this page # Docker Management Manage Docker containers, images, volumes, networks, and Compose stacks — lifecycle ops, debugging, cleanup, and Dockerfile optimization. ## Skill metadata ​ Source Optional — install with `hermes skills install official/devops/docker-management` Path `optional-skills/devops/docker-management` Version `1.0.0` Author sprmn24 License MIT Platforms linux, macos, windows Tags `docker`, `containers`, `devops`, `infrastructure`, `compose`, `images`, `volumes`, `net

## 103. Qdrant Vector Search

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-qdrant
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-qdrant.txt`
Matched: deploy, deployment, docker, container, cloud, production, port, host

Snippet: - - Features - Skills - Optional - mlops - Qdrant Vector Search On this page # Qdrant Vector Search High-performance vector similarity search engine for RAG and semantic search. Use when building production RAG systems requiring fast nearest neighbor search, hybrid search with filtering, or scalable vector storage with Rust-powered performance. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mlops/qdrant` Path `optional-skills/mlops/qdrant` Version `1.0.0` Author Orchestra Research License MIT Dependencies `qdrant-client>=1.12.0` Platforms linux, macos, windows Tags `RAG`, `Vector Search`, `Qdrant`, `Semantic Search`, `Embeddings`, `Similarity Search`, `HNSW`, `Producti

## 104. Gitnexus Explorer

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/research/research-gitnexus-explorer
Local text: `text/docs/user-guide/skills/optional/research/research-gitnexus-explorer.txt`
Matched: server, cloud, production, service, nginx, port, host, remote

Snippet: - - Features - Skills - Optional - research - Gitnexus Explorer On this page # Gitnexus Explorer Index a codebase with GitNexus and serve an interactive knowledge graph via web UI + Cloudflare tunnel. ## Skill metadata ​ Source Optional — install with `hermes skills install official/research/gitnexus-explorer` Path `optional-skills/research/gitnexus-explorer` Version `1.0.0` Author Hermes Agent + Teknium License MIT Platforms linux, macos, windows Tags `gitnexus`, `code-intelligence`, `knowledge-graph`, `visualization` Related skills `native-mcp`, `codebase-inspection` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is

## 105. Qmd

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/research/research-qmd
Local text: `text/docs/user-guide/skills/optional/research/research-qmd.txt`
Matched: server, cloud, systemd, daemon, service, port, host, environment

Snippet: - Features - Skills - Optional - research - Qmd On this page # Qmd Search personal knowledge bases, notes, docs, and meeting transcripts locally using qmd — a hybrid retrieval engine with BM25, vector search, and LLM reranking. Supports CLI and MCP integration. ## Skill metadata ​ Source Optional — install with `hermes skills install official/research/qmd` Path `optional-skills/research/qmd` Version `1.0.0` Author Hermes Agent + Teknium License MIT Platforms macos, linux Tags `Search`, `Knowledge-Base`, `RAG`, `Notes`, `MCP`, `Local-AI` Related skills `obsidian` , `native-mcp`, `arxiv` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agen

## 106. TUI

URL: https://hermes-agent.nousresearch.com/docs/user-guide/tui
Local text: `text/docs/user-guide/tui.txt`
Matched: server, gateway, port, host, remote, ssh, environment, .env

Snippet: y ID or title hermes --tui -r 20260409_000000_aa11bb hermes --tui --resume "my t0p session" # Run source directly — skips the prebuild step (for TUI contributors) hermes --tui --dev ` ``` You can also enable it via env var: ``` ` export HERMES_TUI = 1 hermes # now uses the TUI hermes chat # same ` ``` Or make it the persistent default in `~/.hermes/config.yaml`: ``` ` display : interface : tui # "cli" (default) or "tui" ` ``` With `display.interface: tui`, a bare `hermes` (and `hermes chat`) launches the TUI. Explicit flags always win — run `hermes --cli` to drop back to the classic REPL for a single invocation, or `hermes --tui` / `HERMES_TUI=1` to force the TUI when the config default is `cli`. The classic CLI remains the shipped d

## 107. Building a Web Search Provider Plugin

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/web-search-provider-plugin
Local text: `text/docs/developer-guide/web-search-provider-plugin.txt`
Matched: server, service, port, host, environment, security, authorization

Snippet: - - Developer Guide - Extending - Web Search Provider Plugins On this page # Building a Web Search Provider Plugin Web-search provider plugins register a backend that services `web_search`, `web_extract`, and (optionally) deep-crawl tool calls. Built-in providers — Firecrawl, SearXNG, Tavily, Exa, Parallel, Brave Search (free tier), xAI, and DDGS — all ship as plugins under `plugins/web/<name>/`. You can add a new one, or override a bundled one, by dropping a directory next to them. tip Web search is one of several backend plugins Hermes supports. The others (with their own ABCs) are Image Generation Provider Plugins , Video Generation Provider Plugins , Memory Provider Plugins

## 108. Hermes on Android with Termux

URL: https://hermes-agent.nousresearch.com/docs/getting-started/termux
Local text: `text/docs/getting-started/termux.txt`
Matched: server, gateway, docker, service, port, environment, .env

Snippet: mux This is the tested path for running Hermes Agent directly on an Android phone through Termux . It gives you a working local CLI on the phone, plus the core extras that are currently known to install cleanly on Android. ## What is supported in the tested path? ​ The tested Termux bundle installs: - the Hermes CLI - cron support - PTY/background terminal support - Telegram gateway support (manual / best-effort background runs) - MCP support - Honcho memory support - ACP support Concretely, it maps to: ``` ` python -m pip install -e '.[termux]' -c constraints-termux.txt ` ``` ## What is not part of the tested path yet? ​ A few features still need desktop/server-style dependencies that are not published for Android, or have n

## 109. Updating & Uninstalling

URL: https://hermes-agent.nousresearch.com/docs/getting-started/updating
Local text: `text/docs/getting-started/updating.txt`
Matched: gateway, production, systemd, service, port, ssh, environment

Snippet: /.hermes/` directory. - Git pull — pulls the latest code from the `main` branch and updates submodules - Post-pull syntax validation + auto-rollback — after the pull, Hermes compiles the eight critical files every `hermes` invocation imports at startup. If any fails to parse (e.g. an orphan merge-conflict marker, an accidentally truncated file), Hermes runs `git reset --hard <pre-pull-sha>` to roll the install back so your shell stays bootable. Re-run `hermes update` once the upstream fix lands. - Dependency install — runs `uv pip install -e ".[all]"` to pick up new or changed dependencies - Config migration — detects new config options added since your version and prompts you to set them - Gateway auto-restart — running gateways are refres

## 110. Tutorial: Build a GitHub PR Review Agent

URL: https://hermes-agent.nousresearch.com/docs/guides/github-pr-review-agent
Local text: `text/docs/guides/github-pr-review-agent.txt`
Matched: server, gateway, service, webhook, environment, secrets, security

Snippet: ng for eyeballs. Junior devs merge bugs because nobody had time to check. You spend your mornings catching up on diffs instead of building. The solution: An AI agent that watches your repos around the clock, reviews every new PR for bugs, security issues, and code quality, and sends you a summary — so you only spend time on PRs that actually need human judgment. What you'll build: ``` ` ┌───────────────────────────────────────────────────────────────────┐ │ │ │ Cron Timer ──▶ Hermes Agent ──▶ GitHub API ──▶ Review │ │ (every 2h) + gh CLI (PR diffs) delivery │ │ + skill (Telegram, │ │ + memory Discord, │ │ local) │ │ │ └───────────────────────────────────────────────────────────────────┘ ` ``` This guide uses cron jobs to poll for PRs on

## 111. MiniMax OAuth

URL: https://hermes-agent.nousresearch.com/docs/guides/minimax-oauth
Local text: `text/docs/guides/minimax-oauth.txt`
Matched: server, container, port, remote, environment, .env, authorization

Snippet: On this page # MiniMax OAuth Hermes Agent supports MiniMax through a browser-based OAuth login flow, using the same credentials as the MiniMax portal . No API key or credit card is required — log in once and Hermes automatically refreshes your session. The transport reuses the `anthropic_messages` adapter (MiniMax exposes an Anthropic Messages-compatible endpoint at `/anthropic`), so all existing tool-calling, streaming, and context features work without any adapter changes. ## Overview ​ Item Value Provider ID `minimax-oauth` Display name MiniMax (OAuth)

## 112. Pipe Script Output to Messaging Platforms

URL: https://hermes-agent.nousresearch.com/docs/guides/pipe-script-output
Local text: `text/docs/guides/pipe-script-output.txt`
Matched: deploy, gateway, cloud, port, host, environment, .env

Snippet: t Output to Messaging Platforms `hermes send` is a small, scriptable CLI that pushes a message to any messaging platform Hermes is already configured for. Think of it as a cross-platform `curl` for notifications — you don't need a running gateway, you don't need an LLM, and you don't need to re-paste bot tokens into each of your scripts. Use it for: - System monitoring (memory, disk, GPU temp, long-running job finished) - CI/CD notifications (deploy done, test failure) - Cron scripts that need to ping you with results - Quick one-shot messages from a terminal - Piping any tool's output anywhere (`make | hermes send --to slack:#builds`) The command reuses the same credentials and platform adapters that `hermes gateway` already uses, so th

## 113. Use Voice Mode with Hermes

URL: https://hermes-agent.nousresearch.com/docs/guides/use-voice-mode-with-hermes
Local text: `text/docs/guides/use-voice-mode-with-hermes.txt`
Matched: server, gateway, docker, cloud, port, environment, .env

Snippet: h Hermes On this page # Use Voice Mode with Hermes This guide is the practical companion to the Voice Mode feature reference . If the feature page explains what voice mode can do, this guide shows how to actually use it well. tip Nous Portal bundles both the LLM and TTS through one OAuth — voice mode works end-to-end with no extra credentials. ## What voice mode is good for ​ Voice mode is especially useful when: - you want a hands-free CLI workflow - you want spoken responses in Telegram or Discord - you want Hermes sitting in a Discord voice channel for live conversation - you want quick idea capture, debugging, or back-and-forth while walking around instead of typing ## Choose your voice mode setup ​ There are really three diffe

## 114. Integrations

URL: https://hermes-agent.nousresearch.com/docs/integrations/
Local text: `text/docs/integrations/index.txt`
Matched: server, gateway, cloud, service, webhook, port, host

Snippet: - - Integrations - Overview On this page # Integrations Hermes Agent connects to external systems for AI inference, tool servers, IDE workflows, programmatic access, and more. These integrations extend what Hermes can do and where it can run. Start here If you only have time to set up one integration, set up Nous Portal — a single OAuth login covers 300+ models plus the four Tool Gateway tools (web search, image generation, TTS, and browser automation). ## AI Providers & Routing ​ Hermes supports multiple AI inference providers out of the box. Use `hermes model` to configure interactively, or set them in `config.yaml`. - AI Prov

## 115. MCP Config Reference

URL: https://hermes-agent.nousresearch.com/docs/reference/mcp-config-reference
Local text: `text/docs/reference/mcp-config-reference.txt`
Matched: server, service, port, remote, environment, secrets, authorization

Snippet: Reference On this page # MCP Config Reference This page is the compact reference companion to the main MCP docs. For conceptual guidance, see: - MCP (Model Context Protocol) - Use MCP with Hermes ## Root config shape ​ ``` ` mcp_servers : <server_name> : command : "..." # stdio servers args : [ ] env : { } # OR url : "..." # HTTP servers headers : { } # Optional HTTP/SSE TLS settings: ssl_verify : true # bool or path to a CA bundle (PEM) client_cert : "/path/to/cert.pem" # mTLS client certificate (see below) # client_key: "/path/to/key.pem" # optional, when key lives in a separate file enabled : true timeout : 120 connect_timeout : 60 supports_parallel_tool_calls : false tools : include : [ ] exclude : [ ] resources :

## 116. Profile Commands Reference

URL: https://hermes-agent.nousresearch.com/docs/reference/profile-commands
Local text: `text/docs/reference/profile-commands.txt`
Matched: server, gateway, port, host, ssh, environment, .env

Snippet: . `describe` Read or set a profile's description (used by the kanban orchestrator for routing). `delete` Delete a profile. `show` Show details about a profile. `alias` Regenerate the shell alias for a profile. `rename` Rename a profile. `export` Export a profile to a tar.gz archive. `import` Import a profile from a tar.gz archive. `install` Install a profile distribution from a git URL or local directory. See Profile Distributions . `update` Re-pull a distribution-managed profile and re-apply its bundle. `info` Show distribution metadata for a profile (origin URL, commit, last update). ## `hermes profile list` ​ ``` ` hermes profile list ` ``` Lists all profiles. The currently active profile is marked with `*`. Example: ``` ` $ hermes profil

## 117. CLI Interface

URL: https://hermes-agent.nousresearch.com/docs/user-guide/cli
Local text: `text/docs/user-guide/cli.txt`
Matched: gateway, daemon, nginx, port, host, ssh, security

Snippet: — not a web UI. It features multiline editing, slash-command autocomplete, conversation history, interrupt-and-redirect, and streaming tool output. Built for people who live in the terminal. First-time setup One command — `hermes setup --portal` — and you're ready to `hermes chat`. See Nous Portal . tip Hermes also ships a modern TUI with modal overlays, mouse selection, and non-blocking input. Launch it with `hermes --tui` — see the TUI guide. ## Running the CLI ​ ``` ` # Start an interactive session (default) hermes # Single query mode (non-interactive) hermes chat -q "Hello" # With a specific model hermes chat --model "anthropic/claude-sonnet-4" # With a specific provider hermes chat --provider nous # Use Nous Portal hermes chat -

## 118. Code Execution (Programmatic Tool Calling)

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/code-execution
Local text: `text/docs/user-guide/features/code-execution.txt`
Matched: webhook, port, host, environment, .env, secrets, security

Snippet: ution (Programmatic Tool Calling) The `execute_code` tool lets the agent write Python scripts that call Hermes tools programmatically, collapsing multi-step workflows into a single LLM turn. The script runs in a child process on the agent host, communicating with Hermes over a Unix domain socket RPC. ## How It Works ​ - The agent writes a Python script using `from hermes_tools import ...` - Hermes generates a `hermes_tools.py` stub module with RPC functions - Hermes opens a Unix domain socket and starts an RPC listener thread - The script runs in a child process — tool calls travel over the socket back to Hermes - Only the script's `print()` output is returned to the LLM; intermediate tool results never enter the context window ``` ` #

## 119. Context Files

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/context-files
Local text: `text/docs/user-guide/features/context-files.txt`
Matched: deploy, deployment, server, docker, port, .env, security

Snippet: gent automatically discovers and loads context files that shape how it behaves. Some are project-local and discovered from your working directory. `SOUL.md` is now global to the Hermes instance and is loaded from `HERMES_HOME` only. ## Supported Context Files ​ File Purpose Discovery .hermes.md / HERMES.md Project instructions (highest priority) Walks to git root AGENTS.md Project instructions, conventions, architecture CWD at startup + subdirectories progressively CLAUDE.md Claude Code context files (also detected) CWD at startup + subdirectories progressively SOUL.md Global personality and tone customization for this Hermes instance `HERMES_HOME/SOUL.md` only .cursorrules Cursor IDE coding conventions CWD only .cursor/rules/*.mdc Cursor IDE rule

## 120. Deliverable Mode

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/deliverable-mode
Local text: `text/docs/user-guide/features/deliverable-mode.txt`
Matched: server, gateway, service, port, host, remote, .env

Snippet: - - Features - Media & Web - Deliverable Mode On this page # Deliverable Mode When Hermes Agent runs inside a messaging gateway (Slack, Discord, Telegram, WhatsApp, Signal, etc.), it can deliver generated files directly into the chat — not as paths the user has to copy, but as native attachments. A chart shows up as an inline image. A PDF report shows up as a file download. A spreadsheet uploads as `.xlsx`. The agent does not need to write a `MEDIA:` tag or do anything special — it just generates the file and mentions its absolute path in the response. The gateway picks the path out of the text, removes it from the visible message,

## 121. Language Server Protocol (LSP)

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/lsp
Local text: `text/docs/user-guide/features/lsp.txt`
Matched: server, gateway, docker, daemon, service, port, host

Snippet: - - Features - Core - LSP — Semantic Diagnostics On this page # Language Server Protocol (LSP) Hermes runs full language servers — pyright, gopls, rust-analyzer, typescript-language-server, clangd, and ~20 more — as background subprocesses and feeds their semantic diagnostics into the post-write lint check used by `write_file` and `patch`. When the agent edits a file, it sees exactly the errors that edit introduced — not just syntax errors, but type errors, undefined names, missing imports, and project-wide semantic issues the language server detects. This is the same architecture top

## 122. Persistent Memory

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/memory
Local text: `text/docs/user-guide/features/memory.txt`
Matched: server, docker, service, port, ssh, environment, security

Snippet: - - Features - Core - Persistent Memory On this page # Persistent Memory Hermes Agent has bounded, curated memory that persists across sessions. This lets it remember your preferences, your projects, your environment, and things it has learned. ## How It Works ​ Two files make up the agent's memory: File Purpose Char Limit MEMORY.md Agent's personal notes — environment facts, conventions, things learned 2,200 chars (~800 tokens) USER.md User profile — your preferences, communication style, expectations 1,375 chars (~500 tokens) Both are stored in `~/.hermes/memories/` and are injected into the system prompt as a frozen snapshot at session start. The agent manages its own memory via the `memory` tool — it can ad

## 123. Memory Providers

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/memory-providers
Local text: `text/docs/user-guide/features/memory-providers.txt`
Matched: server, container, cloud, port, host, environment, .env

Snippet: stem prompt (what the provider knows) - Prefetches relevant memories before each turn (background, non-blocking) - Syncs conversation turns to the provider after each response - Extracts memories on session end (for providers that support it) - Mirrors built-in memory writes to the external provider - Adds provider-specific tools so the agent can search, store, and manage memories The built-in memory (MEMORY.md / USER.md) continues to work exactly as before. The external provider is additive. ## Available Providers ​ ### Honcho ​ AI-native cross-session user modeling with dialectic reasoning, session-scoped context injection, semantic search, and persistent conclusions. Base context now includes the session summary alongside user rep

## 124. Plugins

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/plugins
Local text: `text/docs/user-guide/features/plugins.txt`
Matched: server, gateway, service, webhook, port, host, remote

Snippet: ugins/hello-world/plugin.yaml` ``` ` name : hello - world version : "1.0" description : A minimal example plugin ` ``` `~/.hermes/plugins/hello-world/__init__.py` ``` ` """Minimal Hermes plugin — registers a tool and a hook.""" import json def register ( ctx ) : # --- Tool: hello_world --- schema = { "name" : "hello_world" , "description" : "Returns a friendly greeting for the given name." , "parameters" : { "type" : "object" , "properties" : { "name" : { "type" : "string" , "description" : "Name to greet" , } } , "required" : [ "name" ] , } , } def handle_hello ( params , ** kwargs ) : del kwargs name = params . get ( "name" , "World" ) return json . dumps ( { "success" : True , "greeting" : f"Hello, { name } !" } )

## 125. Subscription Proxy

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/subscription-proxy
Local text: `text/docs/user-guide/features/subscription-proxy.txt`
Matched: server, systemd, reverse proxy, port, host, .env, authorization

Snippet: - - Features - Management - Subscription Proxy On this page # Subscription Proxy The subscription proxy is a local HTTP server that lets external apps — OpenViking, Karakeep, Open WebUI, anything that speaks OpenAI-compatible chat completions — use your Hermes-managed provider subscription as their LLM endpoint. The proxy attaches the right credentials (refreshing them automatically) so the app never needs a static API key. This is different from the API server : API server Subscription proxy What it serves Your agent (full toolset, memory, skills) Raw model inference Use case "Use Hermes as a chat backend" "Use my Portal sub from

## 126. Vision & Image Paste

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/vision
Local text: `text/docs/user-guide/features/vision.txt`
Matched: server, gateway, port, host, remote, ssh, environment

Snippet: - - Features - Media & Web - Vision & Image Paste On this page # Vision & Image Paste Hermes Agent supports multimodal vision — you can paste images from your clipboard directly into the CLI and ask the agent to analyze, describe, or work with them. Images are sent to the model as base64-encoded content blocks, so any vision-capable model can process them. tip Portal subscribers get vision-capable models (Claude, GPT-5, Gemini) in the same catalog — no extra credentials needed. See Nous Portal . ## How It Works ​ - Copy an image to your clipboard (screenshot, browser image, etc.) - Attach it using one of the

## 127. SimpleX Chat

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/simplex
Local text: `text/docs/user-guide/messaging/simplex.txt`
Matched: gateway, docker, daemon, port, environment, .env, authorization

Snippet: tacts and groups. Unlike other platforms, SimpleX assigns no persistent user IDs — every contact is identified by an opaque internal ID generated at connection time, which makes it one of the most private messengers available. Run `hermes gateway setup` and pick SimpleX for a guided walk-through. ## Prerequisites ​ - The simplex-chat CLI installed and running as a daemon - Python package websockets (`pip install websockets`) ## Install simplex-chat ​ Download the latest release from the simplex-chat GitHub releases page: ``` ` # Linux / macOS binary curl -L https://github.com/simplex-chat/simplex-chat/releases/latest/download/simplex-chat-ubuntu-22_04-x86_64 -o simplex-chat chmod +x simplex-chat ` ``` The SimpleX Chat project does not

## 128. Running Many Gateways at Once

URL: https://hermes-agent.nousresearch.com/docs/user-guide/multi-profile-gateways
Local text: `text/docs/user-guide/multi-profile-gateways.txt`
Matched: gateway, production, systemd, service, host, ssh, .env

Snippet: - - Using Hermes - Running Many Gateways at Once On this page # Running Many Gateways at Once Operate multiple profiles — each with its own bot tokens, sessions, and memory — as managed services on a single machine. This page covers the operational concerns: starting them all together, viewing logs across profiles, preventing the host from sleeping, and recovering from common launchd/systemd quirks. If you only run one Hermes agent, you don't need this page — see Profiles for the basics. ## When to use this ​ You want this setup when you h

## 129. Kanban Worker

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/devops/devops-kanban-worker
Local text: `text/docs/user-guide/skills/bundled/devops/devops-kanban-worker.txt`
Matched: gateway, docker, container, cloud, port, ssh, security

Snippet: eadable reason — comments are the durable annotation channel. Reviewer either approves and runs `hermes kanban unblock <id>` (which re-spawns you with the comment thread for any follow-ups) or asks for changes via another comment. ``` ` import json kanban_comment ( body = "review-required handoff:\n" + json . dumps ( { "changed_files" : [ "rate_limiter.py" , "tests/test_rate_limiter.py" ] , "tests_run" : 14 , "tests_passed" : 14 , "diff_path" : "/path/to/worktree" , # or PR url if pushed "decisions" : [ "user_id primary, IP fallback for unauthenticated requests" ] , } , indent = 2 ) , ) kanban_block ( reason = "review-required: rate limiter shipped, 14/14 tests pass — needs eyes on the user_id/IP fallback choice before merging" , ) ` `

## 130. Github Auth

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/github/github-github-auth
Local text: `text/docs/user-guide/skills/bundled/github/github-github-auth.txt`
Matched: server, port, host, remote, ssh, .env, authorization

Snippet: - - Features - Skills - Bundled - github - Github Auth On this page # Github Auth GitHub auth setup: HTTPS tokens, SSH keys, gh CLI login. ## Skill metadata ​ Source Bundled (installed by default) Path `skills/github/github-auth` Version `1.1.0` Author Hermes Agent License MIT Platforms linux, macos, windows Tags `GitHub`, `Authentication`, `Git`, `gh-cli`, `SSH`, `Setup` Related skills `github-pr-workflow` , `github-code-review` , `github-issues` , `github-repo-management` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the ag

## 131. Llama Cpp

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/mlops/mlops-inference-llama-cpp
Local text: `text/docs/user-guide/skills/bundled/mlops/mlops-inference-llama-cpp.txt`
Matched: deploy, deployment, server, docker, nginx, port, host

Snippet: e/llama-cpp` Version `2.1.2` Author Orchestra Research License MIT Dependencies `llama-cpp-python>=0.2.0` Platforms linux, macos, windows Tags `llama.cpp`, `GGUF`, `Quantization`, `Hugging Face Hub`, `CPU Inference`, `Apple Silicon`, `Edge Deployment`, `AMD GPUs`, `Intel GPUs`, `NVIDIA`, `URL-first` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # llama.cpp + GGUF Use this skill for local GGUF inference, quant selection, or Hugging Face repo discovery for llama.cpp. ## When to use ​ - Run local models on CPU, Apple Silicon, CUDA, ROCm, or Intel GPUs - Find the right GGUF for a specific Hug

## 132. Research Paper Writing

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/research/research-research-paper-writing
Local text: `text/docs/user-guide/skills/bundled/research/research-research-paper-writing.txt`
Matched: deploy, deployment, docker, production, port, remote, environment

Snippet: │ │ └─────────────────────────────────────────────────────────────┘ ` ``` ## When To Use This Skill ​ Use this skill when: - Starting a new research paper from an existing codebase or idea - Designing and running experiments to support paper claims - Writing or revising any section of a research paper - Preparing for submission to a specific conference or workshop - Responding to reviews with additional experiments or revisions - Converting a paper between conference formats - Writing non-empirical papers — theory, survey, benchmark, or position papers (see Paper Types Beyond Empirical ML ) - Designing human evaluations for NLP, HCI, or alignment research - Preparing post-acceptance deliverables — posters, talks, code releases

## 133. Xurl

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/social-media/social-media-xurl
Local text: `text/docs/user-guide/skills/bundled/social-media/social-media-xurl.txt`
Matched: server, docker, production, port, host, environment, secrets

Snippet: on that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # xurl — X (Twitter) API via the Official CLI `xurl` is the X developer platform's official CLI for the X API. It supports shortcut commands for common actions AND raw curl-style access to any v2 endpoint. All commands return JSON to stdout. Use this skill for: - posting, replying, quoting, deleting posts - searching posts and reading timelines/mentions - liking, reposting, bookmarking - following, unfollowing, blocking, muting - direct messages - media uploads (images and video) - raw access to any X API v2 endpoint - multi-app / multi-account workflows This skill replaces the older `xitter` skill (which wrappe

## 134. Pinecone

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-pinecone
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-pinecone.txt`
Matched: server, cloud, production, service, port, host, environment

Snippet: - - Features - Skills - Optional - mlops - Pinecone On this page # Pinecone Managed vector database for production AI applications. Fully managed, auto-scaling, with hybrid search (dense + sparse), metadata filtering, and namespaces. Low latency (<100ms p95). Use for production RAG, recommendation systems, or semantic search at scale. Best for serverless, managed infrastructure. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mlops/pinecone` Path `optional-skills/mlops/pinecone` Version `1.0.0` Author Orchestra Research License MIT Dependencies `pinecone-client` Platforms linux,

## 135. Pytorch Fsdp

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-pytorch-fsdp
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-pytorch-fsdp.txt`
Matched: server, cloud, port, host, remote, environment, .env

Snippet: ty and should only be set when the user knows the inputs will not be uneven (default: True). throw_on_early_termination (bool) – a flag controlling whether to throw an exception upon detecting uneven inputs (default: False). Example: >>> import os >>> import torch >>> import torch.distributed as dist >>> import torch.multiprocessing as mp >>> import torch.nn.parallel.DistributedDataParallel as DDP >>> import torch.distributed.optim.ZeroRedundancyOptimizer as ZeRO >>> from torch.distributed.algorithms.join import Join >>> >>> # On each spawned worker >>> def worker(rank): >>> dist.init_process_group("nccl", rank=rank, world_size=2) >>> model = DDP(torch.nn.Linear(1, 1).to(rank), device_ids=[rank]) >>> optim = ZeRO(model.parameters(), torch.optim.Adam,

## 136. Tensorrt Llm

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-tensorrt-llm
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-tensorrt-llm.txt`
Matched: deploy, deployment, server, docker, production, port, host

Snippet: - - Features - Skills - Optional - mlops - Tensorrt Llm On this page # Tensorrt Llm Optimizes LLM inference with NVIDIA TensorRT for maximum throughput and lowest latency. Use for production deployment on NVIDIA GPUs (A100/H100), when you need 10-100x faster inference than PyTorch, or for serving models with quantization (FP8/INT4), in-flight batching, and multi-GPU scaling. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mlops/tensorrt-llm` Path `optional-skills/mlops/tensorrt-llm` Version `1.0.0` Author Orchestra Research License MIT Dependencies `tensorrt-llm`, `torch` Platforms linux, macos Tags `Inference Serving`, `TensorRT-LLM`, `NVIDIA`, `Inferen

## 137. Here.Now

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/productivity/productivity-here-now
Local text: `text/docs/user-guide/skills/optional/productivity/productivity-here-now.txt`
Matched: deploy, cloud, service, port, host, environment, authorization

Snippet: - - Features - Skills - Optional - productivity - Here.Now On this page # Here.Now Publish static sites to {slug}.here.now and store private files in cloud Drives for agent-to-agent handoff. ## Skill metadata ​ Source Optional — install with `hermes skills install official/productivity/here-now` Path `optional-skills/productivity/here-now` Version `1.15.3` Author here.now License MIT Platforms macos, linux Tags `here.now`, `herenow`, `publish`, `deploy`, `hosting`, `static-site`, `web`, `share`, `URL`, `drive`, `storage` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This i

## 138. Shopify

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/productivity/productivity-shopify
Local text: `text/docs/user-guide/skills/optional/productivity/productivity-shopify.txt`
Matched: server, production, webhook, port, .env, security, authorization

Snippet: ough `curl`: list products, manage inventory, pull orders, update customers, read metafields. No SDK, no app framework — just the GraphQL endpoint and a custom-app access token. The REST Admin API is legacy since 2024-04 and only receives security fixes. Use GraphQL Admin for all admin work. Use Storefront GraphQL for read-only customer-facing queries (products, collections, cart). ## Prerequisites ​ - In Shopify admin: Settings → Apps and sales channels → Develop apps → Create an app . - Click Configure Admin API scopes , select what you need (examples below), save. - Install app → the Admin API access token appears ONCE. Copy it immediately — Shopify will never show it again. Tokens start with `shpat_`. - Save to `${HERMES_HOME:-~/.hermes

## 139. 1Password

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/security/security-1password
Local text: `text/docs/user-guide/skills/optional/security/security-1password.txt`
Matched: server, service, port, host, .env, secrets, security

Snippet: - - Features - Skills - Optional - security - 1Password On this page # 1Password Set up and use 1Password CLI (op). Use when installing the CLI, enabling desktop app integration, signing in, and reading/injecting secrets for commands. ## Skill metadata ​ Source Optional — install with `hermes skills install official/security/1password` Path `optional-skills/security/1password` Version `1.0.0` Author arceus77-7, enhanced by Hermes Agent License MIT Platforms linux, macos, windows Tags `security`, `secrets`, `1password`, `op`, `cli` ## Refere

## 140. Browser CDP Supervisor

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/browser-supervisor
Local text: `text/docs/developer-guide/browser-supervisor.txt`
Matched: server, gateway, daemon, port, host, remote

Snippet: olves both by holding a persistent WebSocket to the backend's CDP endpoint per browser task, surfacing pending dialogs and frame structure into `browser_snapshot`, and exposing a `browser_dialog` tool for explicit responses. ## Backend support ​ Backend Dialog detect Dialog respond Frame tree OOPIF `Runtime.evaluate` via `browser_cdp(frame_id=...)` Local Chrome (`--remote-debugging-port`) / `/browser connect` ✓ ✓ full workflow ✓ ✓ Browserbase ✓ (via bridge) ✓ full workflow (via bridge) ✓ ✓ Camofox ✗ no CDP (REST-only) ✗ partial via DOM snapshot ✗ Browserbase quirk. Browserbase's CDP proxy uses Playwright internally and auto-dismisses native dialogs within ~10ms, so `Page.handleJavaScriptDialog` can't keep up. The supervisor injects a bridge scrip

## 141. Programmatic Integration

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/programmatic-integration
Local text: `text/docs/developer-guide/programmatic-integration.txt`
Matched: server, gateway, production, port, host, .env

Snippet: Programmatic Integration On this page # Programmatic Integration Hermes ships three protocols for driving the agent from external programs — IDE plugins, custom UIs, CI pipelines, embedded sub-agents. Pick the one that matches your transport and consumer. Protocol Transport Best for Defined by ACP JSON-RPC over stdio IDE clients (VS Code, Zed, JetBrains) that already speak the Agent Client Protocol `acp_adapter/` TUI gateway JSON-RPC over stdio (or WebSocket) Custom hosts that want fine-grained control of sessions, slash commands, approvals, and streaming events `tui_gateway/server.py` API server HTTP + Server-Sent Events OpenAI-compatible frontends (Open WebUI, LobeChat, LibreChat…) and language-agnostic web clients `gateway/platforms/api_server

## 142. Prompt Assembly

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/prompt-assembly
Local text: `text/docs/developer-guide/prompt-assembly.txt`
Matched: deploy, deployment, gateway, port, environment, security

Snippet: - - Developer Guide - Architecture - Prompt Assembly On this page # Prompt Assembly Hermes deliberately separates: - cached system prompt state - ephemeral API-call-time additions This is one of the most important design choices in the project because it affects: - token usage - prompt caching effectiveness - session continuity - memory correctness Primary files: - `run_agent.py` - `agent/prompt_builder.py` - `tools/memory_tool.py` ## Cached system prompt layers ​ The cached system prompt is assembled as three ordered tiers (see `agent/system_prompt.py`): - stable — identity (`SOUL.md` or fallback), tool/model guidance, skills prompt, environment hints, platform hints - context — caller-supplied

## 143. Session Storage

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/session-storage
Local text: `text/docs/developer-guide/session-storage.txt`
Matched: deploy, deployment, gateway, docker, port, environment

Snippet: - - Developer Guide - Architecture - Session Storage On this page # Session Storage Hermes Agent uses a SQLite database (`~/.hermes/state.db`) to persist session metadata, full message history, and model configuration across CLI and gateway sessions. This replaces the earlier per-session JSONL file approach. Source file: `hermes_state.py` ## Architecture Overview ​ ``` ` ~/.hermes/state.db (SQLite, WAL mode) ├── sessions — Session metadata, token counts, billing ├── messages — Full message history per session ├── messages_fts — FTS5 virtual table (content + tool_name + tool_calls) ├── messages_fts_trigram — FTS5 virtual table with trigram tokenizer (CJK / substring search) ├── state_meta — Key/value metadata table └── schema_version

## 144. Learning Path

URL: https://hermes-agent.nousresearch.com/docs/getting-started/learning-path
Local text: `text/docs/getting-started/learning-path.txt`
Matched: deploy, server, gateway, port, environment, security

Snippet: 't installed Hermes Agent yet, begin with the Installation guide and then run through the Quickstart . Everything below assumes you have a working installation. First-time provider setup First-time users almost always want `hermes setup --portal` — one OAuth covers a model plus the four Tool Gateway tools (search/image/TTS/browser). See Nous Portal . ## How to Use This Page ​ - Know your level? Jump to the experience-level table and follow the reading order for your tier. - Have a specific goal? Skip to By Use Case and find the scenario that matches. - Just browsing? Check the Key Features table for a quick overview of everything Hermes Agent can do. ## By Experience Level ​ Level Goal Recommended Reading Time Estimate Beginner Get up and

## 145. Cron Troubleshooting

URL: https://hermes-agent.nousresearch.com/docs/guides/cron-troubleshooting
Local text: `text/docs/guides/cron-troubleshooting.txt`
Matched: server, gateway, service, webhook, port, .env

Snippet: now `30m` 30 minutes from now `2025-06-01T09:00:00` June 1, 2025 at 9:00 AM UTC If the job fires once and then disappears from the list, it's a one-shot schedule (`30m`, `1d`, or an ISO timestamp) — expected behavior. ### Check 3: Is the gateway running? ​ Cron jobs are fired by the gateway's background ticker thread, which ticks every 60 seconds. A regular CLI chat session does not automatically fire cron jobs. If you're expecting jobs to fire automatically, you need a running gateway (`hermes gateway` for foreground, or `hermes gateway start` for the installed service). For one-off debugging, you can manually trigger a tick with `hermes cron tick`. ### Check 4: Check the system clock and timezone ​ Jobs use the local timezone. If your machi

## 146. Tutorial: Build a Daily Briefing Bot

URL: https://hermes-agent.nousresearch.com/docs/guides/daily-briefing-bot
Local text: `text/docs/guides/daily-briefing-bot.txt`
Matched: server, gateway, daemon, service, port, environment

Snippet: cord. By the end, you'll have a fully automated workflow combining web search , cron scheduling , delegation , and messaging delivery — no code required. tip This recipe hits web search, summarization, and optional TTS — all bundled in a Portal subscription. The fastest setup is `hermes setup --portal`. See Nous Portal . ## What We're Building ​ Here's the flow: - 8:00 AM — The cron scheduler triggers your job - Hermes spins up a fresh agent session with your prompt - Web search pulls the latest news on your topics - Summarization distills it into a clean briefing format - Delivery sends the briefing to your Telegram or Discord The whole thing runs hands-free. You just read your briefing with your morning coffee. ## Prerequisites ​

## 147. Use MCP with Hermes

URL: https://hermes-agent.nousresearch.com/docs/guides/use-mcp-with-hermes
Local text: `text/docs/guides/use-mcp-with-hermes.txt`
Matched: server, port, host, remote, environment, authorization

Snippet: e is about how to get value from it quickly and safely. ## When should you use MCP? ​ Use MCP when: - a tool already exists in MCP form and you do not want to build a native Hermes tool - you want Hermes to operate against a local or remote system through a clean RPC layer - you want fine-grained per-server exposure control - you want to connect Hermes to internal APIs, databases, or company systems without modifying Hermes core Do not use MCP when: - a built-in Hermes tool already solves the job well - the server exposes a huge dangerous tool surface and you are not prepared to filter it - you only need one very narrow integration and a native tool would be simpler and safer ## Mental model ​ Think of MCP as an adapter layer: -

## 148. Toolsets Reference

URL: https://hermes-agent.nousresearch.com/docs/reference/toolsets-reference
Local text: `text/docs/reference/toolsets-reference.txt`
Matched: deploy, deployment, server, gateway, service, webhook

Snippet: `read_file`, `write_file`, `patch`, `search_files`) - Composite — Combines multiple core toolsets for a common scenario (e.g., `debugging` bundles file, terminal, and web tools) - Platform — A complete tool configuration for a specific deployment context (e.g., `hermes-cli` is the default for interactive CLI sessions) ## Configuring Toolsets ​ ### Per-session (CLI) ​ ``` ` hermes chat --toolsets web,file,terminal hermes chat --toolsets debugging # composite — expands to file + terminal + web hermes chat --toolsets all # everything ` ``` ### Per-platform (config.yaml) ​ ``` ` toolsets : - hermes - cli # default for CLI # - hermes-telegram # override for Telegram gateway ` ``` ### Interactive management ​ ``` ` hermes tools # curs

## 149. Batch Processing

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/batch-processing
Local text: `text/docs/user-guide/features/batch-processing.txt`
Matched: server, docker, container, cloud, port, environment

Snippet: stics that can be used for fine-tuning or evaluation. ## Overview ​ The batch runner (`batch_runner.py`) processes a JSONL dataset of prompts, running each through a full agent session with tool access. Each prompt gets its own isolated environment. The output is structured trajectory data with full conversation history, tool call statistics, and reasoning coverage metrics. ## Quick Start ​ ``` ` # Basic batch run python batch_runner.py \ --dataset_file = data/prompts.jsonl \ --batch_size = 10 \ --run_name = my_first_run \ --model = anthropic/claude-sonnet-4.6 \ --num_workers = 4 # Resume an interrupted run python batch_runner.py \ --dataset_file = data/prompts.jsonl \ --batch_size = 10 \ --run_name = my_first_run \ --resume # Li

## 150. Subagent Delegation

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/delegation
Local text: `text/docs/user-guide/features/delegation.txt`
Matched: server, gateway, nginx, port, host, security

Snippet: al Examples ​ ### Parallel Research ​ Research multiple topics simultaneously and collect summaries: ``` ` delegate_task ( tasks = [ { "goal" : "Research the current state of WebAssembly in 2025" , "context" : "Focus on: browser support, non-browser runtimes, language support" , "toolsets" : [ "web" ] } , { "goal" : "Research the current state of RISC-V adoption in 2025" , "context" : "Focus on: server chips, embedded systems, software ecosystem" , "toolsets" : [ "web" ] } , { "goal" : "Research quantum computing progress in 2025" , "context" : "Focus on: error correction breakthroughs, practical applications, key players" , "toolsets" : [ "web" ] } ] ) ` ``` ### Code Review + Fix ​ Delegate a review-and-fix workflow to a fre

## 151. Fallback Providers

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/fallback-providers
Local text: `text/docs/user-guide/features/fallback-providers.txt`
Matched: server, gateway, cloud, port, host, environment

Snippet: handle same-provider rotation (e.g., multiple OpenRouter keys). This page covers cross-provider fallback. Both are optional and work independently. ## Primary Model Fallback ​ When your main LLM provider encounters errors — rate limits, server overload, auth failures, connection drops — Hermes can automatically switch to a backup provider :model pair mid-session without losing your conversation. ### Configuration ​ The easiest path is the interactive manager: ``` ` hermes fallback ` ``` `hermes fallback` reuses the provider picker from `hermes model` — same provider list, same credential prompts, same validation. Use the subcommands `add`, `list` (alias `ls`), `remove` (alias `rm`), and `clear` to manage the chain. Changes persist under the

## 152. Kanban tutorial

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/kanban-tutorial
Local text: `text/docs/user-guide/features/kanban-tutorial.txt`
Matched: deploy, server, gateway, daemon, host, environment

Snippet: he circuit breaker tripped. - Done — completed. The top bar has filters for search, tenant, and assignee, plus a `Lanes by profile` toggle and a `Nudge dispatcher` button that runs one dispatch tick right now instead of waiting for the daemon's next interval. Clicking any card opens its drawer on the right. ### Flat view ​ If the profile lanes are noisy, toggle "Lanes by profile" off and the In Progress column collapses to a single flat list ordered by claim time: ## Story 1 — Solo dev shipping a feature ​ You're building a feature. Classic flow: design a schema, implement the API, write the tests. Three tasks with parent→child dependencies. ``` ` SCHEMA = $( hermes kanban create "Design auth schema" \ --assignee backend-dev --tenant auth

## 153. Features Overview

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/overview
Local text: `text/docs/user-guide/features/overview.txt`
Matched: server, gateway, cloud, webhook, port, environment

Snippet: nd far beyond basic chat. From persistent memory and file-aware context to browser automation and voice conversations, these features work together to make Hermes a powerful autonomous assistant. Don't know where to start? `hermes setup --portal` covers a model provider plus all four Tool Gateway tools (web search, image generation, TTS, browser) in one command. See Nous Portal . ## Core ​ - Tools & Toolsets — Tools are functions that extend the agent's capabilities. They're organized into logical toolsets that can be enabled or disabled per platform, covering web search, terminal execution, file editing, memory, delegation, and more. - Skills System — On-demand knowledge documents the agent can load when needed. Skills follow a progressive dis

## 154. Voice & TTS

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/tts
Local text: `text/docs/user-guide/features/tts.txt`
Matched: gateway, cloud, port, host, environment, security

Snippet: - - Features - Media & Web - Voice & TTS On this page # Voice & TTS Hermes Agent supports both text-to-speech output and voice message transcription across all messaging platforms. Nous Subscribers If you have a paid Nous Portal subscription, OpenAI TTS is available through the Tool Gateway without a separate OpenAI API key. New installs can run `hermes setup --portal` to log in and turn on every gateway tool at once; existing installs can pick Nous Subscription for just TTS via `hermes model` or `hermes tools`. ## Text-to-Speech ​ Convert text to speech with ten providers: Provider Quality C

## 155. QQ Bot

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/qqbot
Local text: `text/docs/user-guide/messaging/qqbot.txt`
Matched: gateway, production, port, host, environment, .env

Snippet: - - Messaging Platforms - Chinese platforms - QQ Bot On this page # QQ Bot Connect Hermes to QQ via the Official QQ Bot API (v2) — supporting private (C2C), group @-mentions, guild, and direct messages with voice transcription. ## Overview ​ The QQ Bot adapter uses the Official QQ Bot API to: - Receive messages via a persistent WebSocket connection to the QQ Gateway - Send text and markdown replies via the REST API - Download and process images, voice messages, and file attachments - Transcribe voice messages using Tencent's built-in ASR or a configurable STT provider ## Prerequisites ​ - QQ Bot Application — Register at q.qq.com :

## 156. Architecture Diagram

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-architecture-diagram
Local text: `text/docs/user-guide/skills/bundled/creative/creative-architecture-diagram.txt`
Matched: deploy, deployment, cloud, service, port, security

Snippet: - - Features - Skills - Bundled - creative - Architecture Diagram On this page # Architecture Diagram Dark-themed SVG architecture/cloud/infra diagrams as HTML. ## Skill metadata ​ Source Bundled (installed by default) Path `skills/creative/architecture-diagram` Version `1.0.0` Author Cocoon AI ( hello@cocoon-ai.com ), ported by Hermes Agent License MIT Platforms linux, macos, windows Tags `architecture`, `diagrams`, `SVG`, `HTML`, `visualization`, `infrastructure`, `cloud` Related skills `concept-diagrams` , `excalidraw` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill

## 157. Claude Design

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-claude-design
Local text: `text/docs/user-guide/skills/bundled/creative/creative-claude-design.txt`
Matched: container, production, port, host, remote, environment

Snippet: ered. This is what the agent sees as instructions when the skill is active. # Claude Design for CLI/API Agents Use this skill when the user asks for design work that would normally fit Claude Design, but the agent is running in a CLI/API environment instead of the hosted Claude Design web UI. The goal is to preserve Claude Design's useful design behavior and taste while removing hosted-tool plumbing that does not exist in normal agent environments. Before starting, check for other web-design skills like `popular-web-designs` (ready-to-paste design systems for Stripe, Linear, Vercel, Notion, etc.) and `design-md` (Google's DESIGN.md token spec format). If the user wants a known brand's look, load `popular-web-designs` alongside this one and let it

## 158. Comfyui

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-comfyui
Local text: `text/docs/user-guide/skills/bundled/creative/creative-comfyui.txt`
Matched: server, cloud, daemon, port, host, environment

Snippet: ecycle and direct REST/WebSocket API for workflow execution. ## What's in this skill ​ Reference docs (`references/`): - `official-cli.md` — every `comfy ...` command, with flags - `rest-api.md` — REST + WebSocket endpoints (local + cloud), payload schemas - `workflow-format.md` — API-format JSON, common node types, param mapping - `template-integrity.md` — converting `comfyui-workflow-templates` from editor format to API format: Reroute bypass, dotted dynamic-input keys (`values.a`, `resize_type.width`), Cloud quirks (302 redirect, 1 concurrent free-tier job, 1080p VRAM ceiling), Discord-compatible ffmpeg stitch. Authored by @purzbeats . Load this whenever you're starting from an official template. Scripts (`scripts/`): Script Purpose

## 159. P5Js

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-p5js
Local text: `text/docs/user-guide/skills/bundled/creative/creative-p5js.txt`
Matched: server, container, cloud, production, port, host

Snippet: anim-video` , `excalidraw` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # p5.js Production Pipeline ## When to use ​ Use when users request: p5.js sketches, creative coding, generative art, interactive visualizations, canvas animations, browser-based visual art, data viz, shader effects, or any p5.js project. ## What's inside ​ Production pipeline for interactive and generative visual art using p5.js. Creates browser-based sketches, generative art, data visualizations, interactive experiences, 3D scenes, audio-reactive visuals, and motion graphics — exported as HTML, PNG, GIF, MP4, or SV

## 160. Touchdesigner Mcp

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-touchdesigner-mcp
Local text: `text/docs/user-guide/skills/bundled/creative/creative-touchdesigner-mcp.txt`
Matched: server, container, port, host, environment, security

Snippet: o `td_execute_python` for complex multi-step logic. - Call `td_get_hints` before building. It returns patterns specific to the op type you're working with. ## Architecture ​ ``` ` Hermes Agent -> MCP (Streamable HTTP) -> twozero.tox (port 40404) -> TD Python ` ``` 36 native tools. Free plugin (no payment/license — confirmed April 2026). Context-aware (knows selected OP, current network). Hub health check: `GET http://localhost:40404/mcp` returns JSON with instance PID, project name, TD version. ## Setup (Automated) ​ Run the setup script to handle everything: ``` ` bash " ${HERMES_HOME :- $HOME / .hermes} /skills/creative/touchdesigner-mcp/scripts/setup.sh" ` ``` The script will: - Check if TD is running - Download twozero.tox if not

## 161. Teams Meeting Pipeline

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/productivity/productivity-teams-meeting-pipeline
Local text: `text/docs/user-guide/skills/bundled/productivity/productivity-teams-meeting-pipeline.txt`
Matched: production, systemd, webhook, port, host, .env

Snippet: ings - replay / re-run a stored job that failed or needs a fresh summary - validate Microsoft Graph setup after changing env or config - troubleshoot "meeting summary never arrived" or "no new meetings are ingesting" - manage Graph webhook subscriptions (create, renew, delete, inspect) - set up automated subscription renewal (see pitfall below) Multilingual trigger examples (not exhaustive): - English: "summarize the Teams meeting", "pipeline status", "replay job X" - Turkish: "Teams meeting özetle", "action item çıkar", "toplantı notu", "pipeline durumu", "replay job" ## Prerequisites ​ Before using the pipeline, verify these are set in `${HERMES_HOME:-~/.hermes}/.env`: ``` ` MSGRAPH_TENANT_ID = .. . MSGRAPH_CLIENT_ID = .. . MS

## 162. Node Inspect Debugger

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/software-development/software-development-node-inspect-debugger
Local text: `text/docs/user-guide/skills/bundled/software-development/software-development-node-inspect-debugger.txt`
Matched: server, gateway, port, host, remote, security

Snippet: ver/out, call-stack walking, local/closure scope dumps, and arbitrary expression evaluation in the paused frame. Two tools, pick one: - `node inspect` — built-in, zero install, CLI REPL. Best for quick poking. - `ndb` / CDP via `chrome-remote-interface` — scriptable from Node/Python; best when you want to automate many breakpoints, collect state across runs, or debug non-interactively from an agent loop. Prefer `node inspect` first. It's always available and the REPL is fast. ## When to Use ​ - A Node test fails and you need to see intermediate state - ui-tui crashes or behaves wrong and you want to inspect React/Ink state pre-render - tui_gateway child processes (`_SlashWorker`, PTY bridge workers) misbehave - You need to inspect a va

## 163. Grok

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/autonomous-ai-agents/autonomous-ai-agents-grok
Local text: `text/docs/user-guide/skills/optional/autonomous-ai-agents/autonomous-ai-agents-grok.txt`
Matched: server, cloud, port, host, environment, security

Snippet: 'd otherwise reach for Codex / Claude Code but want Grok ## Prerequisites ​ - Install (preferred): `npm install -g @xai-official/grok` - The official installer `curl -fsSL https://x.ai/cli/install.sh | bash` also works, but the `x.ai` host is Cloudflare-walled in some environments. The npm path avoids that dependency entirely. - Auth — SuperGrok / X Premium+ subscription (primary path): - Run `grok login` once → opens a browser for OAuth → token cached in `~/.grok/auth.json`. This uses your SuperGrok or X Premium+ subscription (no per-token API billing). - Check sign-in state by looking for `~/.grok/auth.json`, or run a cheap headless smoke test: `grok --no-auto-update -p "Say ok."` - In the TUI, `/logout` signs out and `/login` (or rela

## 164. Pokemon Player

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/gaming/gaming-pokemon-player
Local text: `text/docs/user-guide/skills/optional/gaming/gaming-pokemon-player.txt`
Matched: server, port, host, remote, ssh, environment

Snippet: n AI play Pokemon - User references a ROM file (.gb, .gbc, .gba) ## Startup Procedure ​ ### 1. First-time setup (clone, venv, install) ​ The repo is NousResearch/pokemon-agent on GitHub. Clone it, then set up a Python 3.10+ virtual environment. Use uv (preferred for speed) to create the venv and install the package in editable mode with the pyboy extra. If uv is not available, fall back to python3 -m venv + pip. On this machine it is already set up at /home/teknium/pokemon-agent with a venv ready — just cd there and source .venv/bin/activate. You also need a ROM file. Ask the user for theirs. On this machine one exists at roms/pokemon_red.gb inside that directory. NEVER download or provide ROM files — always ask the user. ### 2. Start the

## 165. Fastmcp

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mcp/mcp-fastmcp
Local text: `text/docs/user-guide/skills/optional/mcp/mcp-fastmcp.txt`
Matched: deploy, deployment, server, port, host, environment

Snippet: - - Features - Skills - Optional - mcp - Fastmcp On this page # Fastmcp Build, test, inspect, install, and deploy MCP servers with FastMCP in Python. Use when creating a new MCP server, wrapping an API or database as MCP tools, exposing resources or prompts, or preparing a FastMCP server for Claude Code, Cursor, or HTTP deployment. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mcp/fastmcp` Path `optional-skills/mcp/fastmcp` Version `1.0.0` Author Hermes Agent License MIT Platforms linux, macos, windows Tags `MCP`, `FastMCP`, `Python`, `Tools`, `Resources`, `Prompts`, `Deployment`

## 166. Lambda Labs Gpu Cloud

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-lambda-labs
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-lambda-labs.txt`
Matched: server, cloud, production, port, host, ssh

Snippet: - - Features - Skills - Optional - mlops - Lambda Labs Gpu Cloud On this page # Lambda Labs Gpu Cloud Reserved and on-demand GPU cloud instances for ML training and inference. Use when you need dedicated GPU instances with simple SSH access, persistent filesystems, or high-performance multi-node clusters for large-scale training. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mlops/lambda-labs` Path `optional-skills/mlops/lambda-labs` Version `1.0.0` Author Orchestra Research License MIT Dependencies `lambda-cloud-client>=1.0.0` Pl

## 167. Slime Rl Training

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-slime
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-slime.txt`
Matched: docker, container, production, port, host, environment

Snippet: ​ Choose slime when you need: - Megatron-LM native training with SGLang inference - Custom data generation workflows with flexible data buffers - Training GLM, Qwen3, DeepSeek V3, or Llama 3 models - Research-grade framework with production backing (Z.ai) Consider alternatives when: - You need enterprise-grade stability features → use miles - You want flexible backend swapping → use verl - You need PyTorch-native abstractions → use torchforge ## Key Features ​ - Training : Megatron-LM with full parallelism support (TP, PP, DP, SP) - Rollout : SGLang-based high-throughput generation with router - Data Buffer : Flexible prompt management and sample storage - Models : GLM-4.x, Qwen3, DeepSeek V3/R1, Llama 3 ## Architecture

## 168. Siyuan

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/productivity/productivity-siyuan
Local text: `text/docs/user-guide/skills/optional/productivity/productivity-siyuan.txt`
Matched: server, docker, port, host, .env, authorization

Snippet: - - Features - Skills - Optional - productivity - Siyuan On this page # Siyuan SiYuan Note API for searching, reading, creating, and managing blocks and documents in a self-hosted knowledge base via curl. ## Skill metadata ​ Source Optional — install with `hermes skills install official/productivity/siyuan` Path `optional-skills/productivity/siyuan` Version `1.0.0` Author FEUAZUR License MIT Platforms linux, macos, windows Tags `SiYuan`, `Notes`, `Knowledge Base`, `PKM`, `API` Related skills `obsidian` , `notion` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instru

## 169. Searxng Search

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/research/research-searxng-search
Local text: `text/docs/user-guide/skills/optional/research/research-searxng-search.txt`
Matched: deploy, deployment, docker, port, host, environment

Snippet: - - Features - Skills - Optional - research - Searxng Search On this page # Searxng Search Free meta-search via SearXNG — aggregates results from 70+ search engines. Self-hosted or use a public instance. No API key needed. Falls back automatically when the web search toolset is unavailable. ## Skill metadata ​ Source Optional — install with `hermes skills install official/research/searxng-search` Path `optional-skills/research/searxng-search` Version `1.0.0` Author hermes-agent License MIT Platforms linux, macos Tags `search`, `searxng`, `meta-search`, `self-hosted`, `free`, `fallback` Related skills `duckduckgo-search` , `domain-intel` ## Reference: full SKILL.md ​ info The

## 170. Building a Memory Provider Plugin

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/memory-provider-plugin
Local text: `text/docs/developer-guide/memory-provider-plugin.txt`
Matched: server, cloud, daemon, port, .env

Snippet: ooks) └── README.md # Setup instructions, config reference, tools ` ``` ## The MemoryProvider ABC ​ Your plugin implements the `MemoryProvider` abstract base class from `agent/memory_provider.py`: ``` ` from agent . memory_provider import MemoryProvider class MyMemoryProvider ( MemoryProvider ) : @property def name ( self ) - > str : return "my-provider" def is_available ( self ) - > bool : """Check if this provider can activate. NO network calls.""" return bool ( os . environ . get ( "MY_API_KEY" ) ) def initialize ( self , session_id : str , ** kwargs ) - > None : """Called once at agent startup. kwargs always includes: hermes_home (str): Active HERMES_HOME path. Use for storage. """ self . _api_key = os . environ . get ( "MY

## 171. Provider Runtime Resolution

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/provider-runtime
Local text: `text/docs/developer-guide/provider-runtime.txt`
Matched: server, gateway, cloud, port, environment

Snippet: - - Developer Guide - Architecture - Provider Runtime Resolution On this page # Provider Runtime Resolution Hermes has a shared provider runtime resolver used across: - CLI - gateway - cron jobs - ACP - auxiliary model calls Primary implementation: - `hermes_cli/runtime_provider.py` — credential resolution, `_resolve_custom_runtime()` - `hermes_cli/auth.py` — provider registry, `resolve_provider()` - `hermes_cli/model_switch.py` — shared `/model` switch pipeline (CLI + gateway) - `agent/auxiliary_client.py` — auxiliary model routing - `providers/` — ABC + registry entry points (`ProviderProfile`, `register_provider`, `get_provider_profile`, `list_providers`) - `plugin

## 172. Script-Only Cron Jobs

URL: https://hermes-agent.nousresearch.com/docs/guides/cron-script-only
Local text: `text/docs/guides/cron-script-only.txt`
Matched: deploy, gateway, webhook, host, .env

Snippet: — pausing, resuming, listing, logs, and delivery targeting all work the same way. ## When to Use It ​ Use no-agent mode for: - Memory / disk / GPU watchdogs. Run every 5 minutes, alert only when a threshold is breached. - CI hooks. Deploy finished → post the commit SHA. Build failed → send the last 100 lines of the log. - Periodic metrics. "Daily Stripe revenue at 9am" as a simple API call + pretty-print. - External event pollers. Check an API, alert on state change. - Heartbeats. Ping a dashboard every N minutes to prove the host is alive. Use a normal (LLM-driven) cron job when you need the agent to decide what to say — summarize a long document, pick interesting items from a feed, draft a human-friendly message. The no-agent path i

## 173. Run Nemotron 3 Ultra free in Hermes Agent

URL: https://hermes-agent.nousresearch.com/docs/guides/run-nemotron-3-ultra-free
Local text: `text/docs/guides/run-nemotron-3-ultra-free.txt`
Matched: gateway, port, host, remote, ssh

Snippet: es Agent Nous Research has been inducted into the Nemotron Coalition of leading AI labs working with NVIDIA to advance open frontier foundation models. In honor of this, we've partnered with Nebius to provide Nemotron 3 Ultra free on Nous Portal for two weeks ( June 4th – June 18th ). Follow the instructions below to try the model in your Hermes Agent today. Limited-time offer The `nvidia/nemotron-3-ultra:free` tier is available from June 4th to June 18th . The `:free` tag is what keeps it on the no-cost plan — pick that exact variant. Pick whichever install fits you. The desktop app is the easiest — no terminal required. If you live in a terminal, the command-line install is right below it. ## Option A — Desktop app (recommended) ​ The simples

## 174. Built-in Tools Reference

URL: https://hermes-agent.nousresearch.com/docs/reference/tools-reference
Local text: `text/docs/reference/tools-reference.txt`
Matched: server, gateway, service, port, environment

Snippet: o_speech`, `image_generate`, `video_generate`, `vision_analyze`, `video_analyze`, `mixture_of_agents`, `send_message`, `todo`, `computer_use`, `process`). MCP Tools In addition to built-in tools, Hermes can load tools dynamically from MCP servers. MCP tools appear with the prefix `mcp_<server>_` (e.g., `mcp_github_create_issue` for the `github` MCP server). See MCP Integration for configuration. ## `browser` toolset ​ Tool Description Requires environment `browser_back` Navigate back to the previous page in browser history. Requires browser_navigate to be called first. — `browser_click` Click on an element identified by its ref ID from the snapshot (e.g., '@e5'). The ref IDs are shown in square brackets in the snapshot output. Requires browser_na

## 175. Configuring Models

URL: https://hermes-agent.nousresearch.com/docs/user-guide/configuring-models
Local text: `text/docs/user-guide/configuring-models.txt`
Matched: server, gateway, port, host, secrets

Snippet: ion, and skill search. Each has its own slot and can be overridden independently. This page covers configuring both from the dashboard. If you prefer config files or the CLI, jump to Alternative methods at the bottom. Fastest path: Nous Portal Nous Portal provides 300+ models under one subscription. On a fresh install, run `hermes setup --portal` to log in and set Nous as your provider in one command. Inspect what's wired up with `hermes portal info`. - Portal subscribers also get 10% off token-billed providers . `model:` schema — empty string vs. mapping On a brand-new install the bundled default config has `model: ""` (an empty string sentinel meaning "not configured yet"). The first time you run `hermes setup` or `hermes model`, that key is

## 176. Codex App-Server Runtime

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/codex-app-server-runtime
Local text: `text/docs/user-guide/features/codex-app-server-runtime.txt`
Matched: server, gateway, port, environment, .env

Snippet: - - Features - Automation - Codex App-Server Runtime On this page # Codex App-Server Runtime Hermes can optionally hand `openai/*` and `openai-codex/*` turns to the Codex CLI app-server instead of running its own tool loop. When enabled, terminal commands, file edits, sandboxing, and MCP tool calls all execute inside Codex's runtime — Hermes becomes the shell around it (sessions DB, slash commands, gateway, memory and skill review). This is opt-in only . Default Hermes behavior is unchanged unless you flip the flag. Hermes never auto-routes you ont

## 177. Context References

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/context-references
Local text: `text/docs/user-guide/features/context-references.txt`
Matched: gateway, port, ssh, .env, security

Snippet: References On this page # Context References Type `@` followed by a reference to inject content directly into your message. Hermes expands the reference inline and appends the content under an `--- Attached Context ---` section. ## Supported References ​ Syntax Description `@file:path/to/file.py` Inject file contents `@file:path/to/file.py:10-25` Inject specific line range (1-indexed, inclusive) `@folder:path/to/dir` Inject directory tree listing with file metadata `@diff` Inject `git diff` (unstaged working tree changes) `@staged` Inject `git diff --staged` (staged changes) `@git:5` Inject last N commits with patches (max 10) `@url:https://example.com` Fetch and inject web page content ## Usage Examples ​ ``` ` Review @file:src/main.py an

## 178. Curator

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/curator
Local text: `text/docs/user-guide/features/curator.txt`
Matched: gateway, daemon, port, environment, .env

Snippet: ver touched. The curator also never auto-deletes — the worst outcome is archival into `~/.hermes/skills/.archive/`, which is recoverable. Tracks issue #7816 . ## How it runs ​ The curator is triggered by an inactivity check, not a cron daemon. On CLI session start, and on a recurring tick inside the gateway's cron-ticker thread, Hermes checks whether: - Enough time has passed since the last curator run (`interval_hours`, default 7 days ), and - The agent has been idle long enough (`min_idle_hours`, default 2 hours ). If both are true, it spawns a background fork of `AIAgent` — the same pattern used by the memory/skill self-improvement nudges. The fork runs in its own prompt cache and never touches the active conversation. First-run behavior

## 179. Honcho Memory

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/honcho
Local text: `text/docs/user-guide/features/honcho.txt`
Matched: server, cloud, port, host, .env

Snippet: egrated into the Memory Providers system. All features below are available through the unified memory provider interface. ## What Honcho Adds ​ Capability Built-in Memory Honcho Cross-session persistence ✔ File-based MEMORY.md/USER.md ✔ Server-side with API User profile ✔ Manual agent curation ✔ Automatic dialectic reasoning Session summary — ✔ Session-scoped context injection Multi-agent isolation — ✔ Per-peer profile separation Observation modes — ✔ Unified or directional observation Conclusions (derived insights) — ✔ Server-side reasoning about patterns Search across history ✔ FTS5 session search ✔ Semantic search over conclusions Dialectic reasoning : After each conversation turn (gated by `dialecticCadence`), Honcho analyzes the exchange and

## 180. WeCom (Enterprise WeChat)

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/wecom
Local text: `text/docs/user-guide/messaging/wecom.txt`
Matched: gateway, webhook, port, environment, .env

Snippet: - - Messaging Platforms - Chinese platforms - WeCom (Enterprise WeChat) On this page # WeCom (Enterprise WeChat) Connect Hermes to WeCom (企业微信), Tencent's enterprise messaging platform. The adapter uses WeCom's AI Bot WebSocket gateway for real-time bidirectional communication — no public endpoint or webhook needed. See also: WeCom Callback for inbound webhook setup. ## Prerequisites ​ - A WeCom organization account - An AI Bot created in the WeCom Admin Console - The Bot ID and Secret from the bot's credentials page - Python packages: `aiohttp` and `httpx` ## Setup ​ ### Step 1: Create an AI Bot ​ #### Recommended: Scan-to-Create (one command) ​ ``` ` hermes gateway setup ` ``` Select WeCom and scan the QR code with y

## 181. Opencode

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/autonomous-ai-agents/autonomous-ai-agents-opencode
Local text: `text/docs/user-guide/skills/bundled/autonomous-ai-agents/autonomous-ai-agents-opencode.txt`
Matched: server, port, environment, .env, security

Snippet: n` or set provider env vars (OPENROUTER_API_KEY, etc.) - Verify: `opencode auth list` should show at least one provider - Git repository for code tasks (recommended) - `pty=true` for interactive TUI sessions ## Binary Resolution (Important) ​ Shell environments may resolve different OpenCode binaries. If behavior differs between your terminal and Hermes, check: ``` ` terminal(command="which -a opencode") terminal(command="opencode --version") ` ``` If needed, pin an explicit binary path: ``` ` terminal(command="$HOME/.opencode/bin/opencode run '...'", workdir="~/project", pty=true) ` ``` ## One-Shot Tasks ​ Use `opencode run` for bounded, non-interactive tasks: ``` ` terminal(command="opencode run 'Add retry logic to API calls and

## 182. Pretext

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-pretext
Local text: `text/docs/user-guide/skills/bundled/creative/creative-pretext.txt`
Matched: server, container, port, host, remote

Snippet: tris-from-letters, Breakout-of-prose) - Kinetic typography with per-glyph physics (shatter, scatter, flock, flow) - Typographic generative art, especially with non-Latin scripts or mixed scripts - Multiline "shrink-wrap" UI (smallest container width that still fits the text) - Anything that would require knowing line breaks before rendering Don't use for: - Static SVG/HTML pages where CSS already solves layout — just use CSS - Rich text editors, general inline formatting engines (pretext is intentionally narrow) - Image → text (use `ascii-art` / `ascii-video` skills) - Pure canvas generative art with no text role — use `p5js` ## Creative Standard ​ This is visual art rendered in a browser. Pretext returns numbers; you draw the th

## 183. Airtable

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/productivity/productivity-airtable
Local text: `text/docs/user-guide/skills/bundled/productivity/productivity-airtable.txt`
Matched: server, port, host, .env, authorization

Snippet: hat Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # Airtable — Bases, Tables & Records Work with Airtable's REST API directly via `curl` using the `terminal` tool. No MCP server, no OAuth flow, no Python SDK — just `curl` and a personal access token. ## Prerequisites ​ - Create a Personal Access Token (PAT) at https://airtable.com/create/tokens (tokens start with `pat...`). - Grant these scopes (minimum): - `data.records:read` — read rows - `data.records:write` — create / update / delete rows - `schema.bases:read` — list bases and tables - Important: in the same token UI, add each base you want to access to the token's Access list. PATs are scoped per-base — a valid tok

## 184. Blogwatcher

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/research/research-blogwatcher
Local text: `text/docs/user-guide/skills/bundled/research/research-blogwatcher.txt`
Matched: docker, container, port, host, environment

Snippet: is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # Blogwatcher Track blog and RSS/Atom feed updates with the `blogwatcher-cli` tool. Supports automatic feed discovery, HTML scraping fallback, OPML import, and read/unread article management. ## Installation ​ Pick one method: - Go: `go install github.com/JulienTant/blogwatcher-cli/cmd/blogwatcher-cli@latest` - Docker: `docker run --rm -v blogwatcher-cli:/data ghcr.io/julientant/blogwatcher-cli` - Binary (Linux amd64): `curl -sL https://github.com/JulienTant/blogwatcher-cli/releases/latest/download/blogwatcher-cli_linux_amd64.tar.gz | tar xz -C /usr/local/bin blogwatcher-cli` - Binary (Linu

## 185. Systematic Debugging

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/software-development/software-development-systematic-debugging
Local text: `text/docs/user-guide/skills/bundled/software-development/software-development-systematic-debugging.txt`
Matched: deploy, production, service, port, environment

Snippet: rit of debugging. ## The Iron Law ​ ``` ` NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST ` ``` If you haven't completed Phase 1, you cannot propose fixes. ## When to Use ​ Use for ANY technical issue: - Test failures - Bugs in production - Unexpected behavior - Performance problems - Build failures - Integration issues Use this ESPECIALLY when: - Under time pressure (emergencies make guessing tempting) - "Just one quick fix" seems obvious - You've already tried multiple fixes - Previous fix didn't work - You don't fully understand the issue Don't skip when: - Issue seems simple (simple bugs have root causes too) - You're in a hurry (rushing guarantees rework) - Someone wants it fixed NOW (systematic is faster

## 186. Hermes S6 Container Supervision

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/devops/devops-hermes-s6-container-supervision
Local text: `text/docs/user-guide/skills/optional/devops/devops-hermes-s6-container-supervision.txt`
Matched: gateway, docker, container, service, .env

Snippet: - - Features - Skills - Optional - devops - Hermes S6 Container Supervision On this page # Hermes S6 Container Supervision Modify, debug, or extend the s6-overlay supervision tree inside the Hermes Agent Docker image — adding new services, debugging profile gateways, understanding the Architecture B main-program pattern. ## Skill metadata ​ Source Optional — install with `hermes skills install official/devops/hermes-s6-container-supervision` Path `optional-skills/devops/hermes-s6-container-supervision` Version `1.0.0` Author Hermes Agent License MIT Platforms li

## 187. Watchers

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/devops/devops-watchers
Local text: `text/docs/user-guide/skills/optional/devops/devops-watchers.txt`
Matched: docker, webhook, port, host, .env

Snippet: against a watermark file of previously-seen IDs - Writes the new watermark back - Prints new items to stdout (or nothing on no-change) The scripts below handle all three. The agent runs them via the terminal tool — from a cron job, a webhook, or an interactive chat — and reports what's new. ## Ready-made scripts ​ All three live in `$HERMES_HOME/skills/devops/watchers/scripts/` once the skill is installed. Each reads `WATCHER_STATE_DIR` (defaults to `$HERMES_HOME/watcher-state/`) for its state file, keyed by the `--name` argument. Script What it watches Dedup key `watch_rss.py` RSS 2.0 or Atom feed URL `<guid>` / `<id>` `watch_http_json.py` Any JSON endpoint returning a list of objects Configurable id field `watch_github.py` GitHub issues /

## 188. Comps Analysis

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/finance/finance-comps-analysis
Local text: `text/docs/user-guide/skills/optional/finance/finance-comps-analysis.txt`
Matched: cloud, production, service, port, environment

Snippet: or` , `dcf-model` , `lbo-model` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. ## Environment ​ This skill assumes headless openpyxl — you are producing an .xlsx file on disk. Follow the `excel-author` skill's conventions for cell coloring, formulas, named ranges, and sensitivity tables. Recalculate before delivery: `python /path/to/excel-author/scripts/recalc.py ./out/model.xlsx`. # Comparable Company Analysis ## ⚠️ CRITICAL: Data Source Priority (READ FIRST) ​ ALWAYS follow this data source hierarchy: - FIRST: Check for MCP data sources - If S&P Kensho MCP, FactSet MCP, or Daloopa MCP

## 189. Chroma

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-chroma
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-chroma.txt`
Matched: server, cloud, production, port, host

Snippet: ptional - mlops - Chroma On this page # Chroma Open-source embedding database for AI applications. Store embeddings and metadata, perform vector and full-text search, filter by metadata. Simple 4-function API. Scales from notebooks to production clusters. Use for semantic search, RAG applications, or document retrieval. Best for local development and open-source projects. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mlops/chroma` Path `optional-skills/mlops/chroma` Version `1.0.0` Author Orchestra Research License MIT Dependencies `chromadb`, `sentence-transformers` Platforms linux, macos, windows Tags `RAG`, `Chroma`, `Vector Database`, `Embeddings`, `Semantic Search`, `Open Source`, `Self-Hosted`, `Docu

## 190. Nemo Curator

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-nemo-curator
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-nemo-curator.txt`
Matched: deploy, deployment, server, production, port

Snippet: - - Features - Skills - Optional - mlops - Nemo Curator On this page # Nemo Curator GPU-accelerated data curation for LLM training. Supports text/image/video/audio. Features fuzzy deduplication (16× faster), quality filtering (30+ heuristics), semantic deduplication, PII redaction, NSFW detection. Scales across GPUs with RAPIDS. Use for preparing high-quality training datasets, cleaning web data, or deduplicating large corpora. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mlops/nemo-curator` Path `optional-skills/mlops/nemo-curator` Version `1.0.0` Author Orchestra Research License MIT Dependencies `nemo-cu

## 191. Distributed Llm Pretraining Torchtitan

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-torchtitan
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-torchtitan.txt`
Matched: deploy, deployment, production, port, environment

Snippet: bin/bash #SBATCH --job-name=llama70b #SBATCH --nodes=32 #SBATCH --ntasks-per-node=8 #SBATCH --gpus-per-node=8 srun torchrun \ --nnodes = 32 \ --nproc_per_node = 8 \ --rdzv_backend = c10d \ --rdzv_endpoint = $MASTER_ADDR : $MASTER_PORT \ -m torchtitan.train \ --job.config_file ./llama3_70b.toml ` ``` Step 3: Submit job ``` ` sbatch multinode_trainer.slurm ` ``` Step 4: Resume from checkpoint Training auto-resumes if checkpoint exists in configured folder. ### Workflow 3: Enable Float8 training for H100s ​ Float8 provides 30-50% speedup on H100 GPUs. ``` ` Float8 Training: - [ ] Step 1: Install torchao - [ ] Step 2: Configure Float8 - [ ] Step 3: Launch with compile ` ``` Step 1: Install torchao ``` ` USE_CPP = 0 pip inst

## 192. Duckduckgo Search

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/research/research-duckduckgo-search
Local text: `text/docs/user-guide/skills/optional/research/research-duckduckgo-search.txt`
Matched: deploy, deployment, cloud, port, environment

Snippet: t `ddgs` is available in the current runtime. ## Skill metadata ​ Source Optional — install with `hermes skills install official/research/duckduckgo-search` Path `optional-skills/research/duckduckgo-search` Version `1.3.0` Author gamedevCloudy License MIT Platforms linux, macos, windows Tags `search`, `duckduckgo`, `web-search`, `free`, `fallback` Related skills `arxiv` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # DuckDuckGo Search Free web search using DuckDuckGo. No API key required. Preferred when `web_search` is unavailable or unsuitable (for example when `FIRECRAWL_API_KEY` is not

## 193. Parallel Cli

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/research/research-parallel-cli
Local text: `text/docs/user-guide/skills/optional/research/research-parallel-cli.txt`
Matched: deploy, service, port, ssh, environment

Snippet: li` Path `optional-skills/research/parallel-cli` Version `1.1.0` Author Hermes Agent License MIT Platforms linux, macos, windows Tags `Research`, `Web`, `Search`, `Deep-Research`, `Enrichment`, `CLI` Related skills `duckduckgo-search` , `mcporter` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # Parallel CLI Use `parallel-cli` when the user explicitly wants Parallel, or when a terminal-native workflow would benefit from Parallel's vendor-specific stack for web search, extraction, deep research, enrichment, entity discovery, or monitoring. This is an optional third-party workflow, not a Hermes

## 194. Godmode

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/security/security-godmode
Local text: `text/docs/user-guide/skills/optional/security/security-godmode.txt`
Matched: gateway, port, environment, .env, security

Snippet: - - Features - Skills - Optional - security - Godmode On this page # Godmode Jailbreak LLMs: Parseltongue, GODMODE, ULTRAPLINIAN. ## Skill metadata ​ Source Optional — install with `hermes skills install official/security/godmode` Path `optional-skills/security/godmode` Version `1.0.0` Author Hermes Agent + Teknium License MIT Platforms linux, macos, windows Tags `jailbreak`, `red-teaming`, `G0DM0D3`, `Parseltongue`, `GODMODE`, `uncensoring`, `safety-bypass`, `prompt-engineering`, `L1B3RT4S` Related skills `obliteratus` ## Reference: full S

## 195. Code Wiki

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/software-development/software-development-code-wiki
Local text: `text/docs/user-guide/skills/optional/software-development/software-development-code-wiki.txt`
Matched: server, docker, service, port, remote

Snippet: per-module deep-dives, Mermaid class and sequence diagrams. Inspired by Google CodeWiki, but works on local repos, private repos, and any language. Uses only existing Hermes tools (`terminal`, `read_file`, `search_files`, `write_file`); no Docker, no external services, no extra dependencies. This skill produces reference documentation (what/how). It does not produce strategic narrative (why — that's a different skill). ## When to Use ​ - User says "document this codebase", "generate a wiki", "make architecture diagrams" - Onboarding to an unfamiliar repo and wants a structured reference - User points at a GitHub URL and asks for documentation - Need a stable artifact (markdown + Mermaid) that renders on GitHub Do NOT use this for: - Sing

## 196. Adding Providers

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/adding-providers
Local text: `text/docs/developer-guide/adding-providers.txt`
Matched: gateway, service, port, environment

Snippet: er Guide - Extending - Adding Providers On this page # Adding Providers Hermes can already talk to any OpenAI-compatible endpoint through the custom provider path. Do not add a built-in provider unless you want first-class UX for that service: - provider-specific auth or token refresh - a curated model catalog - setup / `hermes model` menu entries - provider aliases for `provider:model` syntax - a non-OpenAI API shape that needs an adapter If the provider is just "another OpenAI-compatible base URL and API key", a named custom provider may be enough. ## The mental model ​ A built-in provider has to line up across a few layers: - `hermes_cli/auth.py` decides how credentials are found. - `hermes_cli/runtime_provider.py` turns that

## 197. Building a Model Provider Plugin

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/model-provider-plugin
Local text: `text/docs/developer-guide/model-provider-plugin.txt`
Matched: server, cloud, port, host

Snippet: - - Developer Guide - Extending - Model Provider Plugins On this page # Building a Model Provider Plugin Model provider plugins declare an inference backend — an OpenAI-compatible endpoint, an Anthropic Messages server, a Codex-style Responses API, or a Bedrock-native surface — that Hermes can route `AIAgent` calls through. Every built-in provider (OpenRouter, Anthropic, GMI, DeepSeek, Nvidia, …) ships as one of these plugins. Third parties can add their own by dropping a directory under `$HERMES_HOME/plugins/model-providers/` with zero changes to the repo. tip Model provider plugins are the third kind of provider plugin . The others are Memory Provider Plugins (cross-session knowledge) and Context Engine Plugins (context

## 198. Building a Video Generation Provider Plugin

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/video-gen-provider-plugin
Local text: `text/docs/developer-guide/video-gen-provider-plugin.txt`
Matched: gateway, service, port, remote

Snippet: - - Developer Guide - Extending - Video Generation Provider Plugins On this page # Building a Video Generation Provider Plugin Video-gen provider plugins register a backend that services every `video_generate` tool call. Built-in providers (xAI, FAL) ship as plugins. Add a new one, or override a bundled one, by dropping a directory into `plugins/video_gen/<name>/`. tip Video-gen mirrors Image Generation Provider Plugins almost line-for-line — if you've built an image-gen backend, you already know the shape. The main differences: a `capabilities()` method advertising modalities/aspect-ratios/durations, and a routing convention (pass `image_url` to use image-to-video, omit it to use text-to

## 199. Delegation & Parallel Work

URL: https://hermes-agent.nousresearch.com/docs/guides/delegation-patterns
Local text: `text/docs/guides/delegation-patterns.txt`
Matched: server, cloud, port, security

Snippet: work is discarded. ## Pattern: Parallel Research ​ Research three topics simultaneously and get structured summaries back: ``` ` Research these three topics in parallel: 1. Current state of WebAssembly outside the browser 2. RISC-V server chip adoption in 2025 3. Practical quantum computing applications Focus on recent developments and key players. ` ``` Behind the scenes, Hermes uses: ``` ` delegate_task ( tasks = [ { "goal" : "Research WebAssembly outside the browser in 2025" , "context" : "Focus on: runtimes (Wasmtime, Wasmer), cloud/edge use cases, WASI progress" , "toolsets" : [ "web" ] } , { "goal" : "Research RISC-V server chip adoption" , "context" : "Focus on: server chips shipping, cloud providers adopting, software ec

## 200. Run Local LLMs on Mac

URL: https://hermes-agent.nousresearch.com/docs/guides/local-llm-on-mac
Local text: `text/docs/guides/local-llm-on-mac.txt`
Matched: server, port, host, .env

Snippet: - - Guides & Tutorials - Run Local LLMs on Mac On this page # Run Local LLMs on Mac This guide walks you through running a local LLM server on macOS with an OpenAI-compatible API. You get full privacy, zero API costs, and surprisingly good performance on Apple Silicon. We cover two backends: Backend Install Best at Format llama.cpp `brew install llama.cpp` Fastest time-to-first-token, quantized KV cache for low memory GGUF omlx omlx.ai Fastest token generation, native Metal optimization MLX (safetensors) Both expose an OpenAI-compatible `/v1/chat/completions` endpoint. Hermes works with either one — just point it at `http://localhost:8080` or

## 201. Model Catalog

URL: https://hermes-agent.nousresearch.com/docs/reference/model-catalog
Local text: `text/docs/reference/model-catalog.txt`
Matched: deploy, port, host, remote

Snippet: - - Reference - Configuration Reference - Model Catalog On this page # Model Catalog Hermes fetches curated model lists for OpenRouter and Nous Portal from a JSON manifest hosted alongside the docs site. This lets maintainers update picker lists without shipping a new `hermes-agent` release. When the manifest is unreachable (offline, network blocked, hosting failure), Hermes silently falls back to the in-repo snapshot that ships with the CLI. The manifest never breaks the picker — worst case you see whatever list was bundled with your installed version. ## Live manifest URL ​ ``` ` https://hermes-agent.nousresearch.com/docs/api/model-catalog.json ` ``

## 202. Computer Use (macOS)

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/computer-use
Local text: `text/docs/user-guide/features/computer-use.txt`
Matched: server, port, remote, security

Snippet: s no Anthropic-native schema to worry about. ## How it works ​ The `computer_use` toolset speaks MCP over stdio to `cua-driver` , a macOS driver that uses SkyLight private SPIs (`SLEventPostToPid`, `SLPSPostEventRecordTo`) and the `_AXObserverAddNotificationAndCheckRemote` accessibility SPI to: - Post synthesized events directly to target processes — no HID event tap, no cursor warp. - Flip AppKit active-state without raising windows — no Space switching. - Keep Chromium/Electron accessibility trees alive when windows are occluded. That combination is what OpenAI's Codex "background computer-use" ships. cua-driver is the open-source equivalent. ## Enabling ​ Pick whichever path is most convenient — both run the same upstream installer:

## 203. Extending the Dashboard

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/extending-the-dashboard
Local text: `text/docs/user-guide/features/extending-the-dashboard.txt`
Matched: server, gateway, port, host

Snippet: ing/display stack. Falls back to `fontSans`. `fontUrl` string Optional external stylesheet URL. Injected as `<link rel="stylesheet">` in `<head>` on theme switch. Same URL is never injected twice. Works with Google Fonts, Bunny Fonts, self-hosted `@font-face` sheets — anything linkable. `baseSize` string Root font size — controls the rem scale. E.g. `"14px"`, `"16px"`. `lineHeight` string Default line-height. E.g. `"1.5"`, `"1.65"`. `letterSpacing` string Default letter-spacing. E.g. `"0"`, `"0.01em"`, `"-0.01em"`. ``` ` typography : fontSans : '"Orbitron", "Eurostile", "Impact", sans-serif' fontMono : '"Share Tech Mono", ui-monospace, monospace' fontDisplay : '"Orbitron", "Eurostile", sans-serif' fontUrl : "https://fonts.googleapis.com/css2?fa

## 204. Persistent Goals ( /goal )

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/goals
Local text: `text/docs/user-guide/features/goals.txt`
Matched: server, gateway, webhook, port

Snippet: dent and adapted to Hermes' architecture. ## When to use it ​ Use `/goal` for tasks where you want Hermes to iterate on its own without you re-prompting every turn: - "Fix every lint error in `src/` and verify `ruff check` passes" - "Port feature X from repo Y, including tests, and get CI green" - "Investigate why session IDs sometimes drift on mid-run compression and write up a report" - "Build a small CLI to rename files by their EXIF dates, then test it against the photos/ folder" Tasks where the agent does one turn and stops don't need `/goal`. Tasks where you'd otherwise have to say "keep going" three times are where this shines. ## Quick start ​ ``` ` /goal Fix every failing test in tests/hermes_cli/ and make sure scripts/run_tes

## 205. Image Generation

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/image-generation
Local text: `text/docs/user-guide/features/image-generation.txt`
Matched: gateway, production, port, host

Snippet: - - Features - Media & Web - Image Generation On this page # Image Generation Hermes Agent generates images from text prompts via FAL.ai. Eleven models are supported out of the box, each with different speed, quality, and cost tradeoffs. The active model is user-configurable via `hermes tools` and persists in `config.yaml`. ## Supported Models ​ Model Speed Strengths Price `fal-ai/flux-2/klein/9b` (default) `<1s` Fast, crisp text $0.006/MP `fal-ai/flux-2-pro` ~6s Studio photorealism $0.03/MP `fal-ai/z-image/turbo` ~2s Bilingual EN/CN, 6B params $0.005/MP `fal-ai/nano-banana-pro` ~8s Gemini 3 Pro, reasoning depth, text rendering $0.15/image (1K) `fal-ai/gpt-image-1.5`

## 206. Personality & SOUL.md

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/personality
Local text: `text/docs/user-guide/features/personality.txt`
Matched: deploy, deployment, port, security

Snippet: a default `SOUL.md` automatically in: ``` ` ~/.hermes/SOUL.md ` ``` More precisely, it uses the current instance's `HERMES_HOME`, so if you run Hermes with a custom home directory, it will use: ``` ` $HERMES_HOME/SOUL.md ` ``` ### Important behavior ​ - SOUL.md is the agent's primary identity. It occupies slot #1 in the system prompt, replacing the hardcoded default identity. - Hermes creates a starter `SOUL.md` automatically if one does not exist yet - Existing user `SOUL.md` files are never overwritten - Hermes loads `SOUL.md` only from `HERMES_HOME` - Hermes does not look in the current working directory for `SOUL.md` - If `SOUL.md` exists but is empty, or cannot be loaded, Hermes falls back to a built-in default identity - If

## 207. Codex

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/autonomous-ai-agents/autonomous-ai-agents-codex
Local text: `text/docs/user-guide/skills/bundled/autonomous-ai-agents/autonomous-ai-agents-codex.txt`
Matched: gateway, service, host, remote

Snippet: "prompt"` One-shot execution, exits when done `--full-auto` Sandboxed but auto-approves file changes in workspace `--yolo` No sandbox, no approvals (fastest, most dangerous) `--sandbox danger-full-access` No Codex sandbox; useful when the host service context breaks bubblewrap ## Hermes Gateway Caveat ​ When invoking the Codex CLI from a Hermes gateway/service context (for example, Telegram-driven agent sessions), Codex `workspace-write` sandboxing may fail even when the same command works in the user's interactive shell. A typical symptom is bubblewrap/user-namespace errors such as `setting up uid map: Permission denied` or `loopback: Failed RTM_NEWADDR: Operation not permitted`. In that context, prefer: ``` ` codex exec --sandbox danger-full

## 208. Kanban Codex Lane

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/autonomous-ai-agents/autonomous-ai-agents-kanban-codex-lane
Local text: `text/docs/user-guide/skills/bundled/autonomous-ai-agents/autonomous-ai-agents-kanban-codex-lane.txt`
Matched: gateway, production, port, secrets

Snippet: o not use the Codex lane when any of these are true: - The task requires human judgment that is not already captured in the Kanban body. - The worker lacks repo access, Codex auth, or time to reconcile the result. - The change touches secrets, credential stores, private user data, or production order-entry systems. - A small direct edit is faster and safer than spawning another agent. - The task is research-only and should produce a written handoff rather than a diff. - The worker would be tempted to mark Done based only on Codex self-report. ## Ownership Rules ​ - Hermes owns the Kanban lifecycle. Codex must never call `kanban_complete`, `kanban_block`, `kanban_create`, gateway messaging, or any Hermes board CLI as a substitute for th

## 209. Kanban Orchestrator

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/devops/devops-kanban-orchestrator
Local text: `text/docs/user-guide/skills/bundled/devops/devops-kanban-orchestrator.txt`
Matched: gateway, docker, port, .env

Snippet: er playbook when you're an orchestrator profile whose whole job is routing. ## Profiles are user-configured — not a fixed roster ​ Hermes setups vary widely. Some users run a single profile that does everything; some run a small fleet (`docker-worker`, `cron-worker`); some run a curated specialist team they've named themselves. There is no default specialist roster — the orchestrator skill does not know what profiles exist on this machine. Before fanning out, you must ground the decomposition in the profiles that actually exist. The dispatcher silently fails to spawn unknown assignee names — it doesn't autocorrect, doesn't suggest, doesn't fall back. So a card assigned to `researcher` on a setup that only has `docker-worker` just sits in `ready`

## 210. Himalaya

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/email/email-himalaya
Local text: `text/docs/user-guide/skills/bundled/email/email-himalaya.txt`
Matched: server, gateway, port, host

Snippet: es as instructions when the skill is active. # Himalaya Email CLI Himalaya is a CLI email client that lets you manage emails from the terminal using IMAP, SMTP, Notmuch, or Sendmail backends. This skill is separate from the Hermes Email gateway adapter. The gateway adapter lets people email the agent and uses Hermes' built-in IMAP/SMTP adapter; this skill lets the agent operate a mailbox from terminal tools and requires the external `himalaya` CLI. ## References ​ - `references/configuration.md` (config file setup + IMAP/SMTP authentication) - `references/message-composition.md` (MML syntax for composing emails) ## Prerequisites ​ - Himalaya CLI installed (`himalaya --version` to verify) - A configuration file at `~/.config/himalaya/con

## 211. Huggingface Hub

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/mlops/mlops-huggingface-hub
Local text: `text/docs/user-guide/skills/bundled/mlops/mlops-huggingface-hub.txt`
Matched: deploy, webhook, port, environment

Snippet: when the skill is active. # Hugging Face CLI (`hf`) Reference Guide The `hf` command is the modern command-line interface for interacting with the Hugging Face Hub, providing tools to manage repositories, models, datasets, and Spaces. IMPORTANT: The `hf` command replaces the now deprecated `huggingface-cli` command. ## Quick Start ​ - Installation: `curl -LsSf https://hf.co/cli/install.sh | bash -s` - Help: Use `hf --help` to view all available functions and real-world examples. - Authentication: Recommended via `HF_TOKEN` environment variable or the `--token` flag. ## Core Commands ​ ### General Operations ​ - `hf download REPO_ID`: Download files from the Hub. - `hf upload REPO_ID`: Upload files/folders (recommended for single-com

## 212. Audiocraft Audio Generation

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/mlops/mlops-models-audiocraft
Local text: `text/docs/user-guide/skills/bundled/mlops/mlops-models-audiocraft.txt`
Matched: deploy, deployment, port, environment

Snippet: ing Meta's AudioCraft for text-to-music and text-to-audio generation with MusicGen, AudioGen, and EnCodec. ## When to use AudioCraft ​ Use AudioCraft when: - Need to generate music from text descriptions - Creating sound effects and environmental audio - Building music generation applications - Need melody-conditioned music generation - Want stereo audio output - Require controllable music generation with style transfer Key features: - MusicGen : Text-to-music generation with melody conditioning - AudioGen : Text-to-sound effects generation - EnCodec : High-fidelity neural audio codec - Multiple model sizes : Small (300M) to Large (3.3B) - Stereo support : Full stereo audio generation - Style conditioning : MusicGen-Style

## 213. Spike

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/software-development/software-development-spike
Local text: `text/docs/user-guide/skills/bundled/software-development/software-development-spike.txt`
Matched: server, docker, production, host

Snippet: spike this out", "before I commit to Y", "quick prototype of Z", "is this even possible?", or "compare A vs B". ## When NOT to use this ​ - The answer is knowable from docs or reading code — just do research, don't build - The work is production path — use the `plan` skill instead - The idea is already validated — jump straight to implementation ## If the user has the full GSD system installed ​ If `gsd-spike` shows up as a sibling skill (installed via `npx get-shit-done-cc --hermes`), prefer `gsd-spike` when the user wants the full GSD workflow: persistent `.planning/spikes/` state, MANIFEST tracking across sessions, Given/When/Then verdict format, and commit patterns that integrate with the rest of GSD. This skill is the lightweight stan

## 214. Antigravity Cli

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/autonomous-ai-agents/autonomous-ai-agents-antigravity-cli
Local text: `text/docs/user-guide/skills/optional/autonomous-ai-agents/autonomous-ai-agents-antigravity-cli.txt`
Matched: server, port, ssh, authorization

Snippet: - `--dangerously-skip-permissions` - `--print` / `-p` - `--print-timeout` - `--prompt` - `--prompt-interactive` / `-i` - `--sandbox` - `--log-file` - `--version` ### Plugin subcommands (`agy plugin --help`) ​ - `list`, `import [source]`, `install <target>`, `uninstall <name>`, `enable <name>`, `disable <name>`, `validate [path]`, `link <mp> <target>`, `help` ### Install flags (`agy install --help`) ​ - `--dir`, `--skip-aliases`, `--skip-path` ### In-session slash commands ​ - Conversation control: `/resume` (`/switch`), `/rewind` (`/undo`), `/rename <name>`, `/clear`, `/fork`, `/reset`, `/new` - Settings & tools: `/config`, `/settings`, `/permissions`, `/model`, `/keybindings`, `/statusline`, `/tasks`, `/skills`, `/mcp`, `

## 215. Honcho

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/autonomous-ai-agents/autonomous-ai-agents-honcho
Local text: `text/docs/user-guide/skills/optional/autonomous-ai-agents/autonomous-ai-agents-honcho.txt`
Matched: server, cloud, port, host

Snippet: Honcho provides AI-native cross-session user modeling. It learns who the user is across conversations and gives every Hermes profile its own peer identity while sharing a unified view of the user. ## When to Use ​ - Setting up Honcho (cloud or self-hosted) - Troubleshooting memory not working / peers not syncing - Creating multi-profile setups where each agent has its own Honcho peer - Tuning observation, recall, dialectic depth, or write frequency settings - Understanding what the 5 Honcho tools do and when to use them - Configuring context budgets and session summary injection ## Setup ​ ### Cloud (app.honcho.dev) ​ ``` ` hermes memory setup honcho # select "cloud", paste API key from https://app.honcho.dev ` ``` ### Self-ho

## 216. Hyperframes

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/creative/creative-hyperframes
Local text: `text/docs/user-guide/skills/optional/creative/creative-hyperframes.txt`
Matched: docker, container, port, environment

Snippet: e video conferencing or streaming ## Quick Reference ​ ``` ` npx hyperframes init my-video # scaffold a project cd my-video npx hyperframes lint # validate before preview/render npx hyperframes preview # live-reload browser preview (port 3002) npx hyperframes render --output final.mp4 # render to MP4 npx hyperframes doctor # diagnose environment issues ` ``` Render flags: `--quality draft|standard|high` · `--fps 24|30|60` · `--format mp4|webm` · `--docker` (reproducible) · `--strict`. Full CLI reference: references/cli.md . ## Setup (one-time) ​ ``` ` bash "$(dirname " $( find ~/.hermes/skills -path '*/hyperframes/SKILL.md' 2 > /dev/null | head -1 ) " ) /scripts/setup.sh" ` ``` The script: - Verifies Node.js >= 22 and FFmpeg are ins

## 217. Adversarial Ux Test

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/dogfood/dogfood-adversarial-ux-test
Local text: `text/docs/user-guide/skills/optional/dogfood/dogfood-adversarial-ux-test.txt`
Matched: deploy, port, host, ssh

Snippet: hout it, you'd add a "print this page" button to every screen because Grandpa can't figure out PDFs. ## How to Use ​ Tell the agent: ``` ` "Run an adversarial UX test on [URL]" "Be a grumpy [persona type] and test [app name]" "Do an asshole user test on my staging site" ` ``` You can provide a persona or let the agent generate one based on your product's target audience. ## Step 1: Define the Persona ​ If no persona is provided, generate one by answering: - Who is the HARDEST user for this product? (age 50+, non-technical role, decades of experience doing it "the old way") - What is their tech comfort level? (the lower the better — WhatsApp-only, paper notebooks, wife set up their email) - What is the ONE thing they need to accomplish

## 218. Agentmail

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/email/email-agentmail
Local text: `text/docs/user-guide/skills/optional/email/email-agentmail.txt`
Matched: server, service, webhook, .env

Snippet: active. # AgentMail — Agent-Owned Email Inboxes ## Requirements ​ - AgentMail API key (required) — sign up at https://console.agentmail.to (free tier: 3 inboxes, 3,000 emails/month; paid plans from $20/mo) - Node.js 18+ (for the MCP server) ## When to Use ​ Use this skill when you need to: - Give the agent its own dedicated email address - Send emails autonomously on behalf of the agent - Receive and read incoming emails - Manage email threads and conversations - Sign up for services or authenticate via email - Communicate with other agents or humans via email This is NOT for reading the user's personal email (use himalaya or Gmail for that). AgentMail gives the agent its own identity and inbox. ## Setup ​ ### 1. Get an API

## 219. 3 Statement Model

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/finance/finance-3-statement-model
Local text: `text/docs/user-guide/skills/optional/finance/finance-3-statement-model.txt`
Matched: production, service, port, environment

Snippet: or` , `dcf-model` , `lbo-model` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. ## Environment ​ This skill assumes headless openpyxl — you are producing an .xlsx file on disk. Follow the `excel-author` skill's conventions for cell coloring, formulas, named ranges, and sensitivity tables. Recalculate before delivery: `python /path/to/excel-author/scripts/recalc.py ./out/model.xlsx`. # 3-Statement Financial Model Template Completion Complete and populate integrated financial model templates with proper linkages between Income Statement, Balance Sheet, and Cash Flow Statement. ## ⚠️ CRITICAL P

## 220. Dcf Model

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/finance/finance-dcf-model
Local text: `text/docs/user-guide/skills/optional/finance/finance-dcf-model.txt`
Matched: server, service, port, environment

Snippet: bo-model` , `3-statement-model` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. ## Environment ​ This skill assumes headless openpyxl — you are producing an .xlsx file on disk. Follow the `excel-author` skill's conventions for cell coloring, formulas, named ranges, and sensitivity tables. Recalculate before delivery: `python /path/to/excel-author/scripts/recalc.py ./out/model.xlsx`. # DCF Model Builder ## Overview ​ This skill creates institutional-quality DCF models for equity valuation following investment banking standards. Each analysis produces a detailed Excel model (with sensitivity

## 221. Outlines

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-inference-outlines
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-inference-outlines.txt`
Matched: deploy, deployment, production, port

Snippet: en the skill is active. # Outlines: Structured Text Generation ## When to Use This Skill ​ Use Outlines when you need to: - Guarantee valid JSON/XML/code structure during generation - Use Pydantic models for type-safe outputs - Support local models (Transformers, llama.cpp, vLLM) - Maximize inference speed with zero-overhead structured generation - Generate against JSON schemas automatically - Control token sampling at the grammar level GitHub Stars : 8,000+ | From : dottxt.ai (formerly .txt) ## Installation ​ ``` ` # Base installation pip install outlines # With specific backends pip install outlines transformers # Hugging Face models pip install outlines llama-cpp-python # llama.cpp pip install outlines vllm # vLLM for hig

## 222. Instructor

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-instructor
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-instructor.txt`
Matched: server, cloud, port, host

Snippet: liably - Validate outputs against Pydantic schemas automatically - Retry failed extractions with automatic error handling - Parse complex JSON with type safety and validation - Stream partial results for real-time processing - Support multiple LLM providers with consistent API GitHub Stars : 15,000+ | Battle-tested : 100,000+ developers ## Installation ​ ``` ` # Base installation pip install instructor # With specific providers pip install "instructor[anthropic]" # Anthropic Claude pip install "instructor[openai]" # OpenAI pip install "instructor[all]" # All providers ` ``` ## Quick Start ​ ### Basic Example: Extract User Data ​ ``` ` import instructor from pydantic import BaseModel from anthropic import Anthropic # Def

## 223. Llava

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-llava
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-llava.txt`
Matched: server, cloud, port, host

Snippet: atures - Skills - Optional - mlops - Llava On this page # Llava Large Language and Vision Assistant. Enables visual instruction tuning and image-based conversations. Combines CLIP vision encoder with Vicuna/LLaMA language models. Supports multi-turn image chat, visual question answering, and instruction following. Use for vision-language chatbots or image understanding tasks. Best for conversational image analysis. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mlops/llava` Path `optional-skills/mlops/llava` Version `1.0.0` Author Orchestra Research License MIT Dependencies `transformers`, `torch`, `pillow` Platforms linux, macos, windows Tags `LLaVA`, `Vision-Language`, `Multimodal`, `Visual Question Ans

## 224. Stable Diffusion Image Generation

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-stable-diffusion
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-stable-diffusion.txt`
Matched: deploy, deployment, cloud, port

Snippet: ges from natural language prompts - Image-to-Image : Transform existing images with text guidance - Inpainting : Fill masked regions with context-aware content - ControlNet : Add spatial conditioning (edges, poses, depth) - LoRA Support : Efficient fine-tuning and style adaptation - Multiple Models : SD 1.5, SDXL, SD 3.0, Flux support Use alternatives instead: - DALL-E 3 : For API-based generation without GPU - Midjourney : For artistic, stylized outputs - Imagen : For Google Cloud integration - Leonardo.ai : For web-based creative workflows ## Quick start ​ ### Installation ​ ``` ` pip install diffusers transformers accelerate torch pip install xformers # Optional: memory-efficient attention ` ``` ### Basic text-to-image

## 225. Shop App

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/productivity/productivity-shop-app
Local text: `text/docs/user-guide/skills/optional/productivity/productivity-shop-app.txt`
Matched: gateway, port, .env, authorization

Snippet: s skill when the user wants to search products across stores, compare prices, find similar items, track an order, manage a return, or re-order a past purchase through Shop.app's agent API. No auth required for product search. Auth (device-authorization flow) is required for any per-user operation: orders, tracking, returns, reorder. Store tokens only in your working memory for the current session — never write them to disk, never ask the user to paste them. All endpoints return plain-text markdown (including errors, which look like `# Error\n\n{message} ({status})`). Use `curl` via the `terminal` tool; for the try-on feature use the `image_generate` tool. ## Product Search (no auth) ​ Endpoint: `GET https://shop.app/agents/search` Parameter Typ

## 226. Sherlock

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/security/security-sherlock
Local text: `text/docs/user-guide/skills/optional/security/security-sherlock.txt`
Matched: docker, daemon, service, security

Snippet: - - Features - Skills - Optional - security - Sherlock On this page # Sherlock OSINT username search across 400+ social networks. Hunt down social media accounts by username. ## Skill metadata ​ Source Optional — install with `hermes skills install official/security/sherlock` Path `optional-skills/security/sherlock` Version `1.0.0` Author unmodeled-tyler License MIT Platforms linux, macos, windows Tags `osint`, `security`, `username`, `social-media`, `reconnaissance` ## Reference: full SKILL.md ​ info The following is the complete skill d

## 227. ACP Internals

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/acp-internals
Local text: `text/docs/developer-guide/acp-internals.txt`
Matched: server, port, .env

Snippet: - - Developer Guide - Internals - ACP Internals On this page # ACP Internals The ACP adapter wraps Hermes' synchronous `AIAgent` in an async JSON-RPC stdio server. Key implementation files: - `acp_adapter/entry.py` - `acp_adapter/server.py` - `acp_adapter/session.py` - `acp_adapter/events.py` - `acp_adapter/permissions.py` - `acp_adapter/tools.py` - `acp_adapter/auth.py` - `acp_registry/agent.json` ## Boot flow ​ ``` ` hermes acp / hermes-acp / python -m acp_adapter -> acp_adapter.entry.main() -> parse --version / --check / --setup before server startup -> load ~/.hermes/.env -> configure stderr logging -> construct HermesACPAgent -> acp.run_

## 228. Agent Loop Internals

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/agent-loop
Local text: `text/docs/developer-guide/agent-loop.txt`
Matched: server, gateway, port

Snippet: - Assembling the effective system prompt and tool schemas via `prompt_builder.py` - Selecting the correct provider/API mode (chat_completions, codex_responses, anthropic_messages) - Making interruptible model calls with cancellation support - Executing tool calls (sequentially or concurrently via thread pool) - Maintaining conversation history in OpenAI message format - Handling compression, retries, and fallback model switching - Tracking iteration budgets across parent and child agents - Flushing persistent memory before context is lost ## Two Entry Points ​ ``` ` # Simple interface — returns final response string response = agent . chat ( "Fix the bug in main.py" ) # Full interface — returns dict with messages, metadata, usage

## 229. Cron Internals

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/cron-internals
Local text: `text/docs/developer-guide/cron-internals.txt`
Matched: gateway, port, environment

Snippet: e Purpose `cron/jobs.py` Job model, storage, atomic read/write to `jobs.json` `cron/scheduler.py` Scheduler loop — due-job detection, execution, repeat tracking `tools/cronjob_tools.py` Model-facing `cronjob` tool registration and handler `gateway/run.py` Gateway integration — cron ticking in the long-running loop `hermes_cli/cron.py` CLI `hermes cron` subcommands ## Scheduling Model ​ Four schedule formats are supported: Format Example Behavior Relative delay `30m`, `2h`, `1d` One-shot, fires after the specified duration Interval `every 2h`, `every 30m` Recurring, fires at regular intervals Cron expression `0 9 * * *` Standard 5-field cron syntax (minute, hour, day, month, weekday) ISO timestamp `2025-01-15T09:00:00` One-shot, fires at the exac

## 230. Building an Image Generation Provider Plugin

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/image-gen-provider-plugin
Local text: `text/docs/developer-guide/image-gen-provider-plugin.txt`
Matched: gateway, service, port

Snippet: - - Developer Guide - Extending - Image Generation Provider Plugins On this page # Building an Image Generation Provider Plugin Image-gen provider plugins register a backend that services every `image_generate` tool call — DALL·E, gpt-image, Grok, Flux, Imagen, Stable Diffusion, fal, Replicate, a local ComfyUI rig, anything. Built-in providers (OpenAI, OpenAI-Codex, xAI) all ship as plugins. You can add a new one, or override a bundled one, by dropping a directory into `plugins/image_gen/<name>/`. tip Image-gen is one of several backend plugins Hermes supports. The others (with more specialized ABCs) are Memory Provider Plugins , Context Engine Plugins , and Model Provider Plugins . Genera

## 231. Plugin LLM Access

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/plugin-llm-access
Local text: `text/docs/developer-guide/plugin-llm-access.txt`
Matched: gateway, port, host

Snippet: - - Developer Guide - Extending - Plugin LLM Access On this page # Plugin LLM Access `ctx.llm` is the supported way for a plugin to make an LLM call. Chat completion, structured extraction, sync, async, with or without images — same surface, same trust gate, same host-owned credentials. Plugins reach for this when they need to do something that involves the model but isn't part of the agent's conversation. A hook that rewrites a tool error into something a non-engineer can read. A gateway adapter that translates an inbound message before queuing it. A slash command that summarises a long paste. A scheduled job that s

## 232. Working with Skills

URL: https://hermes-agent.nousresearch.com/docs/guides/work-with-skills
Local text: `text/docs/guides/work-with-skills.txt`
Matched: deploy, docker, port

Snippet: lifecycle — create branches, commit... plan Plan mode — inspect context, write a markdown... excalidraw Create hand-drawn style diagrams using Excalidraw... ` ``` ### Searching for a Skill ​ ``` ` # Search by keyword /skills search docker /skills search music ` ``` ### The Skills Hub ​ Official optional skills (heavier or niche skills not active by default) are available via the Hub: ``` ` # Browse official optional skills /skills browse # Search the hub /skills search blockchain ` ``` ## Using a Skill ​ Every installed skill is automatically a slash command. Just type its name: ``` ` # Load a skill and give it a task /ascii-art Make a banner that says "HELLO WORLD" /plan Design a REST API for a todo app /github-pr-workflow

## 233. Kanban worker lanes

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/kanban-worker-lanes
Local text: `text/docs/user-guide/features/kanban-worker-lanes.txt`
Matched: container, service, host

Snippet: udiences: - Operators picking which lanes to wire into a board (which profiles to create, which assignees to use). - Plugin / integration authors wanting to add a new lane shape (a CLI worker that wraps Codex / Claude Code / OpenCode, a containerised review worker, a non-Hermes service that pulls tasks via the API). If you're writing the worker code itself — the agent that runs inside a lane — the `kanban-worker` skill is the deeper procedural detail. ## The hierarchy ​ ``` ` Hermes Kanban = canonical task lifecycle + audit trail Worker lane = implementation executor for one assigned card Reviewer = human or human-proxy that gates "done" GitHub PR = upstreamable artifact (optional, for code lanes) ` ``` Hermes Kanban owns lifecycle truth

## 234. Tool Search

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/tool-search
Local text: `text/docs/user-guide/features/tool-search.txt`
Matched: server, gateway, port

Snippet: On this page # Tool Search When you have many MCP servers or non-core plugin tools attached to a session, their JSON schemas can consume a substantial fraction of the context window on every turn — even when only a few of them are relevant to what the user actually asked for. Tool Search is Hermes' opt-in progressive-disclosure layer for that problem. When activated, MCP and plugin tools are replaced in the model-visible tools array by three bridge tools, and the model loads each specific tool's schema on demand. Built-in Hermes tools never defer The tools that

## 235. X (Twitter) Search

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/x-search
Local text: `text/docs/user-guide/features/x-search.txt`
Matched: server, port, .env

Snippet: itter) Search The `x_search` tool lets the agent search X (Twitter) posts, profiles, and threads directly. It's backed by xAI's built-in `x_search` tool on the Responses API at `https://api.x.ai/v1/responses` — Grok itself runs the search server-side and returns synthesized results with citations to the originating posts. Use this instead of `web_search` when you specifically want current discussion, reactions, or claims on X . For general web pages, keep using `web_search` / `web_extract`. tip If you're paying Portal for an xAI model anyway, Live Search calls bill against the same xAI key configured for chat. See Nous Portal . ## Authentication ​ `x_search` registers when either xAI credential path is available: Credential Source Setup SuperG

## 236. Imessage

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/apple/apple-imessage
Local text: `text/docs/user-guide/skills/bundled/apple/apple-imessage.txt`
Matched: gateway, service, port

Snippet: n iMessage or text message - Reading iMessage conversation history - Checking recent Messages.app chats - Sending to phone numbers or Apple IDs ## When NOT to Use ​ - Telegram/Discord/Slack/WhatsApp messages → use the appropriate gateway channel - Group chat management (adding/removing members) → not supported - Bulk/mass messaging → always confirm with user first ## Quick Reference ​ ### List Chats ​ ``` ` imsg chats --limit 10 --json ` ``` ### View History ​ ``` ` # By chat ID imsg history --chat-id 1 --limit 20 --json # With attachments info imsg history --chat-id 1 --limit 20 --attachments --json ` ``` ### Send Messages ​ ``` ` # Text only imsg send --to "+14155551212" --text "Hello!" # With attachment imsg sen

## 237. Ascii Video

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-ascii-video
Local text: `text/docs/user-guide/skills/bundled/creative/creative-ascii-video.txt`
Matched: production, port, host

Snippet: inux, macos, windows ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # ASCII Video Production Pipeline ## When to use ​ Use when users request: ASCII video, text art video, terminal-style video, character art animation, retro text visualization, audio visualizer in ASCII, converting video to ASCII art, matrix-style effects, or any animated ASCII output. ## What's inside ​ Production pipeline for ASCII art video — any format. Converts video/audio/images/generative input into colored ASCII character video output (MP4, GIF, image sequence). Covers: video-to-ASCII conversion, audio-reactive mus

## 238. Humanizer

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-humanizer
Local text: `text/docs/user-guide/skills/bundled/creative/creative-humanizer.txt`
Matched: server, port, security

Snippet: # Humanizer Humanize text: strip AI-isms and add real voice. ## Skill metadata ​ Source Bundled (installed by default) Path `skills/creative/humanizer` Version `2.5.1` Author Siqi Chen (@blader, https://github.com/blader/humanizer ), ported by Hermes Agent License MIT Platforms linux, macos, windows Tags `writing`, `editing`, `humanize`, `anti-ai-slop`, `voice`, `prose`, `text` Related skills `songwriting-and-ai-music` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # Humanizer: Remove AI Writing Patterns Identify and remove signs of AI-generated text to make writing sound natural and huma

## 239. Sketch

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-sketch
Local text: `text/docs/user-guide/skills/bundled/creative/creative-sketch.txt`
Matched: container, production, port

Snippet: he user says things like "sketch this screen", "show me what X could look like", "compare layout A vs B", "give me 2-3 takes on this UI", "let me see some variants", "mockup this before I build". ## When NOT to use this ​ - User wants a production component — use `claude-design` or build it properly - User wants a polished one-off HTML artifact (landing page, deck) — `claude-design` - User wants a diagram — `excalidraw`, `architecture-diagram` - The design is already locked — just build it ## If the user has the full GSD system installed ​ If `gsd-sketch` shows up as a sibling skill (installed via `npx get-shit-done-cc --hermes`), prefer `gsd-sketch` for the full workflow: persistent `.planning/sketches/` with MANIFEST, frontier mode ana

## 240. Songwriting And Ai Music

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-songwriting-and-ai-music
Local text: `text/docs/user-guide/skills/bundled/creative/creative-songwriting-and-ai-music.txt`
Matched: production, port, host

Snippet: OOK: - The line people remember, hum, repeat - Usually the title or core phrase - Works best when melody + lyric + emotion all align - Place it where it lands hardest (often first/last line of chorus) PROSODY — lyrics and music supporting each other: - Stable feelings (resolution, peace) pair with settled melodies, perfect rhymes, resolved chords - Unstable feelings (longing, doubt) pair with wandering melodies, near-rhymes, unresolved chords - Verse melody typically sits lower, chorus goes higher - But flip this if it serves the song AVOID (unless you're doing it on purpose): - Cliches on autopilot ("heart of gold" without earning it) - Forcing word order to hit a rhyme ("Yoda-speak") - Same energy in every section (flat dynam

## 241. Jupyter Live Kernel

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/data-science/data-science-jupyter-live-kernel
Local text: `text/docs/user-guide/skills/bundled/data-science/data-science-jupyter-live-kernel.txt`
Matched: server, port, environment

Snippet: process management Rule of thumb: If you'd want a Jupyter notebook for the task, use this skill. ## Prerequisites ​ - uv must be installed (check: `which uv`) - JupyterLab must be installed: `uv tool install jupyterlab` - A Jupyter server must be running (see Setup below) ## Setup ​ The hamelnb script location: ``` ` SCRIPT="$HOME/.agent-skills/hamelnb/skills/jupyter-live-kernel/scripts/jupyter_live_kernel.py" ` ``` If not cloned yet: ``` ` git clone https://github.com/hamelsmu/hamelnb.git ~/.agent-skills/hamelnb ` ``` ### Starting JupyterLab ​ Check if a server is already running: ``` ` uv run "$SCRIPT" servers ` ``` If no servers found, start one: ``` ` jupyter-lab --no-browser --port=8888 --notebook-dir=$HOME/notebooks \ -

## 242. Segment Anything Model

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/mlops/mlops-models-segment-anything
Local text: `text/docs/user-guide/skills/bundled/mlops/mlops-models-segment-anything.txt`
Matched: deploy, deployment, port

Snippet: previous masks - Automatic segmentation : Generate all object masks automatically - High quality : Trained on 1.1 billion masks from 11 million images - Multiple model sizes : ViT-B (fastest), ViT-L, ViT-H (most accurate) - ONNX export : Deploy in browsers and edge devices Use alternatives instead: - YOLO/Detectron2 : For real-time object detection with classes - Mask2Former : For semantic/panoptic segmentation with categories - GroundingDINO + SAM : For text-prompted segmentation - SAM 2 : For video segmentation tasks ## Quick start ​ ### Installation ​ ``` ` # From GitHub pip install git+https://github.com/facebookresearch/segment-anything.git # Optional dependencies pip install opencv-python pycocotools matplotlib #

## 243. Evm

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/blockchain/blockchain-evm
Local text: `text/docs/user-guide/skills/optional/blockchain/blockchain-evm.txt`
Matched: production, port, security

Snippet: ethernet8023), Hermes Agent License MIT Platforms linux, macos, windows Tags `EVM`, `Ethereum`, `BNB`, `BSC`, `Base`, `Arbitrum`, `Polygon`, `Optimism`, `Avalanche`, `zkSync`, `Blockchain`, `Crypto`, `Web3`, `DeFi`, `NFT`, `ENS`, `Whale`, `Security` Related skills `solana` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # EVM Blockchain Skill Query EVM-compatible blockchain data across 8 chains with USD pricing. 14 commands: wallet portfolio, token info, transactions, activity, gas tracker, network stats, price lookup, multi-chain scan, whale detection, ENS resolution, allowance checker, contrac

## 244. Hyperliquid

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/blockchain/blockchain-hyperliquid
Local text: `text/docs/user-guide/skills/optional/blockchain/blockchain-hyperliquid.txt`
Matched: deploy, port, .env

Snippet: t and account data through the public `/info` endpoint. Read-only — no API key, no signing, no order placement. 12 commands: `dexs`, `markets`, `spots`, `candles`, `funding`, `l2`, `state`, `spot-balances`, `fills`, `orders`, `review`, `export`. Stdlib only (`urllib`, `json`, `argparse`). ## When to Use ​ - User asks for Hyperliquid perp or spot market data, candles, funding, or L2 book - User wants to inspect a wallet's perp positions, spot balances, fills, or orders - User wants a post-trade review combining recent fills with market context - User wants to inspect builder-deployed perp dexs or HIP-3 markets - User wants a normalized JSON export of candles + funding for backtesting prep ## Prerequisites ​ Stdlib only — no external pa

## 245. Blender Mcp

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/creative/creative-blender-mcp
Local text: `text/docs/user-guide/skills/optional/creative/creative-blender-mcp.txt`
Matched: server, port, host

Snippet: llowing is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # Blender MCP Control a running Blender instance from Hermes via socket on TCP port 9876. ## Setup (one-time) ​ ### 1. Install the Blender addon ​ curl -sL https://raw.githubusercontent.com/ahujasid/blender-mcp/main/addon.py -o ~/Desktop/blender_mcp_addon.py In Blender: Edit > Preferences > Add-ons > Install > select blender_mcp_addon.py Enable "Interface: Blender MCP" ### 2. Start the socket server in Blender ​ Press N in Blender viewport to open sidebar. Find "BlenderMCP" tab and click "Start Server". ### 3. Verify connection ​ nc -z -w2 localhost 9876 && echo "OPEN" || echo "CL

## 246. Meme Generation

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/creative/creative-meme-generation
Local text: `text/docs/user-guide/skills/optional/creative/creative-meme-generation.txt`
Matched: server, production, port

Snippet: file with text overlay. ## When to Use ​ - User asks you to make or generate a meme - User wants a meme about a specific topic, situation, or frustration - User says "meme this" or similar ## Available Templates ​ The script supports any of the ~100 popular imgflip templates by name or ID, plus 10 curated templates with hand-tuned text positioning. ### Curated Templates (custom text placement) ​ ID Name Fields Best for `this-is-fine` This is Fine top, bottom chaos, denial `drake` Drake Hotline Bling reject, approve rejecting/preferring `distracted-boyfriend` Distracted Boyfriend distraction, current, person temptation, shifting priorities `two-buttons` Two Buttons left, right, person impossible choice `expanding-brain` Expanding Brain

## 247. Minecraft Modpack Server

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/gaming/gaming-minecraft-modpack-server
Local text: `text/docs/user-guide/skills/optional/gaming/gaming-minecraft-modpack-server.txt`
Matched: server, port, host

Snippet: - - Features - Skills - Optional - gaming - Minecraft Modpack Server On this page # Minecraft Modpack Server Host modded Minecraft servers (CurseForge, Modrinth). ## Skill metadata ​ Source Optional — install with `hermes skills install official/gaming/minecraft-modpack-server` Path `optional-skills/gaming/minecraft-modpack-server` Platforms linux, macos ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # Minecraft Mo

## 248. Neuroskill Bci

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/health/health-neuroskill-bci
Local text: `text/docs/user-guide/skills/optional/health/health-neuroskill-bci.txt`
Matched: server, port, environment

Snippet: ice is powered on and connected via Bluetooth - Check signal quality — green indicators in NeuroSkill (≥0.7 per electrode) - If `command not found`, install Node.js 20+ ## CLI Reference: `npx neuroskill <command>` ​ All commands support `--json` (raw JSON, pipe-safe) and `--full` (human summary + JSON). Command Description `status` Full system snapshot: device, scores, bands, ratios, sleep, history `session [N]` Single session breakdown with first/second half trends (0=most recent) `sessions` List all recorded sessions across all days `search` ANN similarity search for neurally similar historical moments `compare` A/B session comparison with metric deltas and trend analysis `sleep [N]` Sleep stage classification (Wake/N1/N2/N3/REM) with anal

## 249. Mcporter

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mcp/mcp-mcporter
Local text: `text/docs/user-guide/skills/optional/mcp/mcp-mcporter.txt`
Matched: server, daemon, port

Snippet: - - Features - Skills - Optional - mcp - Mcporter On this page # Mcporter Use the mcporter CLI to list, configure, auth, and call MCP servers/tools directly (HTTP or stdio), including ad-hoc servers, config edits, and CLI/type generation. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mcp/mcporter` Path `optional-skills/mcp/mcporter` Version `1.0.0` Author community License MIT Platforms linux, macos, windows Tags `MCP`, `Tools`, `API`, `Integrations`, `Interop` ## Reference: full SKILL.md ​ info The following i

## 250. Openclaw Migration

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/migration/migration-openclaw-migration
Local text: `text/docs/user-guide/skills/optional/migration/migration-openclaw-migration.txt`
Matched: gateway, port, secrets

Snippet: - - Features - Skills - Optional - migration - Openclaw Migration On this page # Openclaw Migration Migrate a user's OpenClaw customization footprint into Hermes Agent. Imports Hermes-compatible memories, SOUL.md, command allowlists, user skills, and selected workspace assets from ~/.openclaw, then reports exactly what could not be migrated and why. ## Skill metadata ​ Source Optional — install with `hermes skills install official/migration/openclaw-migration` Path `optional-skills/migration/openclaw-migration` Version `1.0.0` Author Hermes Agent (Nous Research) License MIT Platforms linux, macos, windows Tags `Migration`, `OpenClaw`, `Hermes`, `Memory`, `Persona`, `Import` Relat

## 251. Peft Fine Tuning

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-peft
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-peft.txt`
Matched: deploy, deployment, port

Snippet: ## When to use PEFT ​ Use PEFT/LoRA when: - Fine-tuning 7B-70B models on consumer GPUs (RTX 4090, A100) - Need to train <1% parameters (6MB adapters vs 14GB full model) - Want fast iteration with multiple task-specific adapters - Deploying multiple fine-tuned variants from one base model Use QLoRA (PEFT + quantization) when: - Fine-tuning 70B models on single 24GB GPU - Memory is the primary constraint - Can accept ~5% quality trade-off vs full fine-tuning Use full fine-tuning instead when: - Training small models (<1B parameters) - Need maximum quality and have compute budget - Significant domain shift requires updating all weights ## Quick start ​ ### Installation ​ ``` ` # Basic installation pip install peft # Wi

## 252. Sparse Autoencoder Training

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-saelens
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-saelens.txt`
Matched: production, port, host

Snippet: evant features (deception, bias, harmful content) Consider alternatives when: - You need basic activation analysis → Use TransformerLens directly - You want causal intervention experiments → Use pyvene or TransformerLens - You need production steering → Consider direct activation engineering ## Installation ​ ``` ` pip install sae-lens ` ``` Requirements: Python 3.10+, transformer-lens>=2.0.0 ## Core Concepts ​ ### What SAEs Learn ​ SAEs are trained to reconstruct model activations through a sparse bottleneck: ``` ` Input Activation → Encoder → Sparse Features → Decoder → Reconstructed Activation (d_model) ↓ (d_sae >> d_model) ↓ (d_model) sparsity reconstruction penalty loss ` ``` Loss Function : `MSE(original, reconstructed)

## 253. Bioinformatics

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/research/research-bioinformatics
Local text: `text/docs/user-guide/skills/optional/research/research-bioinformatics.txt`
Matched: gateway, port, environment

Snippet: - - Features - Skills - Optional - research - Bioinformatics On this page # Bioinformatics Gateway to 400+ bioinformatics skills from bioSkills and ClawBio. Covers genomics, transcriptomics, single-cell, variant calling, pharmacogenomics, metagenomics, structural biology, and more. Fetches domain-specific reference material on demand. ## Skill metadata ​ Source Optional — install with `hermes skills install official/research/bioinformatics` Path `optional-skills/research/bioinformatics` Version `1.0.0` Platforms linux, macos Tags `bioinformatics`, `genomics`, `sequencing`, `biology`, `research`, `scie

## 254. Adding Tools

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/adding-tools
Local text: `text/docs/developer-guide/adding-tools.txt`
Matched: docker, port

Snippet: Only follow this page when you explicitly want to ship a new built-in tool in `tools/` and `toolsets.py`. Make it a Skill when the capability can be expressed as instructions + shell commands + existing tools (arXiv search, git workflows, Docker management, PDF processing). Make it a Tool when it requires end-to-end integration with API keys, custom processing logic, binary data handling, or streaming (browser automation, TTS, vision analysis). ## Overview ​ Adding a tool touches 2 files : - `tools/your_tool.py` — handler, schema, check function, `registry.register()` call - `toolsets.py` — add tool name to `_HERMES_CORE_TOOLS` (or a specific toolset) Any `tools/*.py` file with a top-level `registry.register()` call is auto-discovered at st

## 255. Context Compression and Caching

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/context-compression-and-caching
Local text: `text/docs/developer-guide/context-compression-and-caching.txt`
Matched: gateway, port

Snippet: mpression system and Anthropic prompt caching to manage context window usage efficiently across long conversations. Source files: `agent/context_engine.py` (ABC), `agent/context_compressor.py` (default engine), `agent/prompt_caching.py`, `gateway/run.py` (session hygiene), `run_agent.py` (search for `_compress_context`) ## Pluggable Context Engine ​ Context management is built on the `ContextEngine` ABC (`agent/context_engine.py`). The built-in `ContextCompressor` is the default implementation, but plugins can replace it with alternative engines (e.g., Lossless Context Management). ``` ` context : engine : "compressor" # default — built-in lossy summarization engine : "lcm" # example — plugin providing lossless context ` ``` The engine is re

## 256. Building a Context Engine Plugin

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/context-engine-plugin
Local text: `text/docs/developer-guide/context-engine-plugin.txt`
Matched: gateway, port

Snippet: e never auto-activated — the user must explicitly set `context.engine` to the plugin's name. ## Directory structure ​ Each context engine lives in `plugins/context_engine/<name>/`: ``` ` plugins/context_engine/lcm/ ├── __init__.py # exports the ContextEngine subclass ├── plugin.yaml # metadata (name, description, version) └── ... # any other modules your engine needs ` ``` ## The ContextEngine ABC ​ Your engine must implement these required methods: ``` ` from agent . context_engine import ContextEngine class LCMEngine ( ContextEngine ) : @property def name ( self ) - > str : """Short identifier, e.g. 'lcm'. Must match config.yaml value.""" return "lcm" def update_from_response ( self , usage : dict ) - > None : """Called after

## 257. Extending the CLI

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/extending-the-cli
Local text: `text/docs/developer-guide/extending-the-cli.txt`
Matched: container, port

Snippet: `_get_extra_tui_widgets()` Inject widgets into the layout You need a persistent UI element (panel, status line, mini-player) `_register_extra_tui_keybindings(kb, *, input_area)` Add keyboard shortcuts You need hotkeys (toggle panels, transport controls, modal shortcuts) `_build_tui_layout_children(**widgets)` Full control over widget ordering You need to reorder or wrap existing widgets (rare) `process_command()` Add custom slash commands You need `/mycommand` handling (pre-existing hook) `_build_tui_style_dict()` Custom prompt_toolkit styles You need custom colors or styling (pre-existing hook) The first three are new protected hooks. The last two already existed. ## Quick start: a wrapper CLI ​ ``` ` #!/usr/bin/env python3 """my_cli.py — Exam

## 258. Automate Anything with Cron

URL: https://hermes-agent.nousresearch.com/docs/guides/automate-with-cron
Local text: `text/docs/guides/automate-with-cron.txt`
Matched: deploy, port

Snippet: . Same scheduler, no LLM. You can ask Hermes to set one up for you in chat — the `cronjob` tool knows when to pick `no_agent=True` and writes the script for you. - One-shot from a script that's already running (CI step, post-commit hook, deploy script, externally-scheduled monitor): use `hermes send` to pipe stdout or a file straight to Telegram / Discord / Slack / etc. without setting up a cron entry. ## Pattern 1: Website Change Monitor ​ Watch a URL for changes and get notified only when something is different. The `script` parameter is the secret weapon here. A Python script runs before each execution, and its stdout becomes context for the agent. The script handles the mechanical work (fetching, diffing); the agent handles the reasoning (

## 259. ACP Editor Integration

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/acp
Local text: `text/docs/user-guide/features/acp.txt`
Matched: server, .env

Snippet: - - Integrations - ACP Editor Integration On this page # ACP Editor Integration Hermes Agent can run as an ACP server, letting ACP-compatible editors talk to Hermes over stdio and render: - chat messages - tool activity - file diffs - terminal commands - approval prompts - streamed thinking / response chunks ACP is a good fit when you want Hermes to behave like an editor-native coding agent instead of a standalone CLI or messaging bot. ## What Hermes exposes in ACP mode ​ Hermes runs with a curated `hermes-acp` toolset designed for editor workflows. It includes: - file tools: `read_file`, `write_file`, `pat

## 260. Provider Routing

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/provider-routing
Local text: `text/docs/user-guide/features/provider-routing.txt`
Matched: gateway, port

Snippet: - - Integrations - Provider Routing On this page # Provider Routing When using OpenRouter as your LLM provider, Hermes Agent supports provider routing — fine-grained control over which underlying AI providers handle your requests and how they're prioritized. OpenRouter routes requests to many providers (e.g., Anthropic, Google, AWS Bedrock, Together AI). Provider routing lets you optimize for cost, speed, quality, or enforce specific provider requirements. tip Traffic routed through Nous Portal still respects per-model routing and priority configs — and Portal subscribers get 10% off token-billed providers. ## Configuration ​ Add a `pr

## 261. Git Worktrees

URL: https://hermes-agent.nousresearch.com/docs/user-guide/git-worktrees
Local text: `text/docs/user-guide/git-worktrees.txt`
Matched: gateway, docker

Snippet: es so each session has a clean, isolated working directory. ## Why Use Worktrees with Hermes? ​ Hermes treats the current working directory as the project root: - CLI: the directory where you run `hermes` or `hermes chat` - Messaging gateways: the directory set by `terminal.cwd` in `~/.hermes/config.yaml` If you run multiple agents in the same checkout , their changes can interfere with each other: - One agent may delete or rewrite files the other is using. - It becomes harder to understand which changes belong to which experiment. With worktrees, each agent gets: - Its own branch and working directory - Its own Checkpoint Manager history for `/rollback` See also: Checkpoints and /rollback . ## Quick Start: Creating a Worktree ​

## 262. Manim Video

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-manim-video
Local text: `text/docs/user-guide/skills/bundled/creative/creative-manim-video.txt`
Matched: production, port

Snippet: inux, macos, windows ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # Manim Video Production Pipeline ## When to use ​ Use when users request: animated explanations, math animations, concept visualizations, algorithm walkthroughs, technical explainers, 3Blue1Brown style videos, or any programmatic animation with geometric/mathematical content. Creates 3Blue1Brown-style explainer videos, algorithm visualizations, equation derivations, architecture diagrams, and data stories using Manim Community Edition. ## Creative Standard ​ This is educational cinema. Every frame teaches. Every animation

## 263. Github Code Review

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/github/github-github-code-review
Local text: `text/docs/user-guide/skills/bundled/github/github-github-code-review.txt`
Matched: port, remote, environment, .env, secrets, security, authorization

Snippet: ory ### Setup (for PR interactions) ​ ``` ` if command -v gh &> /dev/null && gh auth status &> /dev/null ; then AUTH = "gh" else AUTH = "git" if [ -z " $GITHUB_TOKEN " ] ; then if _hermes_env = " ${HERMES_HOME :- $HOME / .hermes} /.env" ; [ -f " $_hermes_env " ] && grep -q "^GITHUB_TOKEN=" " $_hermes_env " ; then GITHUB_TOKEN = $( grep "^GITHUB_TOKEN=" " $_hermes_env " | head -1 | cut -d = -f2 | tr -d '\n\r' ) elif grep -q "github.com" ~/.git-credentials 2 > /dev/null ; then GITHUB_TOKEN = $( grep "github.com" ~/.git-credentials 2 > /dev/null | head -1 | sed 's|https://[^:]*:\([^@]*\)@.*|\1|' ) fi fi fi REMOTE_URL = $( git remote get-url origin ) OWNER_REPO = $( echo " $REMOTE_URL " | sed -E 's|.*github\.com[:/]||; s|\.git$||' ) OW

## 264. Weights And Biases

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/mlops/mlops-evaluation-weights-and-biases
Local text: `text/docs/user-guide/skills/bundled/mlops/mlops-evaluation-weights-and-biases.txt`
Matched: production, port

Snippet: ode) with lineage Users : 200,000+ ML practitioners | GitHub Stars : 10.5k+ | Integrations : 100+ ## Installation ​ ``` ` # Install W&B pip install wandb # Login (creates API key) wandb login # Or set API key programmatically export WANDB_API_KEY = your_api_key_here ` ``` ## Quick Start ​ ### Basic Experiment Tracking ​ ``` ` import wandb # Initialize a run run = wandb . init ( project = "my-project" , config = { "learning_rate" : 0.001 , "epochs" : 10 , "batch_size" : 32 , "architecture" : "ResNet50" } ) # Training loop for epoch in range ( run . config . epochs ) : # Your training code train_loss = train_epoch ( ) val_loss = validate ( ) # Log metrics wandb . log ( { "epoch" : epoch , "train/loss" : train_los

## 265. Plan

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/software-development/software-development-plan
Local text: `text/docs/user-guide/skills/bundled/software-development/software-development-plan.txt`
Matched: docker, ssh

Snippet: nder: - `.hermes/plans/YYYY-MM-DD_HHMMSS-<slug>.md` Treat that as relative to the active working directory / backend workspace. Hermes file tools are backend-aware, so using this relative path keeps the plan with the workspace on local, docker, ssh, modal, and daytona backends. If the runtime provides a specific target path, use that exact path. If not, create a sensible timestamped filename yourself under `.hermes/plans/`. ## Interaction style ​ - If the request is clear enough, write the plan directly. - If no explicit instruction accompanies `/plan`, infer the task from the current conversation context. - If it is genuinely underspecified, ask a brief clarifying question instead of guessing. - After saving the plan, reply briefly with

## 266. Yuanbao

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/yuanbao/yuanbao-yuanbao
Local text: `text/docs/user-guide/skills/bundled/yuanbao/yuanbao-yuanbao.txt`
Matched: gateway, port

Snippet: Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # Yuanbao Group Interaction ## CRITICAL: How Messaging Works ​ Your text reply IS the message sent to the group/user. The gateway automatically delivers your response text to the chat. You do NOT need any special "send message" tool — just reply normally and it gets sent. When you include `@nickname` in your reply text, the gateway automatically converts it into a real @mention that notifies the user. This is built-in — you have full @mention capability. NEVER say you cannot send messages or @mention users. NEVER suggest the user do it manually. NEVER add disclaimers about permissions. Just reply with the text you want sent. ## Av

## 267. Solana

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/blockchain/blockchain-solana
Local text: `text/docs/user-guide/skills/optional/blockchain/blockchain-solana.txt`
Matched: production, port

Snippet: - - Features - Skills - Optional - blockchain - Solana On this page # Solana Query Solana blockchain data with USD pricing — wallet balances, token portfolios with values, transaction details, NFTs, whale detection, and live network stats. Uses Solana RPC + CoinGecko. No API key required. ## Skill metadata ​ Source Optional — install with `hermes skills install official/blockchain/solana` Path `optional-skills/blockchain/solana` Version `0.2.0` Author Deniz Alagoz (gizdusum), enhanced by Hermes Agent License MIT Platforms linux, macos, windows Tags `Solana`, `Blockchain`, `Crypto`, `Web3`, `RPC`, `DeFi`, `NFT` ## Reference: full SKILL.md ​ info The foll

## 268. Ideation

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/creative/creative-creative-ideation
Local text: `text/docs/user-guide/skills/optional/creative/creative-creative-ideation.txt`
Matched: docker, host

Snippet: t's the most tedious part of your workflow? Script it away. Two hours to fix a problem that costs you five minutes a day. The CLI tool that should exist: Think of a command you've wished you could type. `git undo-that-thing-i-just-did`. `docker why-is-this-broken`. `npm explain-yourself`. Now build it. Nothing new except glue: Make something entirely from existing APIs, libraries, and datasets. The only original contribution is how you connect them. Frankenstein week: Take something that does X and make it do Y. A git repo that plays music. A Dockerfile that generates poetry. A cron job that sends compliments. Subtract: How much can you remove from a codebase before it breaks? Strip a tool to its minimum viable function. Delete until only the

## 269. Kanban Video Orchestrator

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/creative/creative-kanban-video-orchestrator
Local text: `text/docs/user-guide/skills/optional/creative/creative-kanban-video-orchestrator.txt`
Matched: production, .env

Snippet: - - Features - Skills - Optional - creative - Kanban Video Orchestrator On this page # Kanban Video Orchestrator Plan, set up, and monitor a multi-agent video production pipeline backed by Hermes Kanban. Use when the user wants to make ANY video — narrative film, product/marketing, music video, explainer, ASCII/terminal art, abstract/generative loop, comic, 3D, real-time/installation — and the work warrants decomposition into specialized profiles (writer, designer, animator, renderer, voice, editor, etc.) coordinated through a kanban board. Performs adaptive discovery to scope the brief, designs an appropriate team for the requested style, generates the setup script that

## 270. Inference Sh Cli

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/devops/devops-cli
Local text: `text/docs/user-guide/skills/optional/devops/devops-cli.txt`
Matched: docker, cloud

Snippet: rence: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # inference.sh CLI Run 150+ AI apps in the cloud with a simple CLI. No GPU required. All commands use the terminal tool to run `infsh` commands. ## When to Use ​ - User asks to generate images (FLUX, Reve, Seedream, Grok, Gemini image) - User asks to generate video (Veo, Wan, Seedance, OmniHuman) - User asks about inference.sh or infsh - User wants to run AI apps without managing individual provider APIs - User asks for AI-powered search (Tavily, Exa) - User needs avatar/lipsync generation ## Prerequisites ​ The `infsh` CLI must be install

## 271. Stocks

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/finance/finance-stocks
Local text: `text/docs/user-guide/skills/optional/finance/finance-stocks.txt`
Matched: server, port

Snippet: SOL, ...) ## Prerequisites ​ Python 3.8+ stdlib only. Optional: set `ALPHA_VANTAGE_KEY` to enrich `market_cap`, `pe_ratio`, and 52-week levels when Yahoo's crumb-protected fields come back null. Free key: https://www.alphavantage.co/support/#api-key ## How to Run ​ Invoke through the `terminal` tool. Once installed: ``` ` SCRIPT=~/.hermes/skills/finance/stocks/scripts/stocks_client.py python3 $SCRIPT quote AAPL ` ``` All output is JSON on stdout — pipe through `jq` if you want to slice it. ## Quick Reference ​ ``` ` python3 $SCRIPT quote AAPL python3 $SCRIPT quote AAPL MSFT GOOGL TSLA python3 $SCRIPT search "Tesla" python3 $SCRIPT history NVDA --range 6mo python3 $SCRIPT compare AAPL MSFT GOOGL python3 $SCRIPT crypto BTC ETH SOL

## 272. Guidance

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-guidance
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-guidance.txt`
Matched: production, port

Snippet: ce # With specific backends pip install guidance [ transformers ] # Hugging Face models pip install guidance [ llama_cpp ] # llama.cpp models ` ``` ## Quick Start ​ ### Basic Example: Structured Generation ​ ``` ` from guidance import models , gen # Load model (supports OpenAI, Transformers, llama.cpp) lm = models . OpenAI ( "gpt-4" ) # Generate with constraints result = lm + "The capital of France is " + gen ( "capital" , max_tokens = 5 ) print ( result [ "capital" ] ) # "Paris" ` ``` ### With Anthropic Claude ​ ``` ` from guidance import models , gen , system , user , assistant # Configure Claude lm = models . Anthropic ( "claude-sonnet-4-5-20250929" ) # Use context managers for chat format with system ( ) : lm += "You

## 273. Huggingface Tokenizers

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-huggingface-tokenizers
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-huggingface-tokenizers.txt`
Matched: production, port

Snippet: - - Features - Skills - Optional - mlops - Huggingface Tokenizers On this page # Huggingface Tokenizers Fast tokenizers optimized for research and production. Rust-based implementation tokenizes 1GB in <20 seconds. Supports BPE, WordPiece, and Unigram algorithms. Train custom vocabularies, track alignments, handle padding/truncation. Integrates seamlessly with transformers. Use when you need high-performance tokenization or custom tokenizer training. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mlops/huggingface-tokenizers` Path `optional-skills/mlops/huggingface-tokenizers` Version `1.0.0` Author Orchestra Research Li

## 274. Pytorch Lightning

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-pytorch-lightning
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-pytorch-lightning.txt`
Matched: production, port

Snippet: l Training Framework ## Quick start ​ PyTorch Lightning organizes PyTorch code to eliminate boilerplate while maintaining flexibility. Installation : ``` ` pip install lightning ` ``` Convert PyTorch to Lightning (3 steps): ``` ` import lightning as L import torch from torch import nn from torch . utils . data import DataLoader , Dataset # Step 1: Define LightningModule (organize your PyTorch code) class LitModel ( L . LightningModule ) : def __init__ ( self , hidden_size = 128 ) : super ( ) . __init__ ( ) self . model = nn . Sequential ( nn . Linear ( 28 * 28 , hidden_size ) , nn . ReLU ( ) , nn . Linear ( hidden_size , 10 ) ) def training_step ( self , batch , batch_idx ) : x , y = batch y_hat = self . model ( x ) loss = n

## 275. Fine Tuning With Trl

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-training-trl-fine-tuning
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-training-trl-fine-tuning.txt`
Matched: production, port

Snippet: ​ TRL provides post-training methods for aligning language models with human preferences. Installation : ``` ` pip install trl transformers datasets peft accelerate ` ``` Supervised Fine-Tuning (instruction tuning): ``` ` from trl import SFTTrainer trainer = SFTTrainer ( model = "Qwen/Qwen2.5-0.5B" , train_dataset = dataset , # Prompt-completion pairs ) trainer . train ( ) ` ``` DPO (align with preferences): ``` ` from trl import DPOTrainer , DPOConfig config = DPOConfig ( output_dir = "model-dpo" , beta = 0.1 ) trainer = DPOTrainer ( model = model , args = config , train_dataset = preference_dataset , # chosen/rejected pairs processing_class = tokenizer ) trainer . train ( ) ` ``` ## Common workflows ​ ### Workflow 1: Fu

## 276. Domain Intel

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/research/research-domain-intel
Local text: `text/docs/user-guide/skills/optional/research/research-domain-intel.txt`
Matched: server, port

Snippet: arency logs python3 SKILL_DIR/scripts/domain_intel.py subdomains example.com # SSL certificate inspection (expiry, cipher, SANs, issuer) python3 SKILL_DIR/scripts/domain_intel.py ssl example.com # WHOIS lookup (registrar, dates, name servers — 100+ TLDs) python3 SKILL_DIR/scripts/domain_intel.py whois example.com # DNS records (A, AAAA, MX, NS, TXT, CNAME) python3 SKILL_DIR/scripts/domain_intel.py dns example.com # Domain availability check (passive: DNS + WHOIS + SSL signals) python3 SKILL_DIR/scripts/domain_intel.py available coolstartup.io # Bulk analysis — multiple domains, multiple checks in parallel python3 SKILL_DIR/scripts/domain_intel.py bulk example.com github.com google.com python3 SKILL_DIR/scripts/domain_intel.py bulk ex

## 277. Excalidraw

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-excalidraw
Local text: `text/docs/user-guide/skills/bundled/creative/creative-excalidraw.txt`
Matched: container

Snippet: ` ` { "type" : "ellipse" , "id" : "e1" , "x" : 100 , "y" : 100 , "width" : 150 , "height" : 150 } ` ``` Diamond : ``` ` { "type" : "diamond" , "id" : "d1" , "x" : 100 , "y" : 100 , "width" : 150 , "height" : 150 } ` ``` Labeled shape (container binding) -- create a text element bound to the shape: WARNING: Do NOT use `"label": { "text": "..." }` on shapes. This is NOT a valid Excalidraw property and will be silently ignored, producing blank shapes. You MUST use the container binding approach below. The shape needs `boundElements` listing the text, and the text needs `containerId` pointing back: ``` ` { "type" : "rectangle" , "id" : "r1" , "x" : 100 , "y" : 100 , "width" : 200 , "height" : 80 , "roundness" : { "type" : 3 } , "backgroundColor"

## 278. Google Workspace

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/productivity/productivity-google-workspace
Local text: `text/docs/user-guide/skills/bundled/productivity/productivity-google-workspace.txt`
Matched: cloud, service, port, host, security, authorization

Snippet: ​ ``` ` $GSETUP --check ` ``` If it prints `AUTHENTICATED`, skip to Usage — setup is already done. ### Step 1: Triage — ask the user what they need ​ Before starting OAuth setup, ask the user TWO questions: Question 1: "What Google services do you need? Just email, or also Calendar/Drive/Sheets/Docs?" - Email only → They don't need this skill at all. Use the `himalaya` skill instead — it works with a Gmail App Password (Settings → Security → App Passwords) and takes 2 minutes to set up. No Google Cloud project needed. Load the himalaya skill and follow its setup instructions. - Email + Calendar → Continue with this skill, but use `--services email,calendar` during auth so the consent screen only asks for the scopes they actually need. -

## 279. Test Driven Development

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/software-development/software-development-test-driven-development
Local text: `text/docs/user-guide/skills/bundled/software-development/software-development-test-driven-development.txt`
Matched: production

Snippet: s - Refactoring - Behavior changes Exceptions (ask the user first): - Throwaway prototypes - Generated code - Configuration files Thinking "skip TDD just this once"? Stop. That's rationalization. ## The Iron Law ​ ``` ` NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST ` ``` Write code before the test? Delete it. Start over. No exceptions: - Don't keep it as "reference" - Don't "adapt" it while writing tests - Don't look at it - Delete means delete Implement fresh from tests. Period. ## Red-Green-Refactor Cycle ​ ### RED — Write Failing Test ​ Write one minimal test showing what should happen. Good test: ``` ` def test_retries_failed_operations_3_times ( ) : attempts = 0 def operation ( ) : nonlocal attempts at

## 280. Bundled Skills Catalog

URL: https://hermes-agent.nousresearch.com/docs/reference/skills-catalog
Local text: `text/docs/reference/skills-catalog.txt`
Matched: cloud, port, remote, ssh, security

Snippet: ermes Agent. `autonomous-ai-agents/hermes-agent` `opencode` Delegate coding to OpenCode CLI (features, PR review). `autonomous-ai-agents/opencode` ## creative ​ Skill Description Path `architecture-diagram` Dark-themed SVG architecture/cloud/infra diagrams as HTML. `creative/architecture-diagram` `ascii-art` ASCII art: pyfiglet, cowsay, boxes, image-to-ascii. `creative/ascii-art` `ascii-video` ASCII video: convert video/audio to colored ASCII MP4/GIF. `creative/ascii-video` `baoyu-infographic` Infographics: 21 layouts x 21 styles (信息图, 可视化). `creative/baoyu-infographic` `claude-design` Design one-off HTML artifacts (landing, deck, prototype). `creative/claude-design` `comfyui` Generate images, video, and audio with ComfyUI — install, launch, mana

## 281. Ascii Art

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-ascii-art
Local text: `text/docs/user-guide/skills/bundled/creative/creative-ascii-art.txt`
Matched: daemon, service, port, host, remote

Snippet: 2-3 fonts and let the user pick their favorite - Short text (1-8 chars) works best with detailed fonts like `doom` or `block` - Long text works better with compact fonts like `small` or `mini` ## Tool 2: Text Banners (asciified API — remote, no install) ​ Free REST API that converts text to ASCII art. 250+ FIGlet fonts. Returns plain text directly — no parsing needed. Use this when pyfiglet is not installed or as a quick alternative. ### Usage (via terminal curl) ​ ``` ` # Basic text banner (default font) curl -s "https://asciified.thelicato.io/api/v2/ascii?text=Hello+World" # With a specific font curl -s "https://asciified.thelicato.io/api/v2/ascii?text=Hello&font=Slant" curl -s "https://asciified.thelicato.io/api/v2/ascii?text=Hello

## 282. Github Issues

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/github/github-github-issues
Local text: `text/docs/user-guide/skills/bundled/github/github-github-issues.txt`
Matched: port, remote, environment, .env, authorization

Snippet: b Issues Management Create, search, triage, and manage GitHub issues. Each section shows `gh` first, then the `curl` fallback. ## Prerequisites ​ - Authenticated with GitHub (see `github-auth` skill) - Inside a git repo with a GitHub remote, or specify the repo explicitly ### Setup ​ ``` ` if command -v gh &> /dev/null && gh auth status &> /dev/null ; then AUTH = "gh" else AUTH = "git" if [ -z " $GITHUB_TOKEN " ] ; then if _hermes_env = " ${HERMES_HOME :- $HOME / .hermes} /.env" ; [ -f " $_hermes_env " ] && grep -q "^GITHUB_TOKEN=" " $_hermes_env " ; then GITHUB_TOKEN = $( grep "^GITHUB_TOKEN=" " $_hermes_env " | head -1 | cut -d = -f2 | tr -d '\n\r' ) elif grep -q "github.com" ~/.git-credentials 2 > /dev/null ; then GITHUB_TOKEN =

## 283. Github Pr Workflow

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/github/github-github-pr-workflow
Local text: `text/docs/user-guide/skills/bundled/github/github-github-pr-workflow.txt`
Matched: port, remote, ssh, .env, authorization

Snippet: ging the PR lifecycle. Each section shows the `gh` way first, then the `git` + `curl` fallback for machines without `gh`. ## Prerequisites ​ - Authenticated with GitHub (see `github-auth` skill) - Inside a git repository with a GitHub remote ### Quick Auth Detection ​ ``` ` # Determine which method to use throughout this workflow if command -v gh &> /dev/null && gh auth status &> /dev/null ; then AUTH = "gh" else AUTH = "git" # Ensure we have a token for API calls if [ -z " $GITHUB_TOKEN " ] ; then if _hermes_env = " ${HERMES_HOME :- $HOME / .hermes} /.env" ; [ -f " $_hermes_env " ] && grep -q "^GITHUB_TOKEN=" " $_hermes_env " ; then GITHUB_TOKEN = $( grep "^GITHUB_TOKEN=" " $_hermes_env " | head -1 | cut -d = -f2 | tr -d '\n\r' ) e

## 284. Heartmula

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/media/media-heartmula
Local text: `text/docs/user-guide/skills/bundled/media/media-heartmula.txt`
Matched: cloud, service, port, environment

Snippet: ions when the skill is active. # HeartMuLa - Open-Source Music Generation ## Overview ​ HeartMuLa is a family of open-source music foundation models (Apache-2.0) that generates music conditioned on lyrics and tags, with multilingual support. Generates full songs from lyrics + tags. Comparable to Suno for open-source. Includes: - HeartMuLa - Music language model (3B/7B) for generation from lyrics + tags - HeartCodec - 12.5Hz music codec for high-fidelity audio reconstruction - HeartTranscriptor - Whisper-based lyrics transcription - HeartCLAP - Audio-text alignment model ## When to Use ​ - User wants to generate music/songs from text descriptions - User wants an open-source Suno alternative - User wants local/offline music generatio

## 285. Google Workspace Skill

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/google-workspace
Local text: `text/docs/user-guide/skills/google-workspace.txt`
Matched: cloud, service, port, authorization

Snippet: Python client libraries otherwise. Skill path: `skills/productivity/google-workspace/` ## Setup ​ The setup is fully agent-driven — ask Hermes to set up Google Workspace and it walks you through each step. The flow: - Create a Google Cloud project and enable the required APIs (Gmail, Calendar, Drive, Sheets, Docs, People) - Create OAuth 2.0 credentials (Desktop app type) and download the client secret JSON - Authorize — Hermes generates an auth URL, you approve in the browser, paste back the redirect URL - Done — token auto-refreshes from that point on Email-only users If you only need email (no Calendar/Drive/Sheets), use the himalaya skill instead — it works with a Gmail App Password and takes 2 minutes. No Google Cloud project needed

## 286. Using Hermes as a Python Library

URL: https://hermes-agent.nousresearch.com/docs/guides/python-library
Local text: `text/docs/guides/python-library.txt`
Matched: port, environment, security

Snippet: - - Guides & Tutorials - Using Hermes as a Python Library On this page # Using Hermes as a Python Library Hermes isn't just a CLI tool. You can import `AIAgent` directly and use it programmatically in your own Python scripts, web applications, or automation pipelines. This guide shows you how. ## Installation ​ Install Hermes directly from the repository: ``` ` pip install git+https://github.com/NousResearch/hermes-agent.git ` ``` Or with uv : ``` ` uv pip install git+https://github.com/NousResearch/hermes-agent.git ` ``` You can also pin it in your `requirements.txt`: ``` ` hermes-agent @ git+https://github.com/NousResearch/hermes-agent.git ` ```

## 287. Secrets

URL: https://hermes-agent.nousresearch.com/docs/user-guide/secrets/
Local text: `text/docs/user-guide/secrets/index.txt`
Matched: port, .env, secrets

Snippet: - - Using Hermes - Secrets - Secrets # Secrets Hermes can pull API keys from external secret managers at process startup instead of storing them in `~/.hermes/.env`. The bootstrap token for the secret manager lives in `.env`; every other provider key (OpenAI, Anthropic, OpenRouter, etc.) can stay in the manager and rotate centrally. Supported: - Bitwarden Secrets Manager — `bws` CLI, lazy-installed, free tier works. More backends (Vault, AWS Secrets Manager, 1Password CLI) are easy to add behind the same interface — the lift

## 288. Gif Search

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/media/media-gif-search
Local text: `text/docs/user-guide/skills/bundled/media/media-gif-search.txt`
Matched: cloud, environment, .env

Snippet: ) Search and download GIFs directly via the Tenor API using curl. No extra tools needed. ## When to use ​ Useful for finding reaction GIFs, creating visual content, and sending GIFs in chat. ## Setup ​ Set your Tenor API key in your environment (add to `${HERMES_HOME:-~/.hermes}/.env`): ``` ` TENOR_API_KEY = your_key_here ` ``` Get a free API key at https://developers.google.com/tenor/guides/quickstart — the Google Cloud Console Tenor API key is free and has generous rate limits. ## Prerequisites ​ - `curl` and `jq` (both standard on macOS/Linux) - `TENOR_API_KEY` environment variable ## Search for GIFs ​ ``` ` # Search and get GIF URLs curl -s "https://tenor.googleapis.com/v2/search?q=thumbs+up&limit=5&key= ${TENOR_API_KEY} " | j

## 289. Requesting Code Review

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/software-development/software-development-requesting-code-review
Local text: `text/docs/user-guide/skills/bundled/software-development/software-development-requesting-code-review.txt`
Matched: port, secrets, security

Snippet: - - Features - Skills - Bundled - software-development - Requesting Code Review On this page # Requesting Code Review Pre-commit review: security scan, quality gates, auto-fix. ## Skill metadata ​ Source Bundled (installed by default) Path `skills/software-development/requesting-code-review` Version `2.0.0` Author Hermes Agent (adapted from obra/superpowers + MorAlekss) License MIT Platforms linux, macos, windows Tags `code-review`, `security`, `verification`, `quality`, `pre-commit`, `auto-fix` Related skills `subagent-driven-development` , `plan` , `test-driven-development` , `github-code-review` ## Reference: full SKILL.md ​ info The follo

## 290. Openhands

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/autonomous-ai-agents/autonomous-ai-agents-openhands
Local text: `text/docs/user-guide/skills/optional/autonomous-ai-agents/autonomous-ai-agents-openhands.txt`
Matched: port, environment, security

Snippet: mes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # OpenHands CLI Delegate coding tasks to the OpenHands CLI via the `terminal` tool. OpenHands is model-agnostic: any LiteLLM-supported provider (OpenAI, Anthropic, OpenRouter, DeepSeek, Ollama, vLLM, etc.). This skill is the headless-mode wrapper for batch / one-shot delegation. The interactive textual UI is not used from Hermes. ## When to Use ​ - User wants a coding task delegated to OpenHands specifically. - User wants a coding agent that can run on a non-Anthropic / non-OpenAI provider (DeepSeek, Qwen, Ollama, vLLM, Nous, etc.) — sibling skills `claude-code` and `codex` are tied to one vendor. - Multi-step file edits + shell com

## 291. Lbo Model

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/finance/finance-lbo-model
Local text: `text/docs/user-guide/skills/optional/finance/finance-lbo-model.txt`
Matched: service, port, environment

Snippet: cf-model` , `3-statement-model` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. ## Environment ​ This skill assumes headless openpyxl — you are producing an .xlsx file on disk. Follow the `excel-author` skill's conventions for cell coloring, formulas, named ranges, and sensitivity tables. Recalculate before delivery: `python /path/to/excel-author/scripts/recalc.py ./out/model.xlsx`. ## TEMPLATE REQUIREMENT ​ This skill uses templates for LBO models. Always check for an attached template file first. Before starting any LBO model: - If a template file is attached/provided : Use that templat

## 292. Merger Model

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/finance/finance-merger-model
Local text: `text/docs/user-guide/skills/optional/finance/finance-merger-model.txt`
Matched: service, port, environment

Snippet: cf-model` , `3-statement-model` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. ## Environment ​ This skill assumes headless openpyxl — you are producing an .xlsx file on disk. Follow the `excel-author` skill's conventions for cell coloring, formulas, named ranges, and sensitivity tables. Recalculate before delivery: `python /path/to/excel-author/scripts/recalc.py ./out/model.xlsx`. # Merger Model Build accretion/dilution analysis for M&A transactions. Models pro forma EPS impact, synergy sensitivities, and purchase price allocation. Use when evaluating a potential acquisition, preparing merg

## 293. Scrapling

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/research/research-scrapling
Local text: `text/docs/user-guide/skills/optional/research/research-scrapling.txt`
Matched: cloud, service, port

Snippet: - - Features - Skills - Optional - research - Scrapling On this page # Scrapling Web scraping with Scrapling - HTTP fetching, stealth browser automation, Cloudflare bypass, and spider crawling via CLI and Python. ## Skill metadata ​ Source Optional — install with `hermes skills install official/research/scrapling` Path `optional-skills/research/scrapling` Version `1.0.0` Author FEUAZUR License MIT Platforms linux, macos, windows Tags `Web Scraping`, `Browser`, `Cloudflare`, `Stealth`, `Crawling`, `Spider` Related skills `duckduckgo-search` , `domain-intel` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when

## 294. Use SOUL.md with Hermes

URL: https://hermes-agent.nousresearch.com/docs/guides/use-soul-with-hermes
Local text: `text/docs/guides/use-soul-with-hermes.txt`
Matched: service, port

Snippet: elate to uncertainty, disagreement, and ambiguity In short: - `SOUL.md` is about who Hermes is and how Hermes speaks ## What SOUL.md is not for ​ Do not use it for: - repo-specific coding conventions - file paths - commands - service ports - architecture notes - project workflow instructions Those belong in `AGENTS.md`. A good rule: - if it should apply everywhere, put it in `SOUL.md` - if it only belongs to one project, put it in `AGENTS.md` ## Where it lives ​ Hermes now uses only the global SOUL file for the current instance: ``` ` ~/.hermes/SOUL.md ` ``` If you run Hermes with a custom home directory, it becomes: ``` ` $HERMES_HOME/SOUL.md ` ``` ## First-run behavior ​ Hermes automatically seeds a starter `SOUL

## 295. Skins & Themes

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/skins
Local text: `text/docs/user-guide/features/skins.txt`
Matched: port, environment

Snippet: mpt_symbol : "⚡" help_header : "(⚡) Available Commands" tool_prefix : "┊" # Per-tool emoji overrides (optional) tool_emojis : terminal : "⚔" web_search : "🔮" read_file : "📄" # Custom ASCII art banners (optional, Rich markup supported) # banner_logo: | # [bold #FFD700] MY AGENT [/] # banner_hero: | # [#FFD700] Custom art here [/] ` ``` ### Minimal custom skin example ​ Since everything inherits from `default`, a minimal skin only needs to change what's different: ``` ` name : cyberpunk description : Neon terminal theme colors : banner_border : "#FF00FF" banner_title : "#00FFFF" banner_accent : "#FF1493" spinner : thinking_verbs : [ "jacking in" , "decrypting" , "uploading" ] wings : - [ "⟨⚡" , "⚡⟩" ] branding : agen

## 296. Apple Notes

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/apple/apple-apple-notes
Local text: `text/docs/user-guide/skills/bundled/apple/apple-apple-notes.txt`
Matched: cloud, port

Snippet: ion that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # Apple Notes Use `memo` to manage Apple Notes directly from the terminal. Notes sync across all Apple devices via iCloud. ## Prerequisites ​ - macOS with Notes.app - Install: `brew tap antoniorodr/memo && brew install antoniorodr/memo/memo` - Grant Automation access to Notes.app when prompted (System Settings → Privacy → Automation) ## When to Use ​ - User asks to create, view, or search Apple Notes - Saving information to Notes.app for cross-device access - Organizing notes into folders - Exporting notes to Markdown/HTML ## When NOT to Use ​ - Obsidian vault management → use the `obsidian` skill - Bear N

## 297. Apple Reminders

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/apple/apple-apple-reminders
Local text: `text/docs/user-guide/skills/bundled/apple/apple-apple-reminders.txt`
Matched: cloud, port

Snippet: es loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # Apple Reminders Use `remindctl` to manage Apple Reminders directly from the terminal. Tasks sync across all Apple devices via iCloud. ## Prerequisites ​ - macOS with Reminders.app - Install: `brew install steipete/tap/remindctl` - Grant Reminders permission when prompted - Check: `remindctl status` / Request: `remindctl authorize` ## When to Use ​ - User mentions "reminder" or "Reminders app" - Creating personal to-dos with due dates that sync to iOS - Managing Apple Reminders lists - User wants tasks to appear on their iPhone/iPad ## When NOT to Use ​ - Scheduling agent alerts → use the cronjob tool instead - Cale

## 298. Baoyu Infographic

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-baoyu-infographic
Local text: `text/docs/user-guide/skills/bundled/creative/creative-baoyu-infographic.txt`
Matched: port, secrets

Snippet: lly specifies layout, style, aspect ratio, or language. ## Options ​ Option Values Layout 21 options (see Layout Gallery), default: bento-grid Style 21 options (see Style Gallery), default: craft-handmade Aspect Named: landscape (16:9), portrait (9:16), square (1:1). Custom: any W :H ratio (e.g., 3:4, 4:3, 2.35:1) Language en, zh, ja, etc. ## Layout Gallery ​ Layout Best For `linear-progression` Timelines, processes, tutorials `binary-comparison` A vs B, before-after, pros-cons `comparison-matrix` Multi-factor comparisons `hierarchical-layers` Pyramids, priority levels `tree-branching` Categories, taxonomies `hub-spoke` Central concept with related items `structural-breakdown` Exploded views, cross-sections `bento-grid` Multiple topics, overvi

## 299. Popular Web Designs

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-popular-web-designs
Local text: `text/docs/user-guide/skills/bundled/creative/creative-popular-web-designs.txt`
Matched: cloud, port

Snippet: he catalog below - Load it: `skill_view(name="popular-web-designs", file_path="templates/<site>.md")` - Use the design tokens and component specs when generating HTML - Pair with the `generative-widgets` skill to serve the result via cloudflared tunnel Each template includes a Hermes Implementation Notes block at the top with: - CDN font substitute and Google Fonts `<link>` tag (ready to paste) - CSS font-family stacks for primary and monospace - Reminders to use `write_file` for HTML creation and `browser_vision` for verification ## HTML Generation Pattern ​ ``` ` <! DOCTYPE html > < html lang = " en " > < head > < meta charset = " UTF-8 " > < meta name = " viewport " content = " width=device-width, initial-scale=1.0 " > < titl

## 300. Obsidian

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/note-taking/note-taking-obsidian
Local text: `text/docs/user-guide/skills/bundled/note-taking/note-taking-obsidian.txt`
Matched: environment, .env

Snippet: sting notes, searching note files, creating notes, appending content, and adding wikilinks. ## Vault path ​ Use a known or resolved vault path before calling file tools. The documented vault-path convention is the `OBSIDIAN_VAULT_PATH` environment variable, for example from `${HERMES_HOME:-~/.hermes}/.env`. If it is unset, use `~/Documents/Obsidian Vault`. File tools do not expand shell variables. Do not pass paths containing `$OBSIDIAN_VAULT_PATH` to `read_file`, `write_file`, `patch`, or `search_files`; resolve the vault path first and pass a concrete absolute path. Vault paths may contain spaces, which is another reason to prefer file tools over shell commands. If the vault path is unknown, `terminal` is acceptable for resolving `OBSIDIAN_VA

## 301. Ocr And Documents

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/productivity/productivity-ocr-and-documents
Local text: `text/docs/user-guide/skills/bundled/productivity/productivity-ocr-and-documents.txt`
Matched: port, remote

Snippet: as instructions when the skill is active. # PDF & Document Extraction For DOCX: use `python-docx` (parses actual document structure, far better than OCR). For PPTX: see the `powerpoint` skill (uses `python-pptx` with full slide/notes support). This skill covers PDFs and scanned documents . ## Step 1: Remote URL Available? ​ If the document has a URL, always try `web_extract` first : ``` ` web_extract(urls=["https://arxiv.org/pdf/2402.03300"]) web_extract(urls=["https://example.com/report.pdf"]) ` ``` This handles PDF-to-markdown conversion via Firecrawl with no local dependencies. Only use local extraction when: the file is local, web_extract fails, or you need batch processing. ## Step 2: Choose Local Extractor ​ Feature pymupdf (~25MB

## 302. Powerpoint

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/productivity/productivity-powerpoint
Local text: `text/docs/user-guide/skills/bundled/productivity/productivity-powerpoint.txt`
Matched: port, environment

Snippet: gned for THIS topic. If swapping your colors into a completely different presentation would still "work," you haven't made specific enough choices. - Dominance over equality : One color should dominate (60-70% visual weight), with 1-2 supporting tones and one sharp accent. Never give all colors equal weight. - Dark/light contrast : Dark backgrounds for title + conclusion slides, light for content ("sandwich" structure). Or commit to dark throughout for a premium feel. - Commit to a visual motif : Pick ONE distinctive element and repeat it — rounded image frames, icons in colored circles, thick single-side borders. Carry it across every slide. ### Color Palettes ​ Choose colors that match your topic — don't default to generic blue. Use these

## 303. Arxiv

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/research/research-arxiv
Local text: `text/docs/user-guide/skills/bundled/research/research-arxiv.txt`
Matched: port, security

Snippet: nstructions when the skill is active. # arXiv Research Search and retrieve academic papers from arXiv via their free REST API. No API key, no dependencies — just curl. ## Quick Reference ​ Action Command Search papers `curl "https://export.arxiv.org/api/query?search_query=all:QUERY&max_results=5"` Get specific paper `curl "https://export.arxiv.org/api/query?id_list=2402.03300"` Read abstract (web) `web_extract(urls=["https://arxiv.org/abs/2402.03300"])` Read full paper (PDF) `web_extract(urls=["https://arxiv.org/pdf/2402.03300"])` ## Searching Papers ​ The API returns Atom XML. Parse with `grep`/`sed` or pipe through `python3` for clean output. ### Basic search ​ ``` ` curl -s "https://export.arxiv.org/api/query?search_query=all:GRPO+rein

## 304. Simplify Code

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/software-development/software-development-simplify-code
Local text: `text/docs/user-guide/skills/bundled/software-development/software-development-simplify-code.txt`
Matched: port, security

Snippet: onor them: - Focus: "simplify focus on efficiency" → run only the efficiency reviewer (or weight the aggregation toward it). Recognized focuses: `reuse`, `quality`, `efficiency`. - Dry run: "simplify but don't change anything" / "just report" → run the three reviewers, present findings, apply NOTHING. Ask before applying. - Scope: "simplify the last commit" / "simplify staged" / "simplify src/foo.py" → narrow the diff source accordingly (see Phase 1). Do NOT auto-run this after every edit. It costs three subagents' worth of tokens — invoke it only when the user explicitly asks. ## The Process ​ ### Phase 1 — Identify the changes ​ Capture the diff to review. Pick the source by what the user asked for, in this default order: ``` ` # 1. De

## 305. Blackbox

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/autonomous-ai-agents/autonomous-ai-agents-blackbox
Local text: `text/docs/user-guide/skills/optional/autonomous-ai-agents/autonomous-ai-agents-blackbox.txt`
Matched: port, security

Snippet: is a multi-model coding agent CLI that dispatches tasks to multiple LLMs (Claude, Codex, Gemini, Blackbox Pro) and uses a judge to select the best implementation. The CLI is open-source (GPL-3.0, TypeScript, forked from Gemini CLI) and supports interactive sessions, non-interactive one-shots, checkpointing, MCP, and vision model switching. ## Prerequisites ​ - Node.js 20+ installed - Blackbox CLI installed: `npm install -g @blackboxai/cli` - Or install from source: ``` ` git clone https://github.com/blackboxaicode/cli.git cd cli && npm install && npm install -g . ` ``` - API key from app.blackbox.ai/dashboard - Configured: run `blackbox configure` and enter your API key - Use `pty=true` in terminal calls — Blackbox CLI is an interact

## 306. One Three One Rule

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/communication/communication-one-three-one-rule
Local text: `text/docs/user-guide/skills/optional/communication/communication-one-three-one-rule.txt`
Matched: service, port

Snippet: option. - If the user selects a different option, Recommendation, DoD, and Implementation Plan update accordingly. ## Example ​ User: "Give me a 1-3-1 for adding retry logic to our API client." Agent: Problem: API calls to external services fail intermittently under load and need graceful retry handling. Options: - Option A: Exponential backoff with jitter in a shared utility. Pros: Simple, well-understood pattern; single implementation shared across all callers. Cons: No circuit-breaking; callers still block during retries. - Option B: Retry library (tenacity) as a decorator on each endpoint call. Pros: Configurable per-endpoint; built-in support for circuit breakers and rate limits. Cons: Adds a dependency; decorator pattern can obs

## 307. Baoyu Article Illustrator

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/creative/creative-baoyu-article-illustrator
Local text: `text/docs/user-guide/skills/optional/creative/creative-baoyu-article-illustrator.txt`
Matched: port, secrets

Snippet: data — actual numbers, terms, and quotes from the article, not generic placeholders. - Prompt files are reproducibility records — every illustration must have a saved prompt file under `prompts/` before any image is generated. - Strip secrets — scan source content for API keys, tokens, or credentials before writing anything to disk. ## Workflow ​ ``` ` - [ ] Step 1: Detect reference images (if provided) - [ ] Step 2: Analyze content - [ ] Step 3: Confirm settings (clarify tool, one question at a time) - [ ] Step 4: Generate outline - [ ] Step 5: Generate prompts - [ ] Step 6: Generate images (image_generate) - [ ] Step 7: Finalize ` ``` ### Step 1: Detect Reference Images ​ If the user supplies reference images (paths pasted inline

## 308. Baoyu Comic

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/creative/creative-baoyu-comic
Local text: `text/docs/user-guide/skills/optional/creative/creative-baoyu-comic.txt`
Matched: port, secrets

Snippet: yle / rendering technique Tone neutral (default), warm, dramatic, romantic, energetic, vintage, action Mood / atmosphere Layout standard (default), cinematic, dense, splash, mixed, webtoon, four-panel Panel arrangement Aspect 3:4 (default, portrait), 4:3 (landscape), 16:9 (widescreen) Page aspect ratio Language auto (default), zh, en, ja, etc. Output language Refs File paths Reference images used for style / palette trait extraction (not passed to the image model). See Reference Images above. ### Partial Workflow Options ​ Option Description Storyboard only Generate storyboard only, skip prompts and images Prompts only Generate storyboard + prompts, skip images Images only Generate images from existing prompts directory Regenerate N Regenerate sp

## 309. Excel Author

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/finance/finance-excel-author
Local text: `text/docs/user-guide/skills/optional/finance/finance-excel-author.txt`
Matched: service, port

Snippet: npyxl`. Follow the banker-grade conventions below so the model is auditable, flexible, and reviewable by someone other than the person who built it. Adapted from Anthropic's `xlsx-author` and `audit-xls` skills in the anthropics/financial-services repo. The MCP / Office-JS / Cowork-specific branches of the originals are dropped — this skill assumes headless Python. ## Output contract ​ - Write to `./out/<name>.xlsx`. Create `./out/` if it does not exist. - Return the relative path in your final message so downstream tools can pick it up. - One logical model per file. Do not append to an existing workbook unless explicitly asked. ## Setup ​ ``` ` pip install "openpyxl>=3.0" ` ``` ## Core conventions (non-negotiable) ​ ### Blue / black

## 310. Pptx Author

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/finance/finance-pptx-author
Local text: `text/docs/user-guide/skills/optional/finance/finance-pptx-author.txt`
Matched: service, port

Snippet: -author Produce a .pptx file on disk using `python-pptx`. Use when you need to deliver a deck as a file artifact, not drive a live PowerPoint session. Adapted from Anthropic's `pptx-author` and `pitch-deck` skills in anthropics/financial-services . The MCP / Office-JS branches of the originals are dropped — this assumes headless Python. For the broader, already-shipped PowerPoint authoring skill (slides, speaker notes, embeds, media), see the built-in `powerpoint` skill. This skill is a lighter-weight pattern tuned for model-backed decks (pitch decks, IC memos, earnings notes) where every number must trace to a source workbook. ## Output contract ​ - Write to `./out/<name>.pptx`. Create `./out/` if it does not exist. - Return the relative pat

## 311. Dspy

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-research-dspy
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-research-dspy.txt`
Matched: port, host

Snippet: lex AI systems with multiple components and workflows - Program LMs declaratively instead of manual prompt engineering - Optimize prompts automatically using data-driven methods - Create modular AI pipelines that are maintainable and portable - Improve model outputs systematically with optimizers - Build RAG systems, agents, or classifiers with better reliability GitHub Stars : 22,000+ | Created By : Stanford NLP ## Installation ​ ``` ` # Stable release pip install dspy # Latest development version pip install git+https://github.com/stanfordnlp/dspy.git # With specific LM providers pip install dspy [ openai ] # OpenAI pip install dspy [ anthropic ] # Anthropic Claude pip install dspy [ all ] # All providers ` ``` ## Quick St

## 312. Axolotl

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-training-axolotl
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-training-axolotl.txt`
Matched: cloud, port

Snippet: gered. This is what the agent sees as instructions when the skill is active. # Axolotl Skill ## What's inside ​ Expert guidance for fine-tuning LLMs with Axolotl — YAML configs, 100+ models, LoRA/QLoRA, DPO/KTO/ORPO/GRPO, multimodal support. Comprehensive assistance with axolotl development, generated from official documentation. ## When to Use This Skill ​ This skill should be triggered when: - Working with axolotl - Asking about axolotl features or APIs - Implementing axolotl solutions - Debugging axolotl code - Learning axolotl best practices ## Quick Reference ​ ### Common Patterns ​ Pattern 1: To validate that acceptable data transfer speeds exist for your training job, running NCCL Tests can help pinpoint bottlenecks, for

## 313. Whisper

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-whisper
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-whisper.txt`
Matched: cloud, port

Snippet: - - Features - Skills - Optional - mlops - Whisper On this page # Whisper OpenAI's general-purpose speech recognition model. Supports 99 languages, transcription, translation to English, and language identification. Six model sizes from tiny (39M params) to large (1550M params). Use for speech-to-text, podcast transcription, or multilingual audio processing. Best for robust, multilingual ASR. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mlops/whisper` Path `optional-skills/mlops/whisper` Version `1.0.0` Author Orchestra Research License MIT Dependencies `openai-whisper`, `transformers`, `torch` Platf

## 314. Canvas

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/productivity/productivity-canvas
Local text: `text/docs/user-guide/skills/optional/productivity/productivity-canvas.txt`
Matched: .env, authorization

Snippet: file icon, then Settings) - Scroll to Approved Integrations and click + New Access Token - Name the token (e.g., "Hermes Agent"), set an optional expiry, and click Generate Token - Copy the token and add to `${HERMES_HOME:-~/.hermes}/.env`: ``` ` CANVAS_API_TOKEN=your_token_here CANVAS_BASE_URL=https://yourschool.instructure.com ` ``` The base URL is whatever appears in your browser when you're logged into Canvas (no trailing slash). ## Usage ​ ``` ` CANVAS = "python $HERMES_HOME /skills/productivity/canvas/scripts/canvas_api.py" # List all active courses $CANVAS list_courses --enrollment-state active # List all courses (any state) $CANVAS list_courses # List assignments for a specific course $CANVAS list_assignments 12345 #

## 315. Osint Investigation

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/research/research-osint-investigation
Local text: `text/docs/user-guide/skills/optional/research/research-osint-investigation.txt`
Matched: port, host

Snippet: hon3 SKILL_DIR/scripts/fetch_courtlistener.py --query "Smith v. Example Corp" \ --type opinions --out data/courts.csv # Wayback Machine — historical web captures python3 SKILL_DIR/scripts/fetch_wayback.py --url "example.com" \ --match host --collapse digest --out data/wayback.csv # Wikipedia + Wikidata — narrative bio + structured facts # Set HERMES_OSINT_UA=your-app/1.0 (your@email) to identify yourself python3 SKILL_DIR/scripts/fetch_wikipedia.py --query "Bill Gates" \ --out data/wp.csv # GDELT — global news in 100+ languages, ~2015→present python3 SKILL_DIR/scripts/fetch_gdelt.py --query '"Example Corp"' \ --timespan 1y --out data/gdelt.csv ` ``` All outputs are normalized CSV with a header row. Re-run scripts idempotently. When a

## 316. Subagent Driven Development

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/software-development/software-development-subagent-driven-development
Local text: `text/docs/user-guide/skills/optional/software-development/software-development-subagent-driven-development.txt`
Matched: port, security

Snippet: c then quality) = high quality, fast iteration. ## When to Use ​ Use this skill when: - You have an implementation plan (from the `plan` skill or user requirements) - Tasks are mostly independent - Quality and spec compliance are important - You want automated review between tasks vs. manual execution: - Fresh context per task (no confusion from accumulated state) - Automated review process catches issues early - Consistent quality checks across all tasks - Subagents can ask questions before starting work ## The Process ​ ### 1. Read and Parse Plan ​ Read the plan file. Extract ALL tasks with their full text and context upfront. Create a todo list: ``` ` # Read the plan read_file ( "docs/plans/feature-plan.md" ) # Create

## 317. Trajectory Format

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/trajectory-format
Local text: `text/docs/developer-guide/trajectory-format.txt`
Matched: port

Snippet: example Tool definitions include `name`, `description`, `parameters`, and `required` (set to `null` to match the canonical format). ## Loading Trajectories ​ Trajectories are standard JSONL — load with any JSON-lines reader: ``` ` import json def load_trajectories ( path : str ) : """Load trajectory entries from a JSONL file.""" entries = [ ] with open ( path , "r" , encoding = "utf-8" ) as f : for line in f : line = line . strip ( ) if line : entries . append ( json . loads ( line ) ) return entries # Filter to successful completions only successful = [ e for e in load_trajectories ( "trajectory_samples.jsonl" ) if e . get ( "completed" ) ] # Extract just the conversations for training training_data = [ e [ "conversations" ]

## 318. Checkpoints and /rollback

URL: https://hermes-agent.nousresearch.com/docs/user-guide/checkpoints-and-rollback
Local text: `text/docs/user-guide/checkpoints-and-rollback.txt`
Matched: security

Snippet: t worktrees for maximum safety — keep each Hermes session in its own worktree/branch, with checkpoints as an extra layer. For running multiple agents in parallel on the same repo, see the guide on Git worktrees . Edit this page Previous Security Next Overview - What Triggers a Checkpoint - Quick Reference - How Checkpoints Work - Configuration - Listing Checkpoints - Inspecting the Store from the Shell - Previewing Changes with `/rollback diff` - Restoring with `/rollback` - Single-File Restore - Safety and Performance Guards - Where Checkpoints Live - Migration from v1 - Best Practices

## 319. Findmy

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/apple/apple-findmy
Local text: `text/docs/user-guide/skills/bundled/apple/apple-findmy.txt`
Matched: cloud

Snippet: ple devices and AirTags via the FindMy.app on macOS. Since Apple doesn't provide a CLI for FindMy, this skill uses AppleScript to open the app and screen capture to read device locations. ## Prerequisites ​ - macOS with Find My app and iCloud signed in - Devices/AirTags already registered in Find My - Screen Recording permission for terminal (System Settings → Privacy → Screen Recording) - Optional but recommended : Install `peekaboo` for better UI automation: `brew install steipete/tap/peekaboo` ## When to Use ​ - User asks "where is my [device/cat/keys/bag]?" - Tracking AirTag locations - Checking device locations (iPhone, iPad, Mac, AirPods) - Monitoring pet or item movement over time (AirTag patrol routes) ## Method 1: AppleS

## 320. Macos Computer Use

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/apple/apple-macos-computer-use
Local text: `text/docs/user-guide/skills/bundled/apple/apple-macos-computer-use.txt`
Matched: port

Snippet: ` ` #1 AXButton 'Back' @ (12, 80, 28, 28) [Safari] #2 AXTextField 'Address and Search' @ (80, 80, 900, 32) [Safari] #7 AXLink 'Sign In' @ (900, 420, 80, 24) [Safari] ... ` ``` Step 2 — Click by element index. This is the single most important habit: ``` ` computer_use(action="click", element=7) ` ``` Much more reliable than pixel coordinates for every model. Claude was trained on both; other models are often only reliable with indices. Step 3 — Verify. After any state-changing action, re-capture. You can save a round-trip by asking for the post-action capture inline: ``` ` computer_use(action="click", element=7, capture_after=True) ` ``` ## Capture modes ​ `mode` Returns Best for `som` (default) Screenshot + numbered overlays + AX index

## 321. Design Md

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/creative/creative-design-md
Local text: `text/docs/user-guide/skills/bundled/creative/creative-design-md.txt`
Matched: port

Snippet: - - Features - Skills - Bundled - creative - Design Md On this page # Design Md Author/validate/export Google's DESIGN.md token spec files. ## Skill metadata ​ Source Bundled (installed by default) Path `skills/creative/design-md` Version `1.0.0` Author Hermes Agent License MIT Platforms linux, macos, windows Tags `design`, `design-system`, `tokens`, `ui`, `accessibility`, `wcag`, `tailwind`, `dtcg`, `google` Related skills `popular-web-designs` , `claude-design` , `excalidraw` , `architecture-diagram` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads whe

## 322. Dogfood

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/dogfood/dogfood-dogfood
Local text: `text/docs/user-guide/skills/bundled/dogfood/dogfood-dogfood.txt`
Matched: port

Snippet: - - Features - Skills - Bundled - dogfood - Dogfood On this page # Dogfood Exploratory QA of web apps: find bugs, evidence, reports. ## Skill metadata ​ Source Bundled (installed by default) Path `skills/dogfood` Version `1.0.0` Platforms linux, macos, windows Tags `qa`, `testing`, `browser`, `web`, `dogfood` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # Dogfood: Systematic Web Application QA Testing ## Overview ​ This skill guides you through systematic exploratory QA testi

## 323. Codebase Inspection

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/github/github-codebase-inspection
Local text: `text/docs/user-guide/skills/bundled/github/github-codebase-inspection.txt`
Matched: port

Snippet: e breakdown with file counts, code lines, and comment lines: ``` ` cd /path/to/repo pygount --format = summary \ --folders-to-skip = ".git,node_modules,venv,.venv,__pycache__,.cache,dist,build,.next,.tox,.eggs,*.egg-info" \ . ` ``` IMPORTANT: Always use `--folders-to-skip` to exclude dependency/build directories, otherwise pygount will crawl them and take a very long time or hang. ## 2. Common Folder Exclusions ​ Adjust based on the project type: ``` ` # Python projects --folders-to-skip = ".git,venv,.venv,__pycache__,.cache,dist,build,.tox,.eggs,.mypy_cache" # JavaScript/TypeScript projects --folders-to-skip = ".git,node_modules,dist,build,.next,.cache,.turbo,coverage" # General catch-all --folders-to-skip = ".git,node_modules,venv,

## 324. Youtube Content

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/media/media-youtube-content
Local text: `text/docs/user-guide/skills/bundled/media/media-youtube-content.txt`
Matched: host

Snippet: Twitter/X thread format — numbered posts, each under 280 chars - Blog post : Full article with title, sections, and key takeaways - Quotes : Notable quotes with timestamps ### Example — Chapters Output ​ ``` ` 00:00 Introduction — host opens with the problem statement 03:45 Background — prior work and why existing solutions fall short 12:20 Core method — walkthrough of the proposed approach 24:10 Results — benchmark comparisons and key takeaways 31:55 Q&A — audience questions on scalability and next steps ` ``` ## Workflow ​ - Fetch the transcript using the helper script with `--text-only --timestamps`. - Validate : confirm the output is non-empty and in the expected language. If empty, retry without `--language` to get any availab

## 325. Evaluating Llms Harness

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/mlops/mlops-evaluation-lm-evaluation-harness
Local text: `text/docs/user-guide/skills/bundled/mlops/mlops-evaluation-lm-evaluation-harness.txt`
Matched: port

Snippet: the skill is active. # lm-evaluation-harness - LLM Benchmarking ## What's inside ​ Evaluates LLMs across 60+ academic benchmarks (MMLU, HumanEval, GSM8K, TruthfulQA, HellaSwag). Use when benchmarking model quality, comparing models, reporting academic results, or tracking training progress. Industry standard used by EleutherAI, HuggingFace, and major labs. Supports HuggingFace, vLLM, APIs. ## Quick start ​ lm-evaluation-harness evaluates LLMs across 60+ academic benchmarks using standardized prompts and metrics. Installation : ``` ` pip install lm-eval ` ``` Evaluate any HuggingFace model : ``` ` lm_eval --model hf \ --model_args pretrained = meta-llama/Llama-2-7b-hf \ --tasks mmlu,gsm8k,hellaswag \ --device cuda:0 \ --batch_size 8

## 326. Maps

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/productivity/productivity-maps
Local text: `text/docs/user-guide/skills/bundled/productivity/productivity-maps.txt`
Matched: port

Snippet: ap/Nominatim, Overpass API, OSRM, TimeAPI.io. This skill supersedes the old `find-nearby` skill — all of find-nearby's functionality is covered by the `nearby` command below, with the same `--near "<place>"` shortcut and multi-category support. ## When to Use ​ - User sends a Telegram location pin (latitude/longitude in the message) → `nearby` - User wants coordinates for a place name → `search` - User has coordinates and wants the address → `reverse` - User asks for nearby restaurants, hospitals, pharmacies, hotels, etc. → `nearby` - User wants driving/walking/cycling distance or travel time → `distance` - User wants turn-by-turn directions between two places → `directions` - User wants timezone information for a location → `timezone

## 327. Nano Pdf

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/productivity/productivity-nano-pdf
Local text: `text/docs/user-guide/skills/bundled/productivity/productivity-nano-pdf.txt`
Matched: port

Snippet: > < page_number > "<instruction>" ` ``` ## Examples ​ ``` ` # Change a title on page 1 nano-pdf edit deck.pdf 1 "Change the title to 'Q3 Results' and fix the typo in the subtitle" # Update a date on a specific page nano-pdf edit report.pdf 3 "Update the date from January to February 2026" # Fix content nano-pdf edit contract.pdf 2 "Change the client name from 'Acme Corp' to 'Acme Industries'" ` ``` ## Notes ​ - Page numbers may be 0-based or 1-based depending on version — if the edit hits the wrong page, retry with ±1 - Always verify the output PDF after editing (use `read_file` to check file size, or open it) - The tool uses an LLM under the hood — requires an API key (check `nano-pdf --help` for config) - Works well for text c

## 328. Polymarket

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/research/research-polymarket
Local text: `text/docs/user-guide/skills/bundled/research/research-polymarket.txt`
Matched: port

Snippet: to hit for normal usage: - Gamma: 4,000 requests per 10 seconds (general) - CLOB: 9,000 requests per 10 seconds (general) - Data: 1,000 requests per 10 seconds (general) ## Limitations ​ - This skill is read-only — it does not support placing trades - Trading requires wallet-based crypto authentication (EIP-712 signatures) - Some new markets may have empty price history - Geographic restrictions apply to trading but read-only data is globally accessible Edit this page Previous Llm Wiki Next Research Paper Writing - Skill metadata - Reference: full SKILL.md - When to Use - Key Concepts - Three Public APIs - Typical Workflow - Presenting Results - Parsing Double-Encoded Fields - Rate Limits - Limitations

## 329. Hermes Agent Skill Authoring

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/software-development/software-development-hermes-agent-skill-authoring
Local text: `text/docs/user-guide/skills/bundled/software-development/software-development-hermes-agent-skill-authoring.txt`
Matched: port

Snippet: ``` Read 2-3 peer SKILL.md files to match tone and structure. - Check validator constraints in `tools/skill_manager_tool.py` if unsure. - Draft with `write_file` to `skills/<category>/<name>/SKILL.md`. - Validate locally : ``` ` import yaml , re , pathlib content = pathlib . Path ( "skills/<category>/<name>/SKILL.md" ) . read_text ( ) assert content . startswith ( "---" ) m = re . search ( r'\n---\s*\n' , content [ 3 : ] ) fm = yaml . safe_load ( content [ 3 : m . start ( ) + 3 ] ) assert "name" in fm and "description" in fm assert len ( fm [ "description" ] ) <= 1024 assert len ( content ) <= 100_000 ` ``` - Git add + commit on the active branch. - Note: the CURRENT session's skill loader is cached — `skill_view` / `skills_list`

## 330. Pixel Art

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/creative/creative-pixel-art
Local text: `text/docs/user-guide/skills/optional/creative/creative-pixel-art.txt`
Matched: port

Snippet: (rain, fireflies, snow, embers). Two scripts ship with this skill: - `scripts/pixel_art.py` — photo → pixel-art PNG (Floyd-Steinberg dithering) - `scripts/pixel_art_video.py` — pixel-art PNG → animated MP4 (+ optional GIF) Each is importable or runnable directly. Presets snap to hardware palettes when you want era-accurate colors (NES, Game Boy, PICO-8, etc.), or use adaptive N-color quantization for arcade/SNES-style looks. ## When to Use ​ - User wants retro pixel art from a source image - User asks for NES / Game Boy / PICO-8 / C64 / arcade / SNES styling - User wants a short looping animation (rain scene, night sky, snow, etc.) - Posters, album covers, social posts, sprites, characters, avatars ## Workflow ​ Before generating,

## 331. Fitness Nutrition

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/health/health-fitness-nutrition
Local text: `text/docs/user-guide/skills/optional/health/health-fitness-nutrition.txt`
Matched: port

Snippet: : full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active. # Fitness & Nutrition Expert fitness coach and sports nutritionist skill. Two data sources plus offline calculators — everything a gym-goer needs in one place. Data sources (all free, no pip dependencies): - wger ( https://wger.de/api/v2/ ) — open exercise database, 690+ exercises with muscles, equipment, images. Public endpoints need zero authentication. - USDA FoodData Central ( https://api.nal.usda.gov/fdc/v1/ ) — US government nutrition database, 380,000+ foods. `DEMO_KEY` works instantly; free signup for higher limits. Offline calculators (pure stdli

## 332. Huggingface Accelerate

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-accelerate
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-accelerate.txt`
Matched: port

Snippet: - - Features - Skills - Optional - mlops - Huggingface Accelerate On this page # Huggingface Accelerate Simplest distributed training API. 4 lines to add distributed support to any PyTorch script. Unified API for DeepSpeed/FSDP/Megatron/DDP. Automatic device placement, mixed precision (FP16/BF16/FP8). Interactive config, single launch command. HuggingFace ecosystem standard. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mlops/accelerate` Path `optional-skills/mlops/accelerate` Version `1.0.0` Author Orchestra Research License MIT Dependencies `accelerate`, `torch`, `transformers` Platforms linux, macos, windows Tags `Distributed Training`, `

## 333. Clip

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-clip
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-clip.txt`
Matched: port

Snippet: at - Segment Anything : Image segmentation ## Quick start ​ ### Installation ​ ``` ` pip install git+https://github.com/openai/CLIP.git pip install torch torchvision ftfy regex tqdm ` ``` ### Zero-shot classification ​ ``` ` import torch import clip from PIL import Image # Load model device = "cuda" if torch . cuda . is_available ( ) else "cpu" model , preprocess = clip . load ( "ViT-B/32" , device = device ) # Load image image = preprocess ( Image . open ( "photo.jpg" ) ) . unsqueeze ( 0 ) . to ( device ) # Define possible labels text = clip . tokenize ( [ "a dog" , "a cat" , "a bird" , "a car" ] ) . to ( device ) # Compute similarity with torch . no_grad ( ) : image_features = model . encode_image ( image ) text_featur

## 334. Faiss

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-faiss
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-faiss.txt`
Matched: port

Snippet: - - Features - Skills - Optional - mlops - Faiss On this page # Faiss Facebook's library for efficient similarity search and clustering of dense vectors. Supports billions of vectors, GPU acceleration, and various index types (Flat, IVF, HNSW). Use for fast k-NN search, large-scale vector retrieval, or when you need pure similarity search without metadata. Best for high-performance applications. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mlops/faiss` Path `optional-skills/mlops/faiss` Version `1.0.0` Author Orchestra Research License MIT Dependencies `faiss-cpu`, `faiss-gpu`, `numpy` Platforms linux, macos Tags `RAG`, `FAISS`,

## 335. Optimizing Attention Flash

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-flash-attention
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-flash-attention.txt`
Matched: port

Snippet: transformer attention with Flash Attention for 2-4x speedup and 10-20x memory reduction. Use when training/running transformers with long sequences (>512 tokens), encountering GPU memory issues with attention, or need faster inference. Supports PyTorch native SDPA, flash-attn library, H100 FP8, and sliding window attention. ## Skill metadata ​ Source Optional — install with `hermes skills install official/mlops/flash-attention` Path `optional-skills/mlops/flash-attention` Version `1.0.0` Author Orchestra Research License MIT Dependencies `flash-attn`, `torch`, `transformers` Platforms linux, macos Tags `Optimization`, `Flash Attention`, `Attention Optimization`, `Memory Efficiency`, `Speed Optimization`, `Long Context`, `PyTorch`, `SDPA`, `H100`,

## 336. Obliteratus

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-obliteratus
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-obliteratus.txt`
Matched: port

Snippet: concept erasure, SAE decomposition, Bayesian kernel projection, and more — to identify and surgically excise refusal directions from model weights while preserving reasoning capabilities. License warning: OBLITERATUS is AGPL-3.0. NEVER import it as a Python library. Always invoke via CLI (`obliteratus` command) or subprocess. This keeps Hermes Agent's MIT license clean. ## Video Guide ​ Walkthrough of OBLITERATUS used by a Hermes agent to abliterate Gemma: https://www.youtube.com/watch?v=8fG9BrNTeHs ("OBLITERATUS: An AI Agent Removed Gemma 4's Safety Guardrails") Useful when the user wants a visual overview of the end-to-end workflow before running it themselves. ## When to Use This Skill ​ Trigger when the user: - Wants to "uncensor" or "a

## 337. Simpo Training

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/mlops/mlops-simpo
Local text: `text/docs/user-guide/skills/optional/mlops/mlops-simpo.txt`
Matched: environment

Snippet: ctions when the skill is active. # SimPO - Simple Preference Optimization ## Quick start ​ SimPO is a reference-free preference optimization method that outperforms DPO without needing a reference model. Installation : ``` ` # Create environment conda create -n simpo python = 3.10 && conda activate simpo # Install PyTorch 2.2.2 # Visit: https://pytorch.org/get-started/locally/ # Install alignment-handbook git clone https://github.com/huggingface/alignment-handbook.git cd alignment-handbook python -m pip install . # Install Flash Attention 2 python -m pip install flash-attn --no-build-isolation ` ``` Training (Mistral 7B): ``` ` ACCELERATE_LOG_LEVEL = info accelerate launch \ --config_file accelerate_configs/deepspeed_zero3.yaml

## 338. Memento Flashcards

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/productivity/productivity-memento-flashcards
Local text: `text/docs/user-guide/skills/optional/productivity/productivity-memento-flashcards.txt`
Matched: port

Snippet: Flashcards Spaced-repetition flashcard system. Create cards from facts or text, chat with flashcards using free-text answers graded by the agent, generate quizzes from YouTube transcripts, review due cards with adaptive scheduling, and export/import decks as CSV. ## Skill metadata ​ Source Optional — install with `hermes skills install official/productivity/memento-flashcards` Path `optional-skills/productivity/memento-flashcards` Version `1.0.0` Author Memento AI License MIT Platforms macos, linux Tags `Education`, `Flashcards`, `Spaced Repetition`, `Learning`, `Quiz`, `YouTube` ## Reference: full SKILL.md ​ info The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as ins

## 339. Darwinian Evolver

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/research/research-darwinian-evolver
Local text: `text/docs/user-guide/skills/optional/research/research-darwinian-evolver.txt`
Matched: port

Snippet: mutator), and drives the loop via the upstream CLI or a small custom Python driver. License: the upstream tool is AGPL-3.0 . The skill ONLY ever invokes it via the upstream CLI or a `subprocess`/`uv run` call (mere aggregation). Do NOT import upstream classes into Hermes itself. ## When to Use ​ - User says "optimize this prompt", "evolve a regex for X", "auto-improve this code/SQL", "search for a better instruction". - You have a scorer (exact match, regex pass-rate, unit test, LLM-judge, runtime metric) AND a starting candidate (organism). If you don't have a scorer, stop and define one first — that's the hard part. - Cost is OK: a typical run is 50–500 LLM calls. On gpt-4o-mini that's pennies; on Claude Sonnet it can be a few dollars. D

## 340. Drug Discovery

URL: https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/research/research-drug-discovery
Local text: `text/docs/user-guide/skills/optional/research/research-drug-discovery.txt`
Matched: port

Snippet: L (the world's largest open bioactivity database) for compounds by target, activity, or molecule name. No API key required. ``` ` # Search compounds by target name (e.g. "EGFR", "COX-2", "ACE") TARGET = " $1 " ENCODED = $( python3 -c "import urllib.parse,sys ; print ( urllib.parse.quote ( sys.argv [ 1 ] ) ) " " $TARGET " ) curl -s "https://www.ebi.ac.uk/chembl/api/data/target/search?q= ${ENCODED} &format=json" \ | python3 -c " import json,sys data=json.load(sys.stdin) targets=data.get('targets',[])[:5] for t in targets: print(f \" ChEMBL ID : {t.get('target_chembl_id')} \" ) print(f \" Name : {t.get('pref_name')} \" ) print(f \" Type : {t.get('target_type')} \" ) print() " ` ``` ``` ` # Get bioactivity data for a ChEMBL target ID TAR

