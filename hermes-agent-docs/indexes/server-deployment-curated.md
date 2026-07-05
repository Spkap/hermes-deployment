# Curated Hermes Server And Deployment Pages

Generated from hermes-agent-docs/manifest.json.
Pages: 29

Use this first for deployment/server work; use ../manifest.md for the full 346-page mirror.

## 1. Gateway Internals

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/gateway-internals
Local text: text/docs/developer-guide/gateway-internals.txt
Local raw: raw/docs/developer-guide/gateway-internals.html

Snippet: - - Developer Guide - Architecture - Gateway Internals On this page # Gateway Internals The messaging gateway is the long-running process that connects Hermes to 20+ external messaging platforms through a unified architecture. ## Key Files ​ File Purpose `gateway/run.py` `GatewayRunner` — main loop, slash commands, message dispatch (large file; check git for current LOC) `gateway/session.py` `SessionStore` — conversation persistence and session key construction `gateway/delivery.py` Outbound message delivery to target platforms/channels `gateway

## 2. Provider Runtime Resolution

URL: https://hermes-agent.nousresearch.com/docs/developer-guide/provider-runtime
Local text: text/docs/developer-guide/provider-runtime.txt
Local raw: raw/docs/developer-guide/provider-runtime.html

Snippet: ion On this page # Provider Runtime Resolution Hermes has a shared provider runtime resolver used across: - CLI - gateway - cron jobs - ACP - auxiliary model calls Primary implementation: - `hermes_cli/runtime_provider.py` — credential resolution, `_resolve_custom_runtime()` - `hermes_cli/auth.py` — provider registry, `resolve_provider()` - `hermes_cli/model_switch.py` — shared `/model` switch pipeline (CLI + gateway) - `agent/auxiliary_client.py` — auxiliary model routing - `providers/` — ABC + registry entry points (`ProviderProfile`, `register_provider`, `get_provider_profile`, `list_providers`) - `plugin

## 3. OAuth over SSH / Remote Hosts

URL: https://hermes-agent.nousresearch.com/docs/guides/oauth-over-ssh
Local text: text/docs/guides/oauth-over-ssh.txt
Local raw: raw/docs/guides/oauth-over-ssh.html

Snippet: Hosts On this page # OAuth over SSH / Remote Hosts Some Hermes providers — xAI Grok OAuth , Spotify , and remote MCP servers (Linear, Sentry, Atlassian, Asana, Figma, …) — use a loopback redirect OAuth flow. The auth server redirects your browser to `http://127.0.0.1:<port>/callback` so a tiny HTTP listener started by Hermes can grab the authorization code. This works perfectly when Hermes and your browser are on the same machine. It breaks the moment they aren't: your laptop's browser tries to reach `127.0.0.1` on your laptop , but the listener is bound to `127.0.0.1` on the remote server . The fix is a one-line SSH local-forw

## 4. Set Up a Team Telegram Assistant

URL: https://hermes-agent.nousresearch.com/docs/guides/team-telegram-assistant
Local text: text/docs/guides/team-telegram-assistant.txt
Local raw: raw/docs/guides/team-telegram-assistant.html

Snippet: hat: - Any authorized team member can DM for help — code reviews, research, shell commands, debugging - Runs on your server with full tool access — terminal, file editing, web search, code execution - Per-user sessions — each person gets their own conversation context - Secure by default — only approved users can interact, with two authorization methods - Scheduled tasks — daily standups, health checks, and reminders delivered to a team channel ## Prerequisites ​ Before starting, make sure you have: - Hermes Agent installed on a server or VPS (not your laptop — the bot needs to stay running). Follow the installation gu

## 5. Automated GitHub PR Comments with Webhooks

URL: https://hermes-agent.nousresearch.com/docs/guides/webhook-github-pr-review
Local text: text/docs/guides/webhook-github-pr-review.txt
Local raw: raw/docs/guides/webhook-github-pr-review.html

Snippet: - - Guides & Tutorials - GitHub PR Reviews via Webhook On this page # Automated GitHub PR Comments with Webhooks This guide walks you through connecting Hermes Agent to GitHub so it automatically fetches a pull request's diff, analyzes the code changes, and posts a comment — triggered by a webhook event with no manual prompting. When a PR is opened or updated, GitHub sends a webhook POST to your Hermes instance. Hermes runs the agent with a prompt that instructs it to retrieve the diff via the `gh` CLI, and the response is posted back to the PR thread. Wan

## 6. AI Providers

