'use strict';

// Switches understood by the desktop launcher. They are intentionally simple:
// the presence of the switch turns the behavior on.
const START_MINIMIZED_FLAGS = ['--start-minimized', '--minimized'];

/**
 * Returns true when the launcher was asked to start with the main window
 * minimized (or hidden in the tray).
 *
 * @param {string[]} [argv] command line to inspect, defaults to process.argv
 * @returns {boolean}
 */
function shouldStartMinimized(argv = process.argv) {
    if (!Array.isArray(argv)) {
        return false;
    }

    return argv.some(arg => START_MINIMIZED_FLAGS.includes(arg));
}

module.exports = {
    START_MINIMIZED_FLAGS,
    shouldStartMinimized
};
