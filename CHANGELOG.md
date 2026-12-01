# Changelog

## 1.4.0

### Added

- `--ca-file` and `TERMIX_CA_FILE` trust the root certificates in a PEM file, for servers that use their own CA

## 1.3.2

### Fixed

- `ssh --command` exits after the command on Windows hosts instead of hanging in PowerShell
- `exec` works on Windows hosts and other shells that are not POSIX, with Snippets 1.4.1 or later on the server

## 1.3.1

### Added

- The binaries on each release carry signed build provenance you can check with `gh attestation verify`
- `api-keys create` takes `--scope read` or `--scope full` and `--never-expires`. Termix 26.11.2 makes a new key read only for 90 days unless you ask for more
- `users list --status active|disabled|pending`, `users disable <id>` and `users enable <id>` to turn accounts off, on, or approve them (Termix 26.11.2)
- `users invites list|create|revoke` for invite links (Termix 26.11.2)
- `access-review` lists every host, folder and credential share, with `--kind`, `--user`, `--role` and `--csv` (Termix 26.11.2)

### Fixed

- Updated zod to fix a security advisory

## 1.3.0

### Added

- `termix inject <ids...> -- <command>` runs a command with credentials in its environment, never written to disk. `--mask` hides them in the output, `--names` adds variables named after the credential
- `termix ops` (or `termix actions`) lists, describes and runs the actions plugins offer, on one host or many, with dry runs, run history, approvals and cancel
- `termix api-keys create --scope` makes a key limited to actions
- Exit code 9 when an action waits for approval, and 10 when it worked on some hosts and failed on others

## 1.2.0

### Added

- `tunnel add`, `tunnel edit` and `tunnel remove` change the tunnels saved on a host
- `tunnel gateway` manages WireGuard gateways: `list`, `show`, `create`, `apply`, `check`, `scan` and `remove`, plus `port add`, `port enable`, `port disable` and `port remove`

### Changed

- `tunnel show` and `tunnel start` read tunnels from the Tunnels plugin 1.2.0, and still work with older plugins

## 1.1.2

### Added

- `hosts create` and `update` take `--no-credential` to unbind a saved credential
- `termix login --sso` signs in with single sign-on through your browser

### Changed

- Updated axios to 1.20.0

### Fixed

- `hosts create` and `update` accept every core auth type: `password`, `key`, `credential`, `agent` and `none`
- `--credential-id` sets the host's auth type to `credential` instead of leaving it on `password`
- Switching a host to another auth type unbinds its saved credential
- `hosts create` without `--auth-type` infers it from `--password`, `--key-file` or `--credential-id`, and fails with a clear message when it can't, instead of a server 500
- `hosts create` with both `--password` and `--key-file` uses key auth and keeps both, and `--auth-type password` with `--key-file` is refused because the key would be dropped

## 1.1.1

### Fixed

- `ssh` asks for a password when the host has no saved login, instead of hanging until it times out

## 1.1.0

Works with Termix plugins. Needs Termix 2.9 or newer.

### Added

- `termix plugins` shows what your server has
- `termix api` calls any route, including plugin routes
- Exit code 8 when a command needs a plugin that is missing or off
- `files rm --trash`, `alerts delete`, and `alerts --unread` and `--limit`
- Prompts for a host's code, password or key passphrase
- `ssh` asks before trusting a new or changed host key, and `--trust-host-key` for new keys in scripts

### Fixed

- Files, Docker, tunnels, fleets, snippets, alerts, status and ssh on Termix 2.9 and later
- Binary files in `files get`, `cat` and `put`
- `hosts create` and `update` ignoring `--enable-docker` and `--enable-tunnel`

## 1.0.2

The CLI now lives at `@termix-ssh/cli` on npm and works with Termix 2.9. If you installed `@termix-cli/cli`, uninstall it and install `@termix-ssh/cli` instead.

### Changed

- Moved the npm package from `@termix-cli/cli` to `@termix-ssh/cli`
- `termix ssh` waits for the server to be ready before connecting to the host

### Fixed

- `termix ssh` failed on Termix 2.9 because the terminal moved to the ssh-terminal plugin. It now connects at the new path and falls back to the old one on older servers
- `termix ssh` could time out on fast connections when `connectToHost` arrived before the server was ready
- An expired session on Termix 2.9 now shows the `termix login` hint instead of a bare close message

## 1.0.1

First release of the Termix CLI. Manage hosts, run commands, open terminals and transfer files from your shell.

### Added

- Interactive terminal with `termix ssh`, over the same WebSocket the web UI uses
- Run one-off commands with `termix exec`, exiting with the remote exit code
- SFTP browsing and transfer with `termix files ls/cat/get/put/mkdir/rm`
- SSH tunnel control with `termix tunnel list/show/start/stop`
- Docker container control with `termix docker ps/logs/start/stop/restart`
- Fleet management, including running a command across every host with `termix fleets exec`
- Host, credential and snippet management, plus import and export
- API key management and API-key-based host enrollment for automation
- Session and device management with `termix sessions`
- Table output on a terminal, JSON when piped, with documented exit codes
- Session tokens stored in the OS keychain where one is available