URL: https://hermes-agent.nousresearch.com/docs/integrations/providers
Local text: text/docs/integrations/providers.txt
Local raw: raw/docs/integrations/providers.html

Snippet: oud APIs like OpenRouter and Anthropic, to self-hosted endpoints like Ollama and vLLM, to advanced routing and fallback configurations. You need at least one provider configured to use Hermes. ## Inference Providers ​ You need at least one way to connect to an LLM. Use `hermes model` to switch providers and models interactively, or configure directly: Provider Setup Nous Portal `hermes model` (OAuth, subscription-based) OpenAI Codex `hermes model` (ChatGPT OAuth, uses Codex models) GitHub Copilot `hermes model` (OAuth device code flow, `COPILOT_GITHUB_TOKEN`, `GH_TOKEN`, or `gh auth token`) GitHub Copilot ACP `hermes model` (spa

## 7. Environment Variables Reference

URL: https://hermes-agent.nousresearch.com/docs/reference/environment-variables
Local text: text/docs/reference/environment-variables.txt
Local raw: raw/docs/reference/environment-variables.html

Snippet: - - Reference - Configuration Reference - Environment Variables On this page # Environment Variables Reference All variables go in `~/.hermes/.env`. You can also set them with `hermes config set VAR value`. ## LLM Providers ​ Variable Description `OPENROUTER_API_KEY` OpenRouter API key (recommended for flexibility) `OPENROUTER_BASE_URL` Override the OpenRouter-compatible base URL `HERMES_OPENROUTER_CACHE` Enable OpenRouter response caching (`1`/`true`/`yes`/`on`). Overrides `openrouter.response_cache` in config.yaml. See Re

## 8. Configuration

URL: https://hermes-agent.nousresearch.com/docs/user-guide/configuration
Local text: text/docs/user-guide/configuration.txt
Local raw: raw/docs/user-guide/configuration.html

Snippet: - - Using Hermes - Configuration On this page # Configuration All settings are stored in the `~/.hermes/` directory for easy access. Easiest path to a working `config.yaml` Run `hermes setup --portal` — one OAuth gets you a model provider and all four Tool Gateway tools without hand-editing YAML. Portal subscribers also get 10% off token-billed providers. See Nous Portal . ## Directory Structure ​ ``` ` ~/.hermes/ ├── config.yaml # Settings (model, terminal, TTS, compression, etc.) ├── .env # API keys and secrets ├── auth.j

## 9. Hermes Agent — Docker

URL: https://hermes-agent.nousresearch.com/docs/user-guide/docker
Local text: text/docs/user-guide/docker.txt
Local raw: raw/docs/user-guide/docker.html

Snippet: - - Using Hermes - Docker On this page # Hermes Agent — Docker There are two distinct ways Docker intersects with Hermes Agent: - Running Hermes IN Docker — the agent itself runs inside a container (this page's primary focus) - Docker as a terminal backend — the agent runs on your host but executes every command inside a single, persistent Docker sandbox container that survives across tool calls, `/new`, and subagents for the life of the Hermes process (see Configuration → Docker Backend ) This page covers option 1. The conta

## 10. API Server

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/api-server
Local text: text/docs/user-guide/features/api-server.txt
Local raw: raw/docs/user-guide/features/api-server.html

Snippet: - - Features - Management - API Server On this page # API Server The API server exposes hermes-agent as an OpenAI-compatible HTTP endpoint. Any frontend that speaks the OpenAI format — Open WebUI, LobeChat, LibreChat, NextChat, ChatBox, and hundreds more — can connect to hermes-agent and use it as a backend. Your agent handles requests with its full toolset (terminal, file operations, web search, memory, skills) and returns the final response. When streaming, tool progress indicators appear inline so frontends can show what the agent is doing

## 11. Extending the Dashboard

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/extending-the-dashboard
Local text: text/docs/user-guide/features/extending-the-dashboard.txt
Local raw: raw/docs/user-guide/features/extending-the-dashboard.html

Snippet: on repo — see Combined theme + plugin demo for install steps) does exactly that. ## Table of contents ​ - Themes - Quick start — your first theme - Palette, typography, layout - Layout variants - Theme assets (images as CSS vars) - Component chrome overrides - Color overrides - Raw `customCSS` - Built-in themes - Full theme YAML reference - Plugins - Quick start — your first plugin - Directory layout - Manifest reference - The Plugin SDK - Shell slots - Replacing built-in pages (`tab.override`) - Augmenting built-in pages (page-scoped slots) - Slot-only plugins (`tab.hidden`) - Backend API ro

