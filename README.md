# Discover Tainan 🏮

An imaginary city presentation of **Tainan, Taiwan** – the oldest city of Taiwan.
Team project for the course **Internet Applications (ITW)**, Faculty of Information Technology, Brno University of Technology.

介紹 **台灣台南** 的城市網站，為布爾諾理工大學資訊學院「網際網路應用（ITW）」課程的小組作業。

![Home page](screenshots/home.png)

---

## Team members / 組員

- YU-KAI CHEN
- IN-YUAN CHEN
- SZU-CHI LIN

---

## Pages / 頁面

| Page / 頁面 | File / 檔案 | Content / 內容 |
|---|---|---|
| Home / 首頁 | `index.html` | Photo slideshow, introduction, highlights, festival countdown, latest news<br>照片輪播、台南簡介、精選景點、蜂炮倒數、最新消息 |
| History / 歷史 | `history.html` | Overview, timeline, famous people, fun facts<br>概述、年表、名人、小知識 |
| Sights / 景點 | `sights.html` | 12 sights with a category filter and photo lightbox, one-day route<br>12 個景點（可分類篩選、點圖放大）、一日遊路線 |
| Food / 美食 | `food.html` | Local snacks, breakfast, night markets, price guide<br>小吃、在地早餐、夜市、價格表 |
| Events / 活動 | `events.html` | Interactive calendar, upcoming events, city news<br>互動行事曆、近期活動、城市新聞 |
| Contact / 聯絡 | `contact.html` | Visitor centres, transport, office hours, contact form, map, credits<br>旅客服務中心、交通、機關營業時間、聯絡表單、地圖、圖片來源 |

## Screenshots / 截圖

| History / 歷史 | Sights / 景點 |
|---|---|
| ![History page](screenshots/history.png) | ![Sights page](screenshots/sights.png) |

| Food / 美食 | Events / 活動 |
|---|---|
| ![Food page](screenshots/food.png) | ![Events page](screenshots/events.png) |

| Contact / 聯絡 |
|---|
| ![Contact page](screenshots/contact.png) |

### Mobile / 手機版

![Mobile version](screenshots/mobile.png)

---

## Assignment requirements / 作業要求

| Requirement / 要求 | How it is done / 做法 |
|---|---|
| At least 6 documents / 至少 6 頁 | 6 HTML pages / 6 個 HTML 頁面 |
| Global navigation / 全站導覽列 | Same menu at the same position on every page / 每頁同一位置的主選單 |
| Fixed header / 固定頁首 | `position: sticky` – the header always stays visible / 頁首一直顯示在最上方 |
| Footer / 頁尾 | On every page / 每一頁都有 |
| Images / 圖片 | Photos on every page / 每頁都有照片 |
| Multi-column layout / 多欄版面 | CSS Grid with `grid-template-areas` (sidebar + content), flexbox, `column-count` / CSS Grid（側欄＋內容）、Flexbox、多欄文字 |
| HTML5 semantic elements / 語意標籤 | `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `time`, `address`, `footer` … |
| Layout with CSS, no tables / 用 CSS 排版，不用表格 | Tables are used only for data (prices, opening hours) / 表格只用來放資料 |
| No third-party code / 不使用第三方程式碼 | No templates, no CSS frameworks, no JS libraries / 沒有模板、CSS 框架或 JS 函式庫 |

## Techniques from the lectures / 使用的課堂技巧

- **Layout (p06):** external CSS, descriptive class names, context selectors, floats with `clear`
- **Responsive design (p07):** viewport meta tag, mobile first, breakpoints 576 / 768 / 992 / 1200 px, CSS Grid, `repeat(auto-fit, minmax())`, `box-sizing: border-box`
- **Advanced CSS (p08):** print style sheet with `@page`, multi-column text, `filter`, `transform`, `transition`, `@keyframes`, `prefers-reduced-motion`
- **JavaScript (p09):** `defer`, `DOMContentLoaded`, `addEventListener`, `querySelector`, `classList`, `createElement`, `setInterval`, `<dialog>`
- **Advanced HTML (p10):** meta tags, Open Graph, favicon, `preload`, `loading="lazy"`, JSON-LD, Microdata, ARIA
- **Usability & accessibility (p11):** skip link, `.sr-only`, breadcrumbs, local navigation, keyboard support, alt texts

## Project structure / 專案結構

```
├─ index.html, history.html, sights.html, food.html, events.html, contact.html
├─ css/
│  ├─ style.css      all pages / 全站共用樣式
│  └─ print.css      print only / 列印用樣式
├─ js/
│  ├─ main.js        all pages: menu, clock, back-to-top / 每頁共用：選單、時鐘、回到頂端
│  ├─ home.js        slideshow, countdown / 輪播、倒數
│  ├─ sights.js      filter, lightbox / 篩選、放大照片
│  ├─ events.js      calendar / 行事曆
│  └─ contact.js     opening status, form validation / 營業狀態、表單檢查
├─ images/           photos + logo / 照片與 logo
└─ screenshots/      images for this README / README 用的截圖
```

All code is commented in Chinese and English. / 所有程式碼都有中英文註解。

## How to run / 如何開啟

No installation needed – just open `index.html` in a web browser.
不需要安裝任何東西，用瀏覽器打開 `index.html` 即可。

The map on the contact page needs an internet connection. / 聯絡頁的地圖需要網路。

## Credits / 來源

- Photos: [Wikimedia Commons](https://commons.wikimedia.org/), free licences (mostly CC BY-SA). The full list with links is on the contact page.
  照片來自 Wikimedia Commons（多為 CC BY-SA 授權），完整來源列在聯絡頁。
- All news and events on the site are imaginary. / 網站上的新聞與活動皆為虛構。
