const path = require('path');

module.exports = {
    mode: process.env.TRILIUM_ENV === 'dev' ? 'development' : 'production',
    entry: './src/public/app/excalidraw.js',
    output: {
        // app-dist gets a cache-busting suffix at runtime, so resolve chunks
        // relative to the URL the bundle was actually loaded from.
        publicPath: 'auto',
        path: path.resolve(__dirname, 'src/public/app-dist'),
        filename: 'excalidraw.js',
        chunkFilename: 'excalidraw-[id].js',
        chunkLoadingGlobal: 'webpackChunkTriliumExcalidraw',
        uniqueName: 'trilium-excalidraw',
    },
    devtool: 'source-map',
    target: 'web',
    cache: {
        type: 'filesystem',
        cacheDirectory: path.resolve(__dirname, '.webpack-cache/excalidraw'),
    },
    module: {
        rules: [
            {
                test: /\.m?js$/,
                resolve: {
                    // Excalidraw imports some dependencies without file extensions.
                    fullySpecified: false,
                },
            },
        ],
    },
    optimization: {
        splitChunks: false,
        runtimeChunk: false,
    },
};