## 12. Fallback Providers

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/fallback-providers
Local text: text/docs/user-guide/features/fallback-providers.txt
Local raw: raw/docs/user-guide/features/fallback-providers.html

Snippet: nal and work independently. ## Primary Model Fallback ​ When your main LLM provider encounters errors — rate limits, server overload, auth failures, connection drops — Hermes can automatically switch to a backup provider :model pair mid-session without losing your conversation. ### Configuration ​ The easiest path is the interactive manager: ``` ` hermes fallback ` ``` `hermes fallback` reuses the provider picker from `hermes model` — same provider list, same credential prompts, same validation. Use the subcommands `add`, `list` (alias `ls`), `remove` (alias `rm`), and `clear` to manage the chain. Changes persist under the

## 13. Provider Routing

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/provider-routing
Local text: text/docs/user-guide/features/provider-routing.txt
Local raw: raw/docs/user-guide/features/provider-routing.html

Snippet: still respects per-model routing and priority configs — and Portal subscribers get 10% off token-billed providers. ## Configuration ​ Add a `provider_routing` section to your `~/.hermes/config.yaml`: ``` ` provider_routing : sort : "price" # How to rank providers only : [ ] # Whitelist: only use these providers ignore : [ ] # Blacklist: never use these providers order : [ ] # Explicit provider priority order require_parameters : false # Only use providers that support all parameters data_collection : null # Control data collection ("allow" or "deny") ` ``` info Provider routing only applies when using OpenRouter. It has

## 14. Nous Tool Gateway

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/tool-gateway
Local text: text/docs/user-guide/features/tool-gateway.txt
Local raw: raw/docs/user-guide/features/tool-gateway.html

Snippet: - - Features - Tool Gateway On this page # Nous Tool Gateway One subscription. Every tool built in. The Tool Gateway is included with every paid Nous Portal subscription. It routes Hermes' tool calls — web search, image generation, text-to-speech, and cloud browser automation — through infrastructure Nous already runs, so you don't have to sign up with Firecrawl, FAL, OpenAI, Browser Use, or anyone else just to make your agent useful. Start or manage subscription → ## What's included ​ Tool What you get 🔍 Web search & extra

## 15. Web Dashboard

URL: https://hermes-agent.nousresearch.com/docs/user-guide/features/web-dashboard
Local text: text/docs/user-guide/features/web-dashboard.txt
Local raw: raw/docs/user-guide/features/web-dashboard.html

Snippet: al OAuth; if you also want the dashboard to talk to a real backend, `hermes setup --portal` wires up the model and tool gateway too. See Nous Portal . ## Quick Start ​ ``` ` hermes dashboard ` ``` This starts a local web server and opens `http://127.0.0.1:9119` in your browser. The dashboard runs entirely on your machine — no data leaves localhost. ### Options ​ Flag Default Description `--port` `9119` Port to run the web server on `--host` `127.0.0.1` Bind address `--no-open` — Don't auto-open the browser `--insecure` off Allow binding to non-localhost hosts ( DANGEROUS — exposes API keys on the network; pair with a firewal

## 16. Messaging Gateway

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/
Local text: text/docs/user-guide/messaging/index.txt
Local raw: raw/docs/user-guide/messaging/index.html

Snippet: - - Messaging Platforms - Messaging Gateway On this page # Messaging Gateway Chat with Hermes from Telegram, Discord, Slack, WhatsApp, Signal, SMS, Email, Home Assistant, Mattermost, Matrix, DingTalk, Feishu/Lark, WeCom, Weixin, BlueBubbles (iMessage), QQ, Yuanbao, Microsoft Teams, LINE, ntfy, or your browser. The gateway is a single background process that connects to all your configured platforms, handles sessions, runs cron jobs, and delivers voice messages. For the full voice feature set — including CLI microphone mode, spoken replies in mess

## 17. Discord Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/discord
Local text: text/docs/user-guide/messaging/discord.txt
Local raw: raw/docs/user-guide/messaging/discord.html

Snippet: etup Hermes Agent integrates with Discord as a bot, letting you chat with your AI assistant through direct messages or server channels. The bot receives your messages, processes them through the Hermes Agent pipeline (including tool use, memory, and reasoning), and responds in real time. It supports text, voice messages, file attachments, and slash commands. Before setup, here's the part most people want to know: how Hermes behaves once it's in your server. ## How Hermes Behaves ​ Context Behavior DMs Hermes responds to every message. No `@mention` needed. Each DM has its own session. Server channels By default, Hermes only res

