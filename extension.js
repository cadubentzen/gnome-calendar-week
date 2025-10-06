import GLib from 'gi://GLib';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import Clutter from 'gi://Clutter';
import {Extension, gettext as _} from 'resource:///org/gnome/shell/extensions/extension.js';

export default class CalendarWeekExtension extends Extension {
    enable() {
        this._dateMenu = Main.panel.statusArea.dateMenu;

        if (!this._dateMenu) {
            return;
        }

        if (!this._dateMenu._clockDisplay) {
            return;
        }

        this._signalId = null;
        this._updateWeekNumber();
    }

    _updateWeekNumber() {
        // Disconnect signal to avoid recursion
        if (this._signalId) {
            this._dateMenu._clockDisplay.disconnect(this._signalId);
            this._signalId = null;
        }

        const now = GLib.DateTime.new_now_local();
        const weekNumber = now.get_week_of_year();
        const currentText = this._dateMenu._clockDisplay.text;
        const weekFormat = _('W%d').format(weekNumber);

        // Only add week number if it's not already there
        if (!currentText.includes(weekFormat)) {
            this._dateMenu._clockDisplay.text = `${currentText} ${weekFormat}`;
        }

        // Reconnect signal
        this._signalId = this._dateMenu._clockDisplay.connect('notify::text', () => {
            this._updateWeekNumber();
        });
    }

    disable() {
        if (this._dateMenu && this._signalId) {
            this._dateMenu._clockDisplay.disconnect(this._signalId);
            this._signalId = null;
        }

        this._dateMenu = null;
    }
}
