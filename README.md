# 💡 每日小知識 (Fun Facts)

🌐 **線上預覽（GitHub Pages）**：[https://potatuuoo.github.io/Fun-Facts](https://potatuuoo.github.io/Fun-Facts)

一個輕量、無廣告、純靜態的每日冷知識網頁應用。支援手機「加入主畫面」作為 Web App 使用，並透過 GitHub Actions 實現題庫目錄自動化更新。

---

## ✨ 功能特色

* **每日自動精選**：依據當日日期自動輪播一則冷知識。
* **分類篩選**：支援依主題分類（如生物、科學等）快速切換瀏覽。
* **零延遲隨機探索**：題庫一次載入記憶體，點擊「🎲 隨機一則」瞬間切換且自動避開當前題目。
* **支援冷知識配圖**：每則知識皆可自由選配圖片，無圖片時自動切換純文字卡片排版。
* **自動化索引更新**：新增分類檔案後，由 GitHub Actions 自動更新總目錄，無需手動維護清單。

---

## 📂 專案架構

```text
Fun-Facts/
├── .github/
│   └── workflows/
│       └── update-index.yml   # GitHub Actions 自動化腳本（自動掃描題庫並更新 index.json）
├── assets/                    # 靜態資源資料夾（外觀樣式、前端程式與圖片）
│   ├── css/
│   │   └── style.css          # 網頁排版與卡片美化樣式
│   ├── js/
│   │   └── app.js             # 題庫讀取、分類篩選與互動邏輯
│   └── images/                # 存放網站圖示或冷知識配圖
├── facts/                     # 冷知識題庫主資料夾（每個分類一個 JSON 陣列檔）
│   ├── _template.json         # 冷知識新增範本（底線開頭檔案不會被網站讀取）
│   ├── biology.json           # 分類題庫：生物
│   └── science.json           # 分類題庫：科學
├── index.html                 # 網頁主骨架
├── index.json                 # 題庫總目錄（由系統自動生成，請勿手動修改）
└── README.md                  # 專案說明文件
```

---

## ✍️ 如何新增冷知識？

### 1. 在現有分類新增題目
直接打開 `facts/` 底下對應的分類檔案（例如 `facts/biology.json`），在陣列 `[ ... ]` 內新增一筆物件即可（注意物件之間需用逗號 `,` 分隔，最後一筆後面不加逗號）：

```json
[
  {
    "category": "生物",
    "title": "冷知識標題",
    "image": "assets/images/example.jpg",
    "detail": "這裡填寫詳細的冷知識解說內容（若無配圖可省略 image 欄位）。"
  }
]
```

### 2. 新增全新的分類檔案
1. 複製 `facts/_template.json` 並重新命名為英文分類名稱（例如 `facts/history.json`）。
2. 同步至 `assets/js/app.js` 最上方的 `categoryNames` 物件中補上對應的中文名稱（如 `history: "歷史"`）。
3. 將檔案 Commit 並 Push 後，GitHub Actions 約會在 15～20 秒內自動更新 `index.json` 並上線。

---

## 💻 本機開發與預覽

由於網頁透過 `fetch()` 動態讀取 `.json` 檔案，瀏覽器安全機制會阻擋直接雙擊開啟 `index.html`。若要在電腦本機測試：

1. 使用 **Visual Studio Code** 開啟整個 `Fun-Facts` 資料夾。
2. 安裝並啟用 **Live Server** 擴充功能。
3. 點擊右下角 **`Go Live`** 透過本機伺服器預覽畫面。
