# Twitter/X 屏蔽互 fo 账号脚本

## 功能

- 在 Twitter/X 信息流中，自动隐藏 **文本中包含 `互fo`** 的推文。
- 判断范围是整条推文对应的 `article` 节点（包括用户名、正文等）。

当前逻辑：
- 只要 `article.textContent`（全部小写）里包含 `"互fo"`，就把这条 tweet 隐藏。

## 文件说明

- `twitter-block-hufo.user.js`
  - 油猴（Tampermonkey）脚本文件。
  - 通过关键词 `互fo` 过滤推文。

## 安装与使用

1. **安装 Tampermonkey 插件**（以 Chrome 为例）：
   - 打开浏览器扩展商店，搜索 `Tampermonkey` 并安装。

2. **导入脚本**：
   - 打开 Tampermonkey 管理面板。
   - 选择「仪表盘」/「Dashboard」。
   - 点击「导入」或「+ 添加新脚本」，然后：
     - 如果是导入：选择本仓库中的 `twitter-block-hufo.user.js` 文件。
     - 如果是新建：将 `twitter-block-hufo.user.js` 的内容复制进去并保存。

3. **启用脚本**：
   - 确保脚本处于 `Enabled` 状态。

4. **访问 Twitter/X**：
   - 打开 `https://twitter.com` 或 `https://x.com`。
   - 刷新页面，信息流中包含 `互fo` 的推文会自动被隐藏。

## 自定义关键词

如果你想改成其它关键词，例如：
- `互关`
- `互fo必回`

可以编辑 `twitter-block-hufo.user.js`：

```js
const KEYWORD = '互fo';
```

把 `'互fo'` 改成你想要过滤的字符串即可。

