# 繁簡轉換

🌐 **繁體中文** ｜ [简体中文](README.zh-CN.md)

一個**無廣告、免登入、可離線使用**的繁體／簡體中文轉換小工具。可安裝到 Android 手機主畫面，像一般 App 一樣使用，並提供**一鍵複製**。

**作者（Creator）：Gary YT Lau**　·　[GitHub：@lauytgary](https://github.com/lauytgary)

### ▶ [立即使用：lauytgary.github.io/zh-convert](https://lauytgary.github.io/zh-convert/)

---

## 特色

- **無廣告、無追蹤、無需註冊**
- **私隱安全**：所有轉換都在你自己的手機或電腦瀏覽器內完成，輸入的文字不會上傳到任何伺服器
- **離線可用**：首次開啟需要網絡，之後飛行模式下也能使用
- **簡體轉繁體、繁體轉簡體**，採用香港繁體字形與香港慣用詞
- **一鍵複製**轉換結果；另有一鍵貼上，以及可選的「轉換後自動複製」
- 手機與電腦皆可使用，並支援深色模式

## 轉換範例

| 輸入 | 操作 | 結果 |
|---|---|---|
| 这个软件的内存和鼠标，头发发展。 | 轉繁體 | 這個軟件的內存和滑鼠，頭髮發展。 |
| 軟件、內存、網絡、打印機 | 轉簡體 | 软件、内存、网络、打印机 |

## 安裝到 Android 手機

1. 用手機的 **Chrome** 開啟 <https://lauytgary.github.io/zh-convert/>，等頁面完整載入（首次需要網絡）。
2. 點右上角「⋮」，選「**安裝應用程式**」或「**加到主畫面**」。
3. 之後從主畫面圖示開啟即可。開啟飛行模式也能正常轉換。

> 在 Android 上，只有裝有 Google 行動服務（GMS）的 Chrome 與三星手機上的 Samsung Internet，才會把網頁安裝為獨立應用；其他瀏覽器可能只會建立一個瀏覽器捷徑，離線效果可能不同。

## 注意事項

- 詞語轉換依賴詞庫，罕見的專有名詞與人名可能不夠準確，**重要文件請人手覆核**。
- 若手機瀏覽器拒絕自動複製，程式會選取結果並提示你長按複製。
- 若清除了瀏覽器的網站資料，需要再連網開啟一次，才能重新離線使用。

## 技術簡介

- 純靜態網頁（HTML、CSS、JavaScript），沒有建置步驟與框架，託管於 GitHub Pages。
- 漸進式網頁應用程式（Progressive Web App，PWA）：以服務工作者（Service Worker）把檔案存入快取（cache），因此可離線使用。
- 轉換引擎：[opencc-js](https://github.com/nk2028/opencc-js)（OpenCC 的 JavaScript 版本），已內置於 `lib/`，不依賴網上 CDN。
- 開發者與 AI 編程代理請參閱 [AGENTS.md](AGENTS.md)。

## 致謝與授權

- 轉換引擎來自 [OpenCC（開放中文轉換）](https://github.com/BYVoid/OpenCC) 與 [opencc-js](https://github.com/nk2028/opencc-js)。opencc-js 以 MIT 授權發布，其詞庫資料以 Apache-2.0 授權發布，授權文件見 `lib/` 資料夾。
- 本專案自身的程式碼尚未指定授權條款。

## 作者

**Gary YT Lau**。創作這個工具，是為了讓自己與家人能方便、無廣告地轉換繁簡中文。
