# Roger for Linux

Push-to-talk radio for squad coordination, for 64-bit Linux PCs. It connects to the same Roger server as the Windows app and the website,
so everyone talks on the same channels.

**Download:** [Releases](https://github.com/Coloseal/LINUX-Roger/releases/latest) > the `.deb` (Ubuntu, Debian, Mint) or the `.AppImage` (any distribution).
Install steps are in each release's text.

**Safety and trust:** open source (MIT, see `LICENSE`). Read
[PRIVACY-AND-SECURITY.md](https://github.com/Coloseal/Roger/blob/main/PRIVACY-AND-SECURITY.md) in the main Roger repository for exactly what Roger
does and doesn't do (the section "The Linux app" covers this version). Third-party software: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
The app is built by GitHub's own build computers from the code in this repository (see `.github/workflows/build-linux.yml`).

## What's different from the Windows app
- **X11:** hold-to-talk works the same way (Roger asks the display whether your talk key is still down, only while you hold it).
- **Wayland:** a global key only reports presses, so it is press to talk / press again to stop. Global keys need a desktop with the
  "global shortcuts" service (KDE Plasma, GNOME 48+). The on-screen overlay is off by default there.
- Mouse buttons can't be used as talk keys.
- Closing the window quits Roger unless you choose "keep running" in Settings (many desktops show no tray icon).
- The AppImage updates itself, when it starts and every few hours while it runs (only once you are off every channel); the `.deb` only tells you a new version exists.
- The `.deb` keeps Chromium's security sandbox on everywhere. On some systems (for example Ubuntu 24.04) the AppImage has to start with the
  sandbox off, so prefer the `.deb` where you can.

## Making a new release
1. On GitHub: **Releases > Draft a new release**, type a new tag such as `v1.5.2`, and **Publish release**.
2. The **Build Linux app** workflow starts by itself (Actions tab). A few minutes later the files are on that release.
3. To rebuild an existing release: Actions > **Build Linux app** > **Run workflow** > type the tag.

The run page shows the result of the built-in check ("Roger check"): that the app starts, and that holding and releasing the talk key is noticed.

## Where things are
| Path | What it is |
|---|---|
| `desktop/` | The app: `main.js` (window, shortcuts, tray, updates), `preload.js`, `loading.html`, `overlay.html`, `config.json` |
| `desktop/config.json` | The Roger server address the app connects to |
| `desktop/package.json` | Build settings |
| `.github/workflows/build-linux.yml` | The build |
| `tools/linux-smoke.js` | The check the build runs on the finished app |
| `LINUX-RELEASE-NOTES.md` | The text used when the build has to create a release itself |

The app code is the same as the Windows app's `desktop/` folder in the main repository, except the "new version" link in `main.js` and the build settings.
