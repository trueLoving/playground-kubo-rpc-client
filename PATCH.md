# 补丁说明 / Patch Description

## 问题 / Issue

`kubo-rpc-client` 包缺少正确的模块导出配置，导致运行时错误：

```
Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: No "exports" main defined in kubo-rpc-client\package.json
```

The `kubo-rpc-client` package lacks correct module export configuration, causing runtime errors:

```
Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: No "exports" main defined in kubo-rpc-client\package.json
```

## 补丁文件 / Patch File

补丁文件：`patches/kubo-rpc-client+5.2.0.patch`

Patch file: `patches/kubo-rpc-client+5.2.0.patch`

## 自动应用 / Auto-apply

`package.json` 中配置了 `postinstall` 脚本：

The `package.json` has a `postinstall` script configured:

```json
{
  "scripts": {
    "postinstall": "patch-package"
  }
}
```

每次运行 `npm install` 后，补丁会自动应用。

The patch is automatically applied after each `npm install`.

## 手动应用 / Manual Apply

```bash
npx patch-package
```