## 18. Matrix Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/matrix
Local text: text/docs/user-guide/messaging/matrix.txt
Local raw: raw/docs/user-guide/messaging/matrix.html

Snippet: ix Setup Hermes Agent integrates with Matrix, the open, federated messaging protocol. Matrix lets you run your own homeserver or use a public one like matrix.org — either way, you keep control of your communications. The bot connects via the `mautrix` Python SDK, processes messages through the Hermes Agent pipeline (including tool use, memory, and reasoning), and responds in real time. It supports text, file attachments, images, audio, video, and optional end-to-end encryption (E2EE). Hermes works with any Matrix homeserver — Synapse, Conduit, Dendrite, or matrix.org. Before setup, here's the part most people want to know: how He

## 19. Mattermost Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/mattermost
Local text: text/docs/user-guide/messaging/mattermost.txt
Local raw: raw/docs/user-guide/messaging/mattermost.html

Snippet: most to sending your first message. ## Step 1: Enable Bot Accounts ​ Bot accounts must be enabled on your Mattermost server before you can create one. - Log in to Mattermost as a System Admin . - Go to System Console → Integrations → Bot Accounts . - Set Enable Bot Account Creation to true . - Click Save . info If you don't have System Admin access, ask your Mattermost administrator to enable bot accounts and create one for you. ## Step 2: Create a Bot Account ​ - In Mattermost, click the ☰ menu (top-left) → Integrations → Bot Accounts . - Click Add Bot Account . - Fill in the details: - Username : e.g., `hermes

## 20. Microsoft Graph Webhook Listener

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/msgraph-webhook
Local text: text/docs/user-guide/messaging/msgraph-webhook.txt
Local raw: raw/docs/user-guide/messaging/msgraph-webhook.html

Snippet: - - Messaging Platforms - Microsoft 365 - Microsoft Graph Webhook Listener On this page # Microsoft Graph Webhook Listener The `msgraph_webhook` gateway platform is an inbound event listener. It's how Hermes receives change notifications from Microsoft Graph — "a Teams meeting ended," "a new message landed in this chat," "this calendar event was updated." Different from the `teams` platform (which is a chat bot users type to) — this one is M365 telling Hermes something happened, not a person. Right now the primary consumer is the Teams meeting summary pipeline: Graph

## 21. Open WebUI Integration

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/open-webui
Local text: text/docs/user-guide/messaging/open-webui.txt
Local raw: raw/docs/user-guide/messaging/open-webui.html

Snippet: Integration Open WebUI (126k★) is the most popular self-hosted chat interface for AI. With Hermes Agent's built-in API server, you can use Open WebUI as a polished web frontend for your agent — complete with conversation management, user accounts, and a modern chat interface. ## Architecture ​ Open WebUI connects to Hermes Agent's API server just like it would connect to OpenAI. Hermes handles the requests with its full toolset — terminal, file operations, web search, memory, skills — and returns the final response. Runtime location The API server is a Hermes agent runtime , not a pure LLM proxy. For each request, Hermes create

## 22. Slack Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/slack
Local text: text/docs/user-guide/messaging/slack.txt
Local raw: raw/docs/user-guide/messaging/slack.html

Snippet: our Hermes instance doesn't need to be publicly accessible — it works behind firewalls, on your laptop, or on a private server. Classic Slack Apps Deprecated Classic Slack apps (using RTM API) were fully deprecated in March 2025 . Hermes uses the modern Bolt SDK with Socket Mode. If you have an old classic app, you must create a new one following the steps below. ## Overview ​ Component Value Library `slack-bolt` / `slack_sdk` for Python (Socket Mode) Connection WebSocket — no public URL required Auth tokens needed Bot Token (`xoxb-`) + App-Level Token (`xapp-`) User identification Slack Member IDs (e.g., `U01ABC2DEF3`) ## Ste

## 23. Microsoft Teams Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/teams
Local text: text/docs/user-guide/messaging/teams.txt
Local raw: raw/docs/user-guide/messaging/teams.html

Snippet: Hermes Agent to Microsoft Teams as a bot. Unlike Slack's Socket Mode, Teams delivers messages by calling a public HTTPS webhook , so your instance needs a publicly reachable endpoint — either a dev tunnel (local dev) or a real domain (production). Need meeting summaries from Microsoft Graph events rather than normal bot conversations? Use the dedicated setup page: Teams Meetings . Run `hermes gateway setup` and pick Microsoft Teams for a guided walk-through. ## How the Bot Responds ​ Context Behavior Personal chat (DM) Bot responds to every message. No @mention needed. Group chat Bot only responds when @mentioned. Channel Bot o

