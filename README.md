# 至善永續影響力報告｜公開資料映射版

以至善基金會公開資料製作的非官方低擬真概念網站，用來示範如何讓 NPO 年度報告從單向成果揭露，走向可閱讀、可追溯、可互動的影響力責信入口。

> 本專案不代表至善基金會正式發布或認可。「未找到公開證據」不等於組織沒有執行或沒有成果。

## 兩種版本

- `app/`：React／vinext 互動原型。
- `docs/index.html`：無需安裝套件、可直接開啟的單一 HTML 版本，亦可供 GitHub Pages 使用。

## 內容範圍

- 2025 年度服務規模及口徑提醒。
- 投入、活動、產出、成果與影響的成果鏈。
- 2025 年報連結的九項服務方案。
- 九方案公開證據成熟度診斷。
- 原始來源、財務責信及資料品質提醒。
- 利害關係人意見與回應閉環概念。

## 本機執行互動版

需求：Node.js `>=22.13.0`。

```bash
pnpm install
pnpm run dev
```

建置檢查：

```bash
pnpm run build
```

## GitHub Pages

儲存庫設定中選擇：

1. `Settings` → `Pages`
2. Source 選擇 `Deploy from a branch`
3. Branch 選擇 `main`
4. Folder 選擇 `/docs`

## 主要公開來源

- [至善基金會年度報告專區](https://www.zhi-shan.org/annual)
- [2025 至善年報詳情頁](https://www.zhi-shan.org/report/3622)
- [至善基金會財務徵信](https://www.zhi-shan.org/credit)

資料查核日：2026-08-03。
