EXTENSION_DIR := env_var('HOME') + "/.local/share/gnome-shell/extensions/calendar-week@cadubentzen"

# Build translations
build-translations:
    #!/usr/bin/env bash
    for po_file in po/*.po; do
        lang=$(basename "$po_file" .po)
        locale_dir="locale/$lang/LC_MESSAGES"
        mkdir -p "$locale_dir"
        msgfmt -o "$locale_dir/calendar-week@cadubentzen.mo" "$po_file"
    done

# Update POT template
update-pot:
    xgettext --from-code=UTF-8 --output=po/calendar-week@cadubentzen.pot --package-name="Calendar Week Number" --package-version=1 extension.js

# Install the extension
install: build-translations
    mkdir -p {{EXTENSION_DIR}}
    cp extension.js metadata.json {{EXTENSION_DIR}}/
    cp -r locale {{EXTENSION_DIR}}/ 2>/dev/null || true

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
