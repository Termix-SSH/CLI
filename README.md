<div align="center">

<img src="https://termix.site/img/logo.svg" width="120" alt="Termix Logo" />

<h1>Termix CLI</h1>

<p>Manage your Termix servers from the command line</p>

<p>
  <img src="https://img.shields.io/github/stars/Termix-SSH/CLI?style=flat&label=Stars&color=F39044&labelColor=1a1a1a" />
  <img src="https://img.shields.io/github/forks/Termix-SSH/CLI?style=flat&label=Forks&color=F39044&labelColor=1a1a1a" />
  <img src="https://img.shields.io/github/v/release/Termix-SSH/CLI?style=flat&label=Release&color=F39044&labelColor=1a1a1a" />
  <a href="https://discord.gg/jVQGdvHDrf"><img alt="Discord" src="https://img.shields.io/discord/1347374268253470720?color=F39044&labelColor=1a1a1a" /></a>
  <a href="https://donate.termix.site/"><img alt="Donate" src="https://img.shields.io/badge/Donate-Support%20Termix-F39044?style=flat&labelColor=1a1a1a" /></a>
</p>

<p>
  <a href="https://donate.termix.site/"><img alt="Donations this month" src="https://img.shields.io/badge/dynamic/json?style=for-the-badge&label=Donations%20this%20month&query=%24.fiatTotal&prefix=%24&url=https%3A%2F%2Ftermix.site%2Fdonation-snapshot.json&color=F39044&labelColor=1a1a1a" /></a>
</p>

</div>

<br />

## Overview

> The Termix CLI is retired and no longer maintained. It still works with Termix up to 26.12.1, but it won't be updated for new versions. Use the Termix API instead: make an API key in Settings, Account and send it as Authorization: Bearer <key>. The API is documented at https://docs.termix.site/api.

The Termix CLI talks to your [Termix](https://github.com/Termix-SSH/Termix) server, so you can use it from a terminal and in your own scripts. It works with Termix 2.9 up to 26.12.1. Commands for terminals, files, tunnels, Docker, fleets, snippets and alerts need the matching plugin turned on in Termix, and `termix plugins` shows what your server has.

<br />

## Features

- Interactive SSH terminal with `termix ssh`, over the same connection the web UI uses
- One-off remote commands with `termix exec`, exiting with the remote exit code
- File browsing and transfer over SFTP
- SSH tunnel, WireGuard gateway and Docker container control
- Fleets, including running a command across every host at once
- Host, credential and snippet management, with import and export
- `termix inject` runs a command with credentials in its environment, never written to disk
- API keys and host enrollment for scripts, CI and AI agents
- `termix api` for any route, including plugin routes the CLI has no command for yet
- Table output on a terminal, JSON when piped, with documented exit codes

<br />

## Use the API instead

Make an API key in Settings, Account, then send it with each request:

```bash
curl -H "Authorization: Bearer $TERMIX_API_KEY" https://termix.example.com/host/db/host
```

Every route the CLI used is in the [API docs](https://docs.termix.site/api). `termix api` sends the same requests, so its output shows the route behind a command.

<br />

## Installation

```bash
npm install -g @termix-ssh/cli
```

Requires Node.js 22.12 or newer. Standalone binaries for Windows, Linux and macOS
that need no Node.js install are attached to each
[release](https://github.com/Termix-SSH/CLI/releases).

<br />

## Documentation

Full documentation is at [docs.termix.site/cli](https://docs.termix.site/cli/).

<br />

## Sponsors

For a paid sponsor spot, email [mail@termix.site](mailto:mail@termix.site).

<!-- SPONSORS:START -->

<div align="center">

<br />

<a href="https://www.blacksmith.sh/">
  <img src="https://termix.site/img/sponsors/blacksmith.svg" height="40" alt="Blacksmith" />
</a>
&nbsp;&nbsp;&nbsp;
<a href="https://www.cloudflare.com/">
  <img src="https://termix.site/img/sponsors/cloudflare.png" height="40" alt="Cloudflare" />
</a>
&nbsp;&nbsp;&nbsp;
<a href="https://akamai.com/">
  <img src="https://termix.site/img/sponsors/akamai.svg" height="40" alt="Akamai" />
</a>
&nbsp;&nbsp;&nbsp;
<a href="https://aws.amazon.com/">
  <img src="https://termix.site/img/sponsors/aws.png" height="40" alt="AWS" />
</a>
&nbsp;&nbsp;&nbsp;
<a href="https://rackgenius.com/">
  <img src="https://termix.site/img/sponsors/rackgenius.png" height="40" alt="Rack Genius" />
</a>
&nbsp;&nbsp;&nbsp;
<a href="https://ginernet.com/">
  <img src="https://termix.site/img/sponsors/ginernet.png" height="40" alt="Ginernet" />
</a>
&nbsp;&nbsp;&nbsp;
<a href="https://www.hetzner.com/?mtm_campaign=termix&mtm_medium=referral&mtm_content=sponsoring_link">
  <img src="https://termix.site/img/sponsors/hetzner.png" height="40" alt="Hetzner" />
</a>
&nbsp;&nbsp;&nbsp;
<a href="https://emberswan.com/">
  <img src="https://termix.site/img/sponsors/emberswan.png" height="40" alt="Ember Swan" />
</a>

</div>

<!-- SPONSORS:END -->

<br />

## Support

The CLI gets no more fixes or features. Problems with the Termix server go in the [Termix repo](https://github.com/Termix-SSH/Termix/issues/new/choose).

Add as much detail as you can, in English if possible.

For discussions and questions, join the [Discord](https://discord.gg/jVQGdvHDrf) server.

<br />

## License

Apache License 2.0. See [LICENSE](LICENSE).
