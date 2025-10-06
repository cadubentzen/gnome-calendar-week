EXTENSION_DIR := env_var('HOME') + "/.local/share/gnome-shell/extensions/calendar-week@cadubentzen"

# Install the extension
install:
    mkdir -p {{EXTENSION_DIR}}
    cp -r * {{EXTENSION_DIR}}/

# Enable the extension
enable: install
    gnome-extensions enable calendar-week@cadubentzen

# Disable the extension
disable:
    gnome-extensions disable calendar-week@cadubentzen

# Uninstall the extension
uninstall: disable
    rm -rf {{EXTENSION_DIR}}

# Reinstall the extension (useful during development)
reinstall: install
    gnome-extensions disable calendar-week@cadubentzen || true
    gnome-extensions enable calendar-week@cadubentzen

# Show extension logs
logs:
    journalctl -f -o cat /usr/bin/gnome-shell

# Start nested GNOME Shell for testing
nested:
    dbus-run-session -- gnome-shell --nested --wayland
