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

These commands need **Manage Server**, **Administrator**, or a spot on the bot's whitelist (see [Configuration](#configuration)).

| Command | What it does |
| --- | --- |
| `/role-create [ROLE_NAME]` | Creates a new role and marks it as selected. |
| `/role-add [ROLE]` | Marks an existing role as selected. |
| `/role-remove [ROLE]` | Removes a role from the selected roles. |
| `/role-list` | Lists the selected roles. |
| `/role-give [MEMBER] [ROLE]` | Gives a selected role to a member. |
| `/role-take [MEMBER] [ROLE]` | Takes a selected role from a member. |

The bot refuses roles that are `@everyone`, bot or integration roles, roles with Administrator, Manage Server, or Manage Roles permissions, and roles above the bot's or the user's highest role.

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

- [Node.js](https://nodejs.org/) 22 (the version used by the included Dockerfile)
- A Discord bot application and its token, from the [Discord Developer Portal](https://discord.com/developers/applications)
- The **Server Members Intent** enabled for the bot in the Developer Portal (the bot uses the Guilds, Guild Voice States, and Guild Members intents)

The bot needs permissions on your server to match the features you use: Manage Roles (selected roles), Kick Members and Create Invite (lottery kick), and Connect and Speak (voice and soundboard).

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

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

**Versioning:** change the version only in `package.json`. Do not change it in `package-lock.json`.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for what changed in each version.

## Security

To report a vulnerability, see [SECURITY.md](SECURITY.md).

## License

See [LICENSE.md](LICENSE.md).
