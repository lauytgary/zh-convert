# 繁简转换

🌐 [繁體中文](README.md) ｜ **简体中文**

一个**无广告、免登录、可离线使用**的繁体／简体中文转换小工具。可安装到 Android 手机主屏幕，像普通 App 一样使用，并提供**一键复制**。

**作者（Creator）：Gary YT Lau**　·　[GitHub：@lauytgary](https://github.com/lauytgary)

### ▶ [立即使用：lauytgary.github.io/zh-convert](https://lauytgary.github.io/zh-convert/)

---

## 特色

- **无广告、无追踪、无需注册**
- **隐私安全**：所有转换都在你自己的手机或电脑浏览器内完成，输入的文字不会上传到任何服务器
- **离线可用**：首次打开需要联网，之后飞行模式下也能使用
- **简体转繁体、繁体转简体**，采用香港繁体字形与香港惯用词
- **一键复制**转换结果；另有一键粘贴，以及可选的“转换后自动复制”
- 手机与电脑均可使用，并支持深色模式

## 转换示例

| 输入 | 操作 | 结果 |
|---|---|---|
| 这个软件的内存和鼠标，头发发展。 | 转繁体 | 這個軟件的內存和滑鼠，頭髮發展。 |
| 軟件、內存、網絡、打印機 | 转简体 | 软件、内存、网络、打印机 |

## 安装到 Android 手机

1. 用手机的 **Chrome** 打开 <https://lauytgary.github.io/zh-convert/>，等页面完整加载（首次需要联网）。
2. 点右上角“⋮”，选择“**安装应用**”或“**添加到主屏幕**”。
3. 之后从主屏幕图标打开即可。开启飞行模式也能正常转换。

> 在 Android 上，只有装有 Google 移动服务（GMS）的 Chrome 和三星手机上的 Samsung Internet，才会把网页安装为独立应用；其他浏览器可能只会创建一个浏览器快捷方式，离线效果可能不同。

## 注意事项

- 词语转换依赖词库，生僻的专有名词和人名可能不够准确，**重要文件请人工复核**。
- 如果手机浏览器拒绝自动复制，程序会选中结果并提示你长按复制。
- 如果清除了浏览器的网站数据，需要再联网打开一次，才能重新离线使用。

## 技术简介

- 纯静态网页（HTML、CSS、JavaScript），没有构建步骤和框架，托管在 GitHub Pages。
- 渐进式网页应用（Progressive Web App，PWA）：通过 Service Worker 把文件存入缓存（cache），因此可以离线使用。
- 转换引擎：[opencc-js](https://github.com/nk2028/opencc-js)（OpenCC 的 JavaScript 版本），已内置在 `lib/` 中，不依赖线上 CDN。
- 开发者和 AI 编程代理请参阅 [AGENTS.md](AGENTS.md)。

## 致谢与许可

- 转换引擎来自 [OpenCC（开放中文转换）](https://github.com/BYVoid/OpenCC) 和 [opencc-js](https://github.com/nk2028/opencc-js)。opencc-js 以 MIT 许可发布，其词库数据以 Apache-2.0 许可发布，许可文件见 `lib/` 文件夹。
- 本项目自身的代码尚未指定许可条款。

## 作者

**Gary YT Lau**。创作这个工具，是为了让自己和家人能方便、无广告地转换繁简中文。
