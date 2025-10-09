# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Logo 组件：支持多种变体（icon、short、short-en）和尺寸（small、large、xlarge）
- Card 组件：支持 elevated、outlined、filled 三种变体，可自定义内边距、圆角和阴影
- YYCCardBlock 组件：基于 Card 的低代码可视化组件
- 组件测试：使用 Vitest 和 Testing Library 为所有组件编写测试

### Changed
- 移除了未使用的 PropTypes 导入，优化了构建过程
- 修复了 Button 组件在故事书和测试中的导入问题

### Fixed
- Card 组件的类型兼容性问题
- YYCCardBlock 组件中未使用的 showTagline 属性