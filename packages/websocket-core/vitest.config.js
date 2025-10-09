"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("vitest/config");
exports.default = (0, config_1.defineConfig)({
    test: {
        globals: true,
        environment: 'jsdom', // 使用 jsdom 环境模拟浏览器
        setupFiles: ['./test/setup.ts'],
        coverage: {
            reporter: ['text', 'json', 'html'],
            exclude: ['**/stories/**', '**/test/**'],
        },
    },
});
