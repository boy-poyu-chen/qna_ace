# 健康 ACE 可動原型 (QnA ACE)

uniopen App「健康 ACE」可動原型，Demo 用，資料皆為 mock。涵蓋：

- **健康 ACE 首頁**：健康行動值、今日健康行動（Active / Control / Eat）
- **AI 飲食小幫手**（Eat 均衡飲食）：一進來只有歡迎訊息；一般提問以文字回覆，要求推薦時才給商品卡，第一次推薦即完成每日任務 +5 健康行動值；可開啟商品詳情（營養標示、多推薦／少推薦）
- **每日快問快答**（健康行動值卡片右上角入口）：每日 5 題是非題、每題 10 秒，答錯即結束，可領取已累積的健康行動值

三個流程共用同一個健康行動值。

## 線上瀏覽

https://boy-poyu-chen.github.io/qna_ace/

## 檔案說明

| 檔案 | 說明 |
| --- | --- |
| `index.html` | 打包後可直接開啟的單檔原型（GitHub Pages 服務的就是這支） |
| `健康ACE可動原型.dc.html` | Claude Design 原始檔，需搭配 `support.js` 與 `ds/` |
| `support.js` | Design container 執行環境 |
| `ds/uniopenappdesignsystem_5a6322/` | uniopen App Design System（CSS／bundle） |
| `.nojekyll` | 讓 GitHub Pages 不要過濾 `_` 與 `.` 開頭的路徑 |

前一版「每日快問快答（10 題）」單獨原型保留在 git 歷史中。

## 本機預覽

```sh
python3 -m http.server 8000
# 開 http://localhost:8000/index.html
```

`index.html` 會從 Google Fonts 載入 Poppins／Noto Sans TC，離線時改用系統字型。
