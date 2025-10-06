# Calendar Week Number Extension

A GNOME Shell extension that displays the ISO week number in the top bar next to the date/time.

## Quick Start (with Just)

```bash
# Start nested GNOME Shell
just nested
```

Then from a terminal inside the nested session:

```bash
# Install and enable the extension
just reinstall
```

Look at the top bar - you should see the week number displayed as `W##` after the date/time.

## Testing with Nested Wayland (Manual)

1. **Start a nested Wayland session:**
   ```bash
   dbus-run-session -- gnome-shell --nested --wayland
   ```

2. **From a terminal inside the nested session, install and enable:**
   ```bash
   mkdir -p ~/.local/share/gnome-shell/extensions/calendar-week@cadubentzen
   cp -r /path/to/gnome-calendar-week/* ~/.local/share/gnome-shell/extensions/calendar-week@cadubentzen/
   gnome-extensions enable calendar-week@cadubentzen
   ```

3. **Verify:**
   Look at the top bar - you should see the week number displayed as `W##` after the date/time.

## Installation on Main Session

```bash
just reinstall
```

Then log out and log back in to see the changes.

## Available Commands

- `just install` - Copy extension files to the extensions directory
- `just enable` - Install and enable the extension
- `just disable` - Disable the extension
- `just uninstall` - Disable and remove the extension
- `just reinstall` - Reinstall and re-enable (useful during development)
- `just logs` - Show GNOME Shell logs
- `just nested` - Start a nested GNOME Shell session for testing