## 24. Microsoft Teams Meetings

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/teams-meetings
Local text: text/docs/user-guide/messaging/teams-meetings.txt
Local raw: raw/docs/user-guide/messaging/teams-meetings.html

Snippet: summary to downstream sinks. Prerequisites: see Microsoft Teams for the underlying bot/credential setup. Run `hermes gateway setup` and pick Teams Meetings for a guided walk-through. This page focuses on setup and enablement: - Graph credentials - webhook listener configuration - Teams delivery modes - pipeline config shape For day-2 operations, go-live checks, and the operator worksheet, use the dedicated guide: Operate the Teams Meeting Pipeline . ## What This Feature Does ​ The pipeline: - receives Microsoft Graph webhook events - resolves the meeting and prefers transcript artifacts first - falls back to rec

## 25. Telegram Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/telegram
Local text: text/docs/user-guide/messaging/telegram.txt
Local raw: raw/docs/user-guide/messaging/telegram.html

Snippet: GRAM_OBSERVE_UNMENTIONED_GROUP_MESSAGES = true ` ``` This requires Telegram to deliver ordinary group messages to the gateway, so disable BotFather privacy mode or promote the bot to group admin as described above. ## Step 4: Find Your User ID ​ Hermes Agent uses numeric Telegram user IDs to control access. Your user ID is not your username — it's a number like `123456789`. Method 1 (recommended): Message @userinfobot — it instantly replies with your user ID. Method 2: Message @get_id_bot — another reliable option. Save this number; you'll need it for the next step. ## Step 5: Configure Hermes ​ ### Option A: Interactive

## 26. Webhooks

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/webhooks
Local text: text/docs/user-guide/messaging/webhooks.txt
Local raw: raw/docs/user-guide/messaging/webhooks.html

Snippet: - - Messaging Platforms - Other - Webhooks On this page # Webhooks Receive events from external services (GitHub, GitLab, JIRA, Stripe, etc.) and trigger Hermes agent runs automatically. The webhook adapter runs an HTTP server that accepts POST requests, validates HMAC signatures, transforms payloads into agent prompts, and routes responses back to the source or to another configured platform. The agent processes the event and can respond by posting comments on PRs, sending messages to Telegram/Discord, or logging the result. ## Video Tutorial

## 27. WhatsApp Business Cloud API Setup

URL: https://hermes-agent.nousresearch.com/docs/user-guide/messaging/whatsapp-cloud
Local text: text/docs/user-guide/messaging/whatsapp-cloud.txt
Local raw: raw/docs/user-guide/messaging/whatsapp-cloud.html

Snippet: siness Cloud API Setup Hermes can connect to WhatsApp through Meta's official WhatsApp Business Cloud API. This is the production-grade path: no Node.js bridge subprocess, no QR codes, no account-ban risk. In exchange: - You need a Meta Business account (not personal WhatsApp). - The bot operates on a dedicated business phone number, not your personal number. - The Hermes gateway needs a public HTTPS URL so Meta can deliver inbound messages via webhook. - Replies more than 24 hours after the user's last message require a pre-approved template (this is Meta's "customer service window" rule, not a Hermes limit). If those co

## 28. Running Many Gateways at Once

URL: https://hermes-agent.nousresearch.com/docs/user-guide/multi-profile-gateways
Local text: text/docs/user-guide/multi-profile-gateways.txt
Local raw: raw/docs/user-guide/multi-profile-gateways.html

Snippet: - - Using Hermes - Running Many Gateways at Once On this page # Running Many Gateways at Once Operate multiple profiles — each with its own bot tokens, sessions, and memory — as managed services on a single machine. This page covers the operational concerns: starting them all together, viewing logs across profiles, preventing the host from sleeping, and recovering from common launchd/systemd quirks. If you only run one Hermes agent, you don't need this page — see Profiles for the basics. ## When to use this ​ You want this setup when you h

## 29. Security

URL: https://hermes-agent.nousresearch.com/docs/user-guide/security
Local text: text/docs/user-guide/security.txt
Local raw: raw/docs/user-guide/security.html

Snippet: - - Using Hermes - Security On this page # Security Hermes Agent is designed with a defense-in-depth security model. This page covers every security boundary — from command approval to container isolation to user authorization on messaging platforms. ## Overview ​ The security model has seven layers: - User authorization — who can talk to the agent (allowlists, DM pairing) - Dangerous command approval — human-in-the-loop for destructive operations - Container isolation — Docker/Singularity/Modal sandboxing with hardened se

