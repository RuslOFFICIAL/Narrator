# Narrator

A Discord bot for communities, with server lore, selected roles, a voice soundboard, and a "lottery kick" for the brave. It also has a built-in terminal console for the person running the bot.

Available in **English** and **Ukrainian**.

## Features

- **Lore:** Server admins write short lore snippets, and anyone can read a random one with `/lore`.
- **Selected roles:** Admins choose a set of roles the bot is allowed to manage. Those roles can be handed out and taken back with commands, with safety checks on role hierarchy and dangerous permissions.
- **Soundboard:** The bot joins a voice channel and plays `.mp3` files from the `sounds/` folder, with volume control.
- **Lottery kick:** `/lottery-kick` gives a configurable chance of being kicked. Kicked users get a one-time invite link, and their roles are restored if they rejoin with it.
- **Terminal console:** Manage the bot from the terminal where it runs (send messages, check status, restart, and more).

## Commands

### General

| Command | What it does |
| --- | --- |
| `/help` | Shows the list of commands. |
| `/info` | Explains that lore is written by server admins, not by the bot's author. |

### Lore

| Command | What it does |
| --- | --- |
| `/lore` | Tells a random lore snippet of the server. |
| `/lore-list [LANGUAGE]` | Lists the server's lore snippets (in your language, or a chosen one). |
| `/lore-create [LANGUAGE] [LORE_SNIPPET]` | Adds a lore snippet. Needs **Manage Server** or **Administrator**. |
| `/lore-remove [GUILD_ID] [LANGUAGE] [SNIPPET_NUMBER]` | Removes a lore snippet. Needs **Manage Server** or **Administrator**. |

### Selected roles

These commands need **Manage Server** and **Manage Roles**, or **Administrator**, or a spot on the bot's whitelist (see [Configuration](#configuration)).

| Command | What it does |
| --- | --- |
| `/role-create [ROLE_NAME]` | Creates a new role and marks it as selected. |
| `/role-add [ROLE]` | Marks an existing role as selected. |
| `/role-remove [ROLE]` | Removes a role from the selected roles. |
| `/role-list` | Lists the selected roles. |
| `/role-give [MEMBER] [ROLE]` | Gives a selected role to a member. |
| `/role-take [MEMBER] [ROLE]` | Takes a selected role from a member. |

The bot refuses roles that are `@everyone`, bot or integration roles, roles with administration or moderation permissions (such as Administrator, Manage Server, Manage Roles, Manage Channels, Manage Webhooks, Kick Members or Ban Members), and roles above the bot's or the user's highest role.

### Voice and soundboard

You need one of the server's selected roles to use these.

| Command | What it does |
| --- | --- |
| `/voice-join [CHANNEL]` | Joins a voice channel. |
| `/voice-leave` | Leaves the voice channel. |
| `/soundboard-play [SOUND]` | Plays a sound from the `sounds/` folder. |
| `/soundboard-stop` | Stops the current sound. |
| `/soundboard-volume [VOLUME]` | Sets the volume from 0 to 100. |

### Fun

| Command | What it does |
| --- | --- |
| `/lottery-kick` | Gives you a chance of being kicked from the server (default 10%). |

Full command formats, including the terminal console commands, are in [docs/formats.md](docs/formats.md).

## Requirements

