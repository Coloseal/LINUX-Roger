## Roger for Linux (64-bit PCs)

Push-to-talk radio for squads. This is the Linux version of Roger; it connects to the same server as the Windows app, so Linux, Windows and Mac players are on the same channels.

### Install (pick one)
- **Ubuntu, Debian, Mint, Pop!_OS:** download the `.deb` file, then in that folder run `sudo apt install ./Roger-*.deb`
- **Any other distribution, or if you want it to update itself:** download the `.AppImage` file, then `chmod +x Roger-*.AppImage` and run it.
  If it says FUSE is missing, install it first (Ubuntu: `sudo apt install libfuse2`).

Ignore the other files; the app uses them to check for updates.

### Using it
- Talk key: **F8** by default (change it in Settings).
- **X11 sessions:** hold the key to talk, let go to stop, just like on Windows.
- **Wayland sessions:** press the key once to talk, press again to stop. Your desktop may ask you to approve the shortcut; it needs a desktop that supports global shortcuts (KDE Plasma, or GNOME 48 and newer). Otherwise log in with an "Xorg / X11" session.
- Mouse buttons can't be used as talk keys on Linux.
- The AppImage updates itself, also while it runs (it waits until you are off every channel). With the `.deb`, Roger tells you when a new version exists and opens this page.

### Verify your download
The SHA-256 of each file is printed on the build that made it (Actions tab > the latest "Build Linux app" run > summary). Roger is open source: see `README.md` here, and `PRIVACY-AND-SECURITY.md` in the main Roger repository for what it does and which servers it talks to.
