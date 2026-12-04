const path = require('path');

module.exports = {
    mode: 'production',
    entry: {
        setup: './src/public/app/setup.js',
        mobile: './src/public/app/mobile.js',
        desktop: './src/public/app/desktop.js',
    },
    output: {
        // The server adds a cache-busting suffix to app-dist at runtime, so the
        // chunk base URL must be derived from the loaded bundle URL instead of
        // being baked in at build time.
        publicPath: 'auto',
        path: path.resolve(__dirname, 'src/public/app-dist'),
        filename: '[name].js',
    },
    devtool: 'source-map',
    target: 'electron-renderer',
};
