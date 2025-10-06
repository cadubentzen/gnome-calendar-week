import GLib from 'gi://GLib';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import Clutter from 'gi://Clutter';

export default class CalendarWeekExtension {
    enable() {
        this._dateMenu = Main.panel.statusArea.dateMenu;

        if (!this._dateMenu) {
            console.error('calendar-week: dateMenu not found');
            return;
        }

        if (!this._dateMenu._clockDisplay) {
            console.error('calendar-week: _clockDisplay not found');
            return;
        }

        // Connect to the clock's notify signal for text updates
        this._signalId = this._dateMenu._clockDisplay.connect('notify::text', () => {
            const now = GLib.DateTime.new_now_local();
            const weekNumber = now.get_week_of_year();
            const currentText = this._dateMenu._clockDisplay.text;

            // Only add week number if it's not already there
            if (!currentText.includes('W')) {
                this._dateMenu._clockDisplay.text = `${currentText} W${weekNumber}`;
            }
        });

        // Trigger an immediate update
        const now = GLib.DateTime.new_now_local();
        const weekNumber = now.get_week_of_year();
        const currentText = this._dateMenu._clockDisplay.text;
        this._dateMenu._clockDisplay.text = `${currentText} W${weekNumber}`;
    }

    disable() {
        if (this._dateMenu && this._signalId) {
            this._dateMenu._clockDisplay.disconnect(this._signalId);
            this._signalId = null;
        }

        this._dateMenu = null;
    }
}
