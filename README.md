# NestJS & kubo-rpc-client 演示项目 / Demo Project

## 问题说明 / Issue Description

`kubo-rpc-client` 在运行时出现模块导出错误：

```
Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: No "exports" main defined in kubo-rpc-client\package.json
```

这是因为该包的 `package.json` 缺少正确的 `exports` 字段，导致 Node.js 无法解析模块入口。

The `kubo-rpc-client` package has a module export error at runtime:

```
Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: No "exports" main defined in kubo-rpc-client\package.json
```

This is because the package's `package.json` lacks the correct `exports` field, causing Node.js to fail to resolve the module entry point.

## 解决方案 / Solution

通过 `patch-package` 对 `kubo-rpc-client` 进行补丁修复。补丁文件位于 `patches/kubo-rpc-client+5.2.0.patch`，具体修复了包的导出配置问题。

Install dependencies with `patch-package` to fix `kubo-rpc-client`. The patch file is located at `patches/kubo-rpc-client+5.2.0.patch`, which fixes the package export configuration issue.

安装依赖时，`postinstall` 脚本会自动应用补丁，确保包能正常工作。

The `postinstall` script automatically applies the patch when installing dependencies, ensuring the package works correctly.

## 快速开始 / Quick Start

```bash
# 安装依赖 / Install dependencies
npm install

# 启动应用 / Start application
npm run start:dev
```

## 系统要求 / System Requirements

- **Node.js**: v18.0.0 或更高版本 / or higher
- **NestJS**: 11.0.1
- **kubo-rpc-client**: 5.2.0
