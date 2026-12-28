<p align="center">
  <img src="resources/build/icon.png" alt="OrcaFleet" width="72" />
</p>

<h1 align="center">OrcaFleet</h1>

<p align="center">
  An IDE for running several coding agents at once, each in its own worktree.
</p>

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-1f6fa5?style=flat" />
  <img alt="Build" src="https://github.com/OrcaTech-team/orcafleet/actions/workflows/build-linux.yml/badge.svg" />
</p>

![Two OrcaFleet windows on Linux: three git worktrees in the sidebar with a terminal running git worktree list, and a second agent in another worktree with its file panel](docs/media/hero-devices.png)

[Watch the recording (MP4, 26 s)](docs/media/orcafleet-demo.mp4)

## What it is

A coding agent is only as useful as the workspace you put it in. OrcaFleet gives every agent its own git
worktree, its own terminal and its own branch, so you can hand three tasks to three agents in the same
repository and none of them edits over the others.

- **Parallel by default.** Each agent works on a separate worktree and branch, not a shared checkout.
- **Terminal or chat.** The same session is available as a chat view or as the raw command line.
- **Bring your own agent.** OrcaFleet launches the agent CLI you already pay for; your keys stay on your machine.
- **No account.** Nothing in the app talks to our servers, and no sign-in is required to run it.

## Where it runs

| Platform | State | What that means |
| --- | --- | --- |
| Linux | Built and tested | The build in the picture and the recording above. x64, Electron. |
| macOS | Source only, untested | The code builds from source; we have not built or run it on a Mac. |
| Windows | Source only, untested | Same as macOS. Packaging needs code signing, which we do not have. |
| Mobile | Not built | The companion app source is in `mobile/`. We have not built it, so it is not shown. |

We would rather write this table than let you find out the hard way.

## Agents it launches

OrcaFleet does not resell model access. It starts the command-line agent you already have installed and keeps
each one in its own workspace. This build knows how to launch:

Claude Code · Codex CLI · Grok Build · OpenCode · OpenCode 2 · GitHub Copilot CLI · Cursor CLI · Kimi Code ·
Qwen Code · Goose CLI · Auggie · Kilo CLI · MiMo Code · Devin CLI · CodeBuddy Code · Antigravity CLI ·
DeepSeek Harness · Hermes Agent · OMP

## What works today

- The desktop app builds from this repository and runs on Linux.
- Parallel agents in separate worktrees, with a terminal and a chat view.
- A CI build on every commit that publishes the built app as a downloadable artifact.

## What is not ready yet

- **No signed installers.** macOS and Windows packaging needs code signing, so for now you build it yourself.
- **No update server of our own.** The app does not check for updates from us.
- **No hosted service.** There is no account, no cloud sync and no dashboard to sign in to.
- **No mobile build.** The source is in the repository; we have not built or tested it.

We would rather list these than have you find them.

## Build and run from source

Node 24 and pnpm are the only requirements.

```bash
git clone https://github.com/OrcaTech-team/orcafleet
cd orcafleet
pnpm install
pnpm run build:packages
pnpm run build:cli
pnpm run build:electron-vite
pnpm exec electron .
```

The build takes a few minutes on a normal laptop and needs roughly 2 GB of free memory.

If you would rather not build it locally, the `build-linux` workflow on GitHub Actions builds every
commit on a clean Ubuntu runner and uploads the built output as an artifact.

## Where things are

| Path | What is there |
| --- | --- |
| `src/main` | Electron main process: workspaces, terminals, runtime hosts |
| `src/renderer` | The interface |
| `src/shared` | Code shared by main and renderer |
| `src/cli` | The command-line entry point |
| `mobile` | The mobile app source, not built here |
| `site` | The landing page source |
| `docs` | Notes, and the screenshots used here |

## Licence

MIT. The licence text and the original copyright notice are kept as delivered, in [LICENSE](LICENSE),
and the same notice is shown in the app's About panel.
