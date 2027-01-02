# Changelog

All notable changes to **Narrator** are listed here, newest first.

The format is based on [Keep a Changelog](https://keepachangelog.com/), and this project follows [Semantic Versioning](https://semver.org/).

Each version's date is the date of its last commit. Version numbers are set only in `package.json`.

## [Unreleased]

### Added
- More ignorance to files and directories in `.gitignore`.

### Changed
- Update `README.md` and `sounds/README.md`.

### Removed
- `lores/README.md` due to it's useless.

### Security
- Bump `ws` from 8.23.2 to 8.23.4 (fixes remote DoS vulnerabilities).

## [13.8.0] - 2026-12-30

### Changed
- `LORE_MAX_LANGUAGES` now applies to all lore commands (`lore`, `lore-list`, `lore-create`, `lore-remove`), in Discord and terminal. Files over the limit (alphabetical order, per server) are ignored.
- Locale strings now use double quotes instead of template literals, so `${...}` is never evaluated.

### Fixed
- Ukrainian help text: missing backticks after `/help` and `/info`.
- Ukrainian translation for the lore language limit message.

## [13.7.0] - 2026-12-29

### Security
- Roles with moderation or management permissions can no longer be selected, given or taken.
- Role commands now require both Manage Server and Manage Roles (or Administrator, or whitelist).
- `/voice-join` now requires the user to have View Channel and Connect on the target channel.
- Roles are no longer restored after `lottery-kick` when the invite can't be verified.
- The Docker container now runs as the non-root `node` user.
- Limited each server to default 10 lore language files.

## [13.6.0] - 2026-12-27

### Added
- Hiding link previews.

## [13.5.0] - 2026-12-26

### Added
- `v` before version.
- `Bot Version` in terminal `status` command.
- More `const {  } = context;` calls.
- Timestamp before `Start` and `End` - `of the session` in `run.sh`.
- In `run.sh` functions `say_muted` with gray color and `say_line` which creates a line with widths of the terminal.
- Log file protection on Windows (`icacls`) and macOS (`chflags`), in addition to Linux (`chattr`).

### Changed
- Code comments.
- Context call in `handleCommandError`.
- Formatting and whitespace cleanup.
- `[]` names in `.md` files.

### Fixed
- Terminal commands now reject extra arguments and non-numeric snippet numbers or volume levels.

### Security
- Redact the bot token and interaction/webhook tokens from console output and log files.
- Remove `DISCORD_TOKEN` from the process environment after loading, so child processes (`ffmpeg`, `ping`, `chattr`) don't inherit it.
- Role autocomplete now requires Manage Server permission or a whitelist entry.
- Soundboard autocomplete now requires a selected role.
- New files are readable only by the bot's user (Linux/macOS).

## [13.4.1] - 2026-12-21

### Added
- `CONTRIBUTORS.md`.
- `selfDead` to voice connections to make sure bot cannot listen or receive audio.

### Changed
- Text in `run.sh` from `one host` to `Starting`.
- `dirname "$0"` to `dirname "${0}"`.
- `#!/bin/bash` to `#!/usr/bin/env bash` in `.sh` scripts.

### Fixed
- Bugs in `.js` files, `run.sh`, Docker files.

## [13.4.0] - 2026-12-15

### Added
- `SECURITY.md` and `CHANGELOG.md`.
- In `run.sh` added to all '$' variables '{}' to prevent possible bugs.

### Changed
- Expanded `README.md` and the README files in `lores/` and `sounds/`.
- License in `package.json` from ISC to GPL.
- Updated `help` locales in Discord and Terminal.
- Moved `commands/helpers.js` to `lib/helpers.js`.
- In `run.sh` now it fixes vulnerabilities too.

## [13.3.0] - 2026-11-28

### Added
- Docker support (`Dockerfile`, `docker-compose.yml`) and `.gitattributes`.
- `discord-commands` terminal command to turn Discord command handling on or off. The bot now answers when commands are disabled.
- Log attribute `a` and a centered log message in `run.sh` on forced stop.
- More ANSI colors and styles in `run.sh`.

### Changed
- `/lottery-kick` now restores the user's roles when they rejoin with the invite the bot sent.
- Changed the format of the kick-restore data.
- Terminal help: the `SERVER` heading is now magenta instead of blue.

## [13.2.0] - 2026-11-23

### Added
- Exit codes (0, 42, 43, 44) for the bot process.
- Colors in terminal and Discord command output.

### Removed
- `nodemon`. `run.sh` now manages restarts itself.

### Fixed
- Bugs in `terminal.js`.
- A missing newline in `writeCenteredLog`.

## [13.1.0] - 2026-11-21

### Added
- Extension variables, and more settings that were previously hardcoded.

### Changed
- Updated autocomplete and locales.
- Moved some functions in `narrator.js`.

### Fixed
- Bugs.

### Removed
- The syntax-check workflow, which was added and removed within this version.

## [13.0.0] - 2026-11-20

### Added
- Selected Roles system with `/role-create`, `/role-add`, `/role-give`, `/role-take`, `/role-remove`, and `/role-list`, plus matching terminal commands.

### Changed
- Moved `formats.md` to `docs/formats.md`.
- Updated `README.md` files and locales.
- Made `.env` handling more reliable.

### Fixed
- Bugs.

## [12.3.0] - 2026-11-20

### Added
- Automatic rejoin of voice channels after a restart.

### Changed
- Rewrote the terminal command management.
- Added `tempCodeRunnerFile.*` to `.gitignore`, and changed `sh` to `bash`.
- Updated a link.

### Fixed
- Bugs.

## [12.2.0] - 2026-11-14

### Changed
- The terminal subcommand separator is now `&&` instead of `&`. Added a `multiArgCommands` list to avoid conflicts.
- The `reboot` terminal command now restarts the watcher script too.
- Updated `.gitignore` and several `.md` files.

## [12.1.0] - 2026-11-05

### Added
- 1 MiB size limit for lore files.

### Changed
- Updated the `ping` terminal command.

### Fixed
- Possible bugs.

## [12.0.0] - 2026-11-04

### Added
- Logging system with `logs/` and `data/` folders, a log file size limit, and a log retention period.
- `volumes.json` for saving volume settings.
- Helper functions to validate lore files and create backups.
- Handling of fatal login error codes and the `SIGUSR2` signal.

### Changed
- Size limits in `.env` are now in bytes instead of megabytes.
- Updated `.gitignore`, `nodemon.json`, and `package.json`.

### Fixed
- Bugs.

## [11.2.0] - 2026-10-30

### Changed
- Remade the `stop` command.
- Rewrote parts of the code and updated locales.
- Replaced `echo && echo` with `echo -e "\n` in `run.sh`.

### Fixed
- Terminal input.

## [11.1.1] - 2026-10-30

### Changed
- License changed from MIT to GPL (`LICENSE.md`).
- Updated `nodemon.json`.
- Renamed the `e` and `error` variables to `err`.
- Moved `lottery-kick` higher in the command list.

### Fixed
- A bug.

## [11.1.0] - 2026-10-26

### Added
- More voice and connection error handlers.
- `lores/README.md`.
- Extra checks so console input and output also work when stdin is not a terminal.

### Changed
- Remade `formats.md` and moved `lottery-kick` higher in the command list.
- Refactored `run.sh`. It now stops a previous instance and keeps its settings in `.run.conf`.
- Updated `nodemon.json` and `.gitignore`.

### Fixed
- Several bugs, including function definitions and console input and output.

## [11.0.0] - 2026-10-25

### Added
- `/lore-remove` command and terminal command.

### Changed
- Wrapped `case` blocks in `{}`.
- `run.sh` now stops other running instances.
- Updated the Ukrainian locale.

## [10.1.2] - 2026-10-25

### Added
- `removeDuplicateLoreInFiles`, which removes duplicate lore snippets automatically.

### Fixed
- Bot status. The stream URL is now used only for the `Streaming` type.

### Changed
- Updated `run.sh`.

## [10.1.1] - 2026-10-24

### Security
- Lore snippets are now saved as JSON and always handled as plain text.
- Text substituted into messages is no longer interpreted as special replacement patterns.

## [10.1.0] - 2026-10-24

### Added
- `.npmrc` to hide npm funding messages.
- More progress messages in `run.sh`, and an npm audit step.

### Changed
- Updated the help texts (`lore-list`) and moved terminal help into a `HELP_TEXT` variable.

### Fixed
- `run.sh` bugs.

## [10.0.0] - 2026-10-24

### Added
- `/lore-list` command and terminal command.
- `isAdminManageServer` permission check.

### Changed
- Updated `formats.md`.
- Removed extra `const` lines.

## [9.3.6] - 2026-10-23

### Added
- Error handlers for `voice-join`, and stricter checks in `consoleLog`.
- `setupPlayerEvents` for a more accurate `voice-state.json`.
- `[Voice]` tag in voice state log messages.
- `ffmpeg-static` install script allowed in `package.json`.

## [9.3.5] - 2026-10-22

### Added
- Fallback for the `voice-join` connection, and forced IPv4.
- More console log output.
- `nodemon.json`.

### Fixed
- `run.sh` and `helpers.js` bugs.

## [9.3.4] - 2026-10-20

### Added
- MIT license, `CONTRIBUTING.md`, and `CODE_OF_CONDUCT.md`.

### Changed
- Renamed `LICENSE` to `LICENSE.md`.
- Updated `.gitignore` and the sounds README line endings.

## [9.3.3] - 2026-10-18

### Added
- Tab autocomplete for terminal commands.

### Fixed
- Duplicate input bug.

## [9.3.2] - 2026-10-18

### Added
- Autosaving of the voice state in voice and soundboard commands.
- More console log output for soundboard commands.

### Fixed
- Discord and terminal `soundboard-stop`.

### Changed
- Updated `formats.md`. Changed line endings from CRLF to LF.

## [9.3.1] - 2026-10-17

### Added
- Saving and restoring the voice state (`saveVoiceState`, `restoreVoiceState`).
- The bot can run with several instances without error output.

### Fixed
- Soundboard bugs, terminal input, and a `rl.closed` bug.

## [9.3.0] - 2026-10-14

### Added
- Uptime in the `status` terminal command.
- A watcher for `run.sh`.

## [9.2.1] - 2026-10-03

### Changed
- `/lore` is now available on servers only.
- Replies are ephemeral when there are no lore snippets, and for more commands.

### Fixed
- Discord `voice-leave` bug.

## [9.2.0] - 2026-09-26

### Changed
- Moved functions and helpers to `commands/helpers.js`.
- Updated the `/help` text.

### Fixed
- Lore bugs.

## [9.1.1] - 2026-09-20

### Added
- Login retry logic (`loginWithRetry`).

## [9.1.0] - 2026-09-20

### Added
- `restart` terminal command.

## [9.0.2] - 2026-09-20

### Changed
- Removed unused variables.

## [9.0.1] - 2026-09-19

### Added
- Locale string for unavailable lore snippets.
- The Narrator version in `/info`.

### Changed
- The `/lore-create` success message is now ephemeral.

### Fixed
- Bugs, and the order of permission checks.

## [9.0.0] - 2026-09-18

### Added
- `/lore-create` command.

### Changed
- New lore file structure (one file per server and language).
- Reworked the terminal `lore` command and updated `run.sh`.

## [8.4.2] - 2026-09-18

### Added
- `run.sh` installs packages automatically and can initialize the project.

## [8.4.1] - 2026-09-17

### Fixed
- `nodemon` soundboard bug and the Discord `soundboard-play` command.

### Changed
- Changed line endings from CRLF to LF.

## [8.4.0] - 2026-09-17

### Added
- Application support (commands usable outside servers).

## [8.3.2] - 2026-09-17

### Changed
- Changed the version string in the status and cleaned up `package.json`.
- The version is printed to the console on startup.

## [8.3.1] - 2026-09-16

### Added
- Version number in the bot status.

## [8.3.0] - 2026-09-16

### Changed
- Split Discord and terminal commands into separate files.

## [8.2.0] - 2026-09-13

### Added
- `\n` support in the `echo` command.
- `formats.md` with command formats.

### Fixed
- Voice and soundboard commands, and locales.

## [8.1.1] - 2026-09-13

### Changed
- Updated the README and locales.

## [8.1.0] - 2026-09-13

### Added
- `echo` terminal command to send or edit a message. It is terminal-only on purpose.

## [8.0.0] - 2026-08-20

### Added
- `/soundboard-volume` command.
- `lore` and `info` terminal commands.

### Removed
- The `SOUND_VOLUME` variable from `.env`.

## [7.1.2] - 2026-08-20

### Changed
- Updated information texts.

### Fixed
- Bugs.

## [7.1.1] - 2026-08-20

### Added
- Volume variable.

## [7.1.0] - 2026-08-20

### Added
- Safe loading of locales.

### Changed
- Lore snippets moved out of the code, replaced by an `.example` file.

## [7.0.1] - 2026-08-19

### Fixed
- Locales.

## [7.0.0] - 2026-08-19

### Added
- Localization support.
- New whitelist method.

## [6.4.0] - 2026-08-19

### Added
- Option for the `voice-join` command.

## [6.3.1] - 2026-08-19

### Added
- A README for the sounds folder.

### Changed
- Sound files are no longer stored in the repository.

## [6.3.0] - 2026-08-19

### Added
- `soundboard-stop` command.

## [6.2.0] - 2026-08-19

### Added
- Option for `soundboard-play`, and more logs.

### Fixed
- A crash bug.

## [6.1.1] - 2026-08-19

### Changed
- Cleaned up the code.

## [6.1.0] - 2026-08-18

### Added
- Discord slash commands.

### Fixed
- Wrong command names.

## [6.0.0] - 2026-08-18

### Added
- `voice-join`, `voice-leave`, and `soundboard-play` terminal commands.
- `&` as a separator for several commands on one line.
- `VOICE_CHANNEL_ID` and `SOUNDBOARD_ID` variables.
- Output when a sound ends.

### Changed
- Removed the link embed from `/info`.

### Fixed
- `soundboard-play`.

## [5.0.0] - 2026-08-17

### Changed
- Moved lore snippets to a separate `lore.js` file.

## [4.1.0] - 2026-08-17

### Changed
- More settings moved to `.env`, which is now required. Create it from `.env.example`.
- Changed the link in the status.

## [4.0.0] - 2026-08-16

### Changed
- Privacy update, a new lore snippet, and a new description.

## [3.1.0] - 2026-08-16

### Added
- More lore snippets and the server count in the `status` command.

### Fixed
- `/lore` command.

## [3.0.0] - 2026-08-15

### Added
- `/help` command.

### Changed
- Kick chance in texts now comes from the configuration instead of a fixed 10%.

## [2.0.0] - 2026-08-15

### Added
- Authorized testers.

## [1.0.0] - 2026-08-15

### Added
- First public version of the Narrator Discord bot.
- README and `.gitignore`.
