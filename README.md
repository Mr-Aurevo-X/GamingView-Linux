# GamingView for Linux

[![Release](https://img.shields.io/github/v/release/MrAurevo/GamingView-Linux?style=flat-square)](https://github.com/MrAurevo/GamingView-Linux/releases/latest)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or--later-blue?style=flat-square)](LICENSE)
[![Platform: Linux (Flatpak)](https://img.shields.io/badge/platform-Linux%20(Flatpak)-555?style=flat-square)](#install-on-linux-flatpak)

The Linux edition of **GamingView**, a Mr-Aurevo-X "View" app: a local news reader with a neutral read and visible sources. It reads public feeds, groups articles about the same story, and shows whether a story was cross-checked by at least two distinct outlets. It does not write, summarise or rank the news, and it gives no investment advice.

This repository holds the Linux code and its releases: the app (`apps/gamingview`), the shared ViewKit core it needs (`packages/core`, `crates/viewkit-platform`) and the Flatpak packaging. The source of all three View apps, with Windows and Android, is [MrAurevo/ViewKit](https://github.com/MrAurevo/ViewKit).

![GamingView: journal page](docs/screenshots/gamingview.png)

*Journal page. Example screenshot: public headlines from the day it was taken, no personal data.*

## Features

A journal of games, AI, computing and the industry that makes them. Despite its name, it covers tech at large as much as video games.

- Four desks plus a front page that mixes them: **Gaming**, **AI**, **Computing** (systems, software, security, cloud, development, networks) and **Industry** (semiconductors, CPUs, GPUs, memory, peripherals, large groups).
- Actors (NVIDIA, AMD, Sony, OpenAI, TSMC, …) cross the desks. Two articles become one story when their titles are close, or when they share an actor and a product name, within 72 hours.
- **Week**, **Actors** and **Prices** (public price indices; not buying advice, and a price missing from the source is never invented).

The wire contract is described in [`apps/gamingview/schema/wire.schema.json`](apps/gamingview/schema/wire.schema.json).

## Install on Linux (Flatpak)

Flatpak is the only Linux format (app ID `org.mraurevox.GamingView`, GNOME 51 runtime). Download `org.mraurevox.GamingView-<version>.flatpak` from the [latest release](https://github.com/MrAurevo/GamingView-Linux/releases/latest), check its SHA-256 against the release notes, and install it:

```bash
sha256sum org.mraurevox.GamingView-0.9.3.flatpak
flatpak install --user org.mraurevox.GamingView-0.9.3.flatpak
flatpak run org.mraurevox.GamingView
```

Flatpak fetches the GNOME 51 runtime from Flathub if it is missing. To update, install the newer bundle the same way (`flatpak install --user --reinstall <file>`). Uninstall, data included: `flatpak uninstall --delete-data org.mraurevox.GamingView`.

The sandbox only gets what the app needs: network, Wayland/X11 and GPU access, and `~/.config/Mr-Aurevo-X` for the settings shared by the Mr-Aurevo-X apps. Data and caches stay in `~/.var/app/org.mraurevox.GamingView/`.

The in-app version check is off by default. When you turn it on, it reads the latest release of this repository and only shows a link; nothing is downloaded or installed by itself.

## Build from source

Prerequisites: Node.js 22, Rust stable 1.92 or newer, and the WebKitGTK 4.1 development packages (Arch/CachyOS: `webkit2gtk-4.1`; Debian/Ubuntu: `libwebkit2gtk-4.1-dev libgtk-3-dev libsoup-3.0-dev librsvg2-dev`).

```bash
npm ci
npm run check                      # types, lint and tests
cargo test --manifest-path crates/viewkit-platform/Cargo.toml
cargo test --locked --manifest-path apps/gamingview/src-tauri/Cargo.toml
apps/gamingview/LANCER.sh                 # development window (tauri dev)
```

Flatpak bundle (needs `flatpak-builder`; the GNOME 51 runtime and the SDK extensions come from Flathub):

```bash
packaging/build-flatpak.sh gamingview --install
```

The bundle lands in `dist/flatpak/`.

## Privacy

No account, no telemetry, no Mr-Aurevo-X server. Every request goes straight from your computer to a public feed or data provider, which sees your IP address. [`apps/gamingview/PRIVACY.md`](apps/gamingview/PRIVACY.md) lists every host the app contacts, what stays on your computer and how to delete it all. Terms of use: [`apps/gamingview/TERMS.md`](apps/gamingview/TERMS.md).

## Support the project

If the app saves you time, you can support the author: https://mraurevo.com/#support. Donations are voluntary and are not a license fee. They do not buy support, updates or any right; see [TERMS.md](apps/gamingview/TERMS.md).

## Security

Please report vulnerabilities privately: see [SECURITY.md](SECURITY.md).

## Contributing

Issues are welcome (bugs, ideas). Pull requests are not accepted.

## Disclaimer

> [!IMPORTANT]
> **Provided as is, without warranty of any kind.** You use it at your own risk. To the extent permitted by law, the author is not liable for any damage or loss of data.
>
> **The only official downloads are the [releases of this repository](https://github.com/MrAurevo/GamingView-Linux/releases).** The author is not responsible for copies, modified versions or downloads offered anywhere else.

## License

GamingView is free software under the GNU General Public License, version 3 or later: GPL-3.0-or-later, the same license as ViewKit and the Windows edition. See [LICENSE](LICENSE) (unofficial French summary: [LICENSE.fr.md](LICENSE.fr.md)). See also:
- [NOTICE](NOTICE);
- [THIRD_PARTY_NOTICES.md](apps/gamingview/THIRD_PARTY_NOTICES.md) for third-party components;
- [TRADEMARK.md](TRADEMARK.md) for the name and logo;
- [TERMS.md](apps/gamingview/TERMS.md) for the terms of use.


Copyright © 2026 Mr-Aurevo-X

---

https://mraurevo.com