- [Node.js](https://nodejs.org/) 22 (the version used by the included Dockerfile), or Docker
- A Discord bot application and its token, from the [Discord Developer Portal](https://discord.com/developers/applications)

## Setting up the bot on Discord

### 1. Create the application

1. Open the [Developer Portal](https://discord.com/developers/applications) and click **New Application**.
2. Go to the **Bot** tab. Click **Reset Token** and copy the token. You will put it in `.env` as `DISCORD_TOKEN`. **Never share or commit it.**

### 2. Enable the intent

On the **Bot** tab, under **Privileged Gateway Intents**, turn on:

| Intent | Needed? |
| --- | --- |
| **Server Members Intent** | **Yes.** The bot uses the Guild Members intent. Without it, login fails with a `DisallowedIntents` error. |
| Presence Intent | No |
| Message Content Intent | No. The bot only uses slash commands and never reads messages. |

The Guilds and Guild Voice States intents are not privileged, so there is nothing to enable for them.

### 3. Invite the bot to your server

Go to **OAuth2 > URL Generator** and select:

- **Scopes:** `bot` and `applications.commands`
- **Bot permissions:** see the table below

Open the generated URL and pick your server. Slash commands are registered globally on startup, so they can take a little while to appear the first time.

### Bot permissions

| Permission | Why the bot needs it |
| --- | --- |
| **View Channels** | See the channels it works in. |
| **Send Messages** | Terminal `echo` command, which posts to a channel. |
| **Send Messages in Threads** | Same as above, when the target is a thread. |
| **Embed Links** | Links inside lore snippets and replies show their previews. |
| **Attach Files** | Long `/lore-list` and `/role-list` output is sent as a `.txt` file. |
| **Read Message History** | Terminal `edit` command, which fetches a message the bot sent so it can edit it. |
| **Manage Roles** | Selected roles (`/role-give`, `/role-take`, `/role-create`). |
| **Kick Members** | `/lottery-kick`. |
| **Create Instant Invite** | `/lottery-kick`, which creates a one-time invite for the kicked user. |
| **Connect** | Joining voice channels. |
| **Speak** | Playing sounds in voice channels. |

If you don't plan to use a feature, you can leave out its permissions. For example, skip Kick Members and Create Instant Invite if you won't use `/lottery-kick`.

### 4. Check the role order

Open **Server Settings > Roles** and drag the bot's role **above** every role it should hand out. Discord only lets a bot manage roles below its own highest role, and the bot also refuses roles above it.

### 5. Channel permissions

Permissions given to the bot's role can be overridden per channel or category. If something works in one channel but not another, check that channel's permission overrides for the bot. For voice, the bot needs **Connect** and **Speak** in the specific voice channel.

## Installation

```bash
git clone https://github.com/RuslOFFICIAL/Narrator.git
cd Narrator
npm install
```

## Configuration

Copy `.env.example` to `.env` and fill it in.

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `DISCORD_TOKEN` | Your bot token. **Never share or commit this.** |
| `STATUS` | Bot presence: `online`, `idle`, `dnd`, or `invisible`. |
| `STATUS_NAME` | Text shown in the bot's activity. |
| `STATUS_TYPE` | `Playing`, `Streaming` (needs `STATUS_URL`), `Listening`, `Watching`, or `Competing`. |
| `STATUS_URL` | Twitch or YouTube URL, only for `Streaming`. |
| `KICK_CHANCE` | Chance in percent (0 to 100) for `/lottery-kick`. Default: 10. |
| `WHITELIST` | Comma-separated user IDs for whitelisted users (they can manage selected roles, and are excluded from `/lottery-kick`). |
| `AUTHORIZED_TESTERS` | Comma-separated user IDs allowed to use commands that are still being tested. |
| `LOG_MAX_SIZE_BYTES` | Maximum size of log files. |
| `LOG_RETENTION_DAYS` | How many days logs are kept. |
| `LORE_MAX_SIZE_BYTES` | Maximum size of a lore file per server and language. |
| `LORE_MAX_LANGUAGES` | Maximum number of lore languages per server (1 to 1000). Default: 10. |
| `ROLES_MAX_PER_GUILD` | Maximum number of selected roles per server. |
| `ROLES_MAX_FILE_BYTES` | Maximum size of the selected-roles file. |

## Running

With the included script (restarts the bot when it asks for a restart):

```bash
bash run.sh
```

Or directly:

```bash
node narrator.js
```

### Docker

```bash
docker compose up -d --build
```

The compose file mounts `data/`, `logs/`, `lores/`, and `sounds/`, so your data survives rebuilds. Create the `.env` file first.

## Adding sounds

Put `.mp3` files in the [sounds/](sounds/) folder. They then show up as choices for `/soundboard-play`.

## Lore

Lore snippets are stored per server and per language in the [lores/](lores/) folder. They are written by server admins using `/lore-create`, not by the bot's author.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Bot fails to start with `DisallowedIntents` | Enable the **Server Members Intent** in the Developer Portal. |
| Slash commands don't show up | Re-invite the bot with the `applications.commands` scope, and wait a few minutes. |
| "The bot needs the Manage Roles permission" | Give the bot **Manage Roles** and move its role above the roles it should manage. |
| `/lottery-kick` kicks but no invite is sent | The bot needs **Create Instant Invite** in the channel where the command was used. |
| Bot can't join a voice channel | Check **View Channel**, **Connect** and **Speak** for that voice channel. |
| Terminal `edit` says it can't find the message | The bot needs **View Channel** and **Read Message History** in that channel. |

## Contributing

See the [contributing guide](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

See the [list of contributors](CONTRIBUTORS.md) to this project.

**Versioning:** change the version only in `package.json`. Do not change it in `package-lock.json`.

## Changelog

See the [changelog](CHANGELOG.md) for what changed in each version.

## Security

To report a vulnerability, see the [security policy](SECURITY.md).

## License

See the [license](LICENSE.md). By contributing, you agree that your contributions will be licensed under the project's [license](LICENSE.md).
