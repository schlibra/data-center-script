import monkey from 'vite-plugin-monkey'

const GM_functions = ["GM_getValue", "GM_getValue"]

export default {
    plugins: [
        monkey({
            entry: 'src/main.js',
            userscript: {
                name: 'data-center-script',
                namespace: 'https://schhz.cn',
                version: '1.0.2',
                description: 'data-center-script',
                author: 'schlibra',
                match: [
                    '*://*/*'
                ],
                include: ['*'],
                "run-at": "document-end",
                grant: GM_functions
            },
            server: {
                open: true
            }
        })
    ],
    build: {
        cssCodeSplit: false,
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true,
                drop_debugger: true
            },
            mangle: {
                reserved: GM_functions
            },
            format: {
                comments: false
            }
        }
    },
}