const commandLine = require('../../src/services/command_line.js');

describe('Command line', () => {
    it('does not start minimized without a flag', () => {
        expect(commandLine.shouldStartMinimized(['trilium'])).toBeFalse();
    });

    it('recognizes --start-minimized', () => {
        expect(commandLine.shouldStartMinimized(['trilium', '--start-minimized'])).toBeTrue();
    });

    it('recognizes --minimized', () => {
        expect(commandLine.shouldStartMinimized(['trilium', '--minimized'])).toBeTrue();
    });

    it('ignores unrelated arguments and deep links', () => {
        expect(commandLine.shouldStartMinimized(['trilium', '.', 'trilium://note/abc123', '--no-sandbox']))
            .toBeFalse();
    });

    it('requires an exact flag', () => {
        expect(commandLine.shouldStartMinimized(['trilium', '--start-minimized=false'])).toBeFalse();
        expect(commandLine.shouldStartMinimized(['trilium', '--not-minimized'])).toBeFalse();
    });

    it('handles a missing command line', () => {
        expect(commandLine.shouldStartMinimized(null)).toBeFalse();
    });
});
