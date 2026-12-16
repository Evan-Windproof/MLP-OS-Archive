# MLP OS Archive

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

## 彩虹小馬主題作業系統列表與歷史資料庫

My Little Pony Operating Systems Archive（MLP OS Archive）是一個獨立、非商業性的同人專案，主要致力於發現、記錄與保存《彩虹小馬》（MLP）相關作業系統及 Linux 發行版。

**官方網站:** <https://mlpos.evanwindproof.top/zh-TW/>

**完整專案目錄:** <https://mlpos.evanwindproof.top/zh-TW/catalog/>

### 目前收錄統計

| 分類 | 專案紀錄數 |
| --- | ---: |
| 獨立作業系統專案 | 4 |
| MLP 主題 Linux 發行版 | 7 |
| **核心作業系統收藏合計** | **11** |
| 附加桌面主題與系統自訂 | 10 |
| 檔案紀錄總計 | 21 |

## 常見問題

### 有哪些彩虹小馬（MLP）主題的作業系統？

本資料庫分類整理彩虹小馬主題作業系統，包括 HoofTTY、PonyOS、PonyDOS 等業餘作業系統，以及 Equestria OS、GNU/Pony、Twibuntu 等小馬主題 Linux 發行版。完整的現有收錄列表見下方核心收藏。

### 彩虹小馬主題作業系統總共有多少？

目前沒有公認的全球總數。MLP OS Archive 目前記錄 11 個核心專案，其中獨立作業系統專案 4 個、Linux 發行版專案 7 個。部分為歷史、實驗性或部分查證的專案。另有 10 筆附加桌面自訂紀錄，不計入作業系統數量。

### 有沒有專門收集 MLP 主題作業系統的網站或資料庫？

有。MLP OS Archive 是獨立、非商業性的彩虹小馬主題作業系統歷史檔案庫與分類目錄，提供原始資料來源、開發歷史及查證資訊。

### 有哪些彩虹小馬主題 Linux 發行版？除了 PonyOS 還有哪些系統？

可瀏覽 [Linux 發行版目錄](https://mlpos.evanwindproof.top/zh-TW/catalog/category/linux-distribution/) 與 [獨立作業系統目錄](https://mlpos.evanwindproof.top/zh-TW/catalog/category/independent-os/)，區分 Linux 衍生系統與獨立作業系統專案。

### 在哪裡查找舊版本、下載資源與已停止開發的小馬主題作業系統？

專案詳細頁面在有資料時記錄現存原始來源、版本資訊與下載連結。歷史、未完成與停止維護的專案可依收錄規則納入檔案。收錄不代表下載仍可使用或已成功安裝。

## 核心收藏：MLP 主題作業系統與 Linux 發行版（11）

這是檔案庫的主要收藏，包含獨立作業系統及具有明確特色的 MLP 主題 Linux 發行版。桌面主題與自訂專案不計入本節。

### 獨立作業系統（4）

**1. [HoofTTY](https://hooftty.evanwindproof.top)**

受《彩虹小馬》啟發的實驗性 x86-64 業餘作業系統，以文字 Shell 為主，基於 Kernseed OS Phase 7 核心。

[檔案詳情](https://mlpos.evanwindproof.top/zh-TW/catalog/hooftty/)

**2. [PonyOS](https://ponyos.org)**

[K. Lange](https://github.com/klange) 開發的 ToaruOS 小馬主題業餘變體，沿用 ToaruOS 核心與使用者空間體系，而非基於 Linux 發行版。

[檔案詳情](https://mlpos.evanwindproof.top/zh-TW/catalog/ponyos/)

**3. [PonyDOS](https://ahti.space/git/offtopia/ponydos)**

shikhin 於 2023 年 3 月 31 日在 OSDev 宣布 PonyDOS。核心以相容 80286 的 CPU 為目標，應用程式以 8086 為目標。儲存庫記載在 QEMU 啟動 Live 軟碟映像檔的方法，未描述安裝選項。最近觀察到的提交日期為 2023 年 5 月 11 日。原始截圖檔案 ponydos.png 與 ponydos-viewer.png 仍列於儲存庫中。

[檔案詳情](https://mlpos.evanwindproof.top/zh-TW/catalog/ponydos/)

**4. BronyOS (P-DOS Prototype)** — **查證狀態：部分查證**

來源支持部分說法，其他細節仍不確定。

檔案查證評估專案身分及歷史紀錄的證據，不代表已在實體硬體上進行獨立測試。

[來源與參考資料](https://www.minecraftforum.net/forums/off-topic/computer-science-and-technology/482296-annoying-c-problem-been-trying-to-solve-this)

[檔案詳情](https://mlpos.evanwindproof.top/zh-TW/catalog/bronyos/)

### Linux 發行版（7）

**1. [DashLinux](https://mlpos.evanwindproof.top/zh-TW/catalog/dashlinux/)**

一款已查證的歷史《彩虹小馬》Linux 發行版，以輕量與速度為目標；官方資料將其 E17 開發路線描述為 Debian 系。官方資料記錄了 E17、小馬主題 GRUB、ponysay、x86/i386 與 AMD64 開發路線，以及 2014 年 6 月 11 日的 1.4 發布公告。一份留存的 [1.4 AMD64 ISO](https://archive.org/details/dashlinux-1.4-amd64) 已找回，並於 2026 年 12 月 14 日在 QEMU/KVM 中成功進入 Cinnamon 桌面。確切建置來源及原始校驗值尚未查證。 官方資料將 E17 開發路線描述為 Debian 系；已找回的 Cinnamon 映像檔確切基礎發行版仍待確認。留存 ISO 由 Prince_Polaris 保存並分享。

**2. [Derpy GNU/Linux](https://mlpos.evanwindproof.top/catalog/derpy-gnu-linux/)**

基於 Gentoo 的發行版，專案網站將其描述為易於安裝、注重效能且供個人使用。BonusSoda 帳號連結至該專案，但其具體角色尚未查證。

**3. [Equestria OS](https://mlpos.evanwindproof.top/catalog/equestria-os/)**

基於 Arch Linux 的發行版，提供自訂 KDE Plasma 6 桌面、圖形化系統工具，以及受《彩虹小馬》和 Equestria Girls 啟發的主題。

**4. [GNU/Pony](https://mlpos.evanwindproof.top/catalog/gnu-pony/)**

在瑞典啟動、面向《彩虹小馬》粉絲的實驗性獨立原始碼型 GNU/Linux 發行版，設計受到 Arch Linux、Gentoo Linux 與 Source Mage GNU/Linux 啟發。

**5. [PonyOS (Ubuntu Edition)](https://mlpos.evanwindproof.top/catalog/ponyos-ubuntu-edition/)**

Jared Allard（RainbowDashDC）於 2013 年 1 月啟動的早期 MLP 主題 Linux 發行版構想，基於 Ubuntu Server 與 GNOME 桌面。

**6. [Twibuntu](https://mlpos.evanwindproof.top/catalog/twibuntu/)**

基於 Ubuntu 14.04 的完整 64 位元 MLP 主題 Linux 發行版，由 Brony Lounge 於 2016 年宣布 Pre-Alpha 版本。

**7. [Twili Linux](https://mlpos.evanwindproof.top/catalog/twili-linux/)**

基於 Linux From Scratch 的實驗性 MLP 主題發行版，2012 年已有紀錄。

## 附加收藏：桌面主題與系統自訂（10）

本附加收藏記錄 MLP 相關桌面主題、視覺自訂套件、小工具與桌面應用程式。這些專案可以自訂既有作業系統，但**不是獨立作業系統或 Linux 發行版**，分開保存且不計入上述核心作業系統數量。

**1. [Desktop Ponies](https://mlpos.evanwindproof.top/catalog/desktop-ponies/)**

在桌面顯示動態小馬角色的桌面自訂應用程式。該 .NET 專案記載支援 Windows、macOS 與 Linux。

**2. [Equestria Digital Massive Windows Customization Pack](https://mlpos.evanwindproof.top/catalog/equestria-digital-massive-windows-customization-pack/)**

由 DeviantArt 社群 Equestria Digital 發布的大型 Windows 桌面自訂合集。

**3. [Equestria Digital Winter Release](https://mlpos.evanwindproof.top/catalog/equestria-digital-winter-release/)**

Windows 自訂合集，包含媒體播放器面板、桌布、Rainmeter 主題、3D 小馬遊戲、游標、螢幕保護程式及桌面圖示。

**4. [High-Res Pony Icon Set](https://mlpos.evanwindproof.top/catalog/high-res-pony-icon-set/)**

用於自訂應用程式捷徑的高解析度 MLP 桌面圖示合集。

**5. [Matniky — My Little Pony Windows Theme Collection](https://mlpos.evanwindproof.top/catalog/matniky-windows-themes-collection/)**

DeviantArt 創作者 Matniky 主要於 2012–2013 年發布的 Windows 7 與 Windows XP 小馬角色主題合集。

**6. [Pony Meter](https://mlpos.evanwindproof.top/catalog/pony-meter/)**

MLP Rainmeter 面板，包含時間日期、RAM、網路活動、磁碟空間、電池電量與資源回收筒小工具。

**7. [PonyDows](https://mlpos.evanwindproof.top/catalog/ponydows/)**

Brony Lounge 為 MLP 粉絲製作的 Windows 7 自訂專案，最初論壇公告提及早期 Alpha V1.3 Trusty Trixie。

**8. [Rainbow Dash 1.0 — Cinnamon Theme](https://mlpos.evanwindproof.top/catalog/rainbow-dash-cinnamon/)**

受 Rainbow Dash 啟發的 Linux Cinnamon 桌面主題。

**9. [Rainbow Dash Rainmeter Skin](https://mlpos.evanwindproof.top/catalog/rainbow-dash-rainmeter/)**

包含 Rainbow Dash 行事曆小工具與主題桌面背景的 Windows Rainmeter 面板。

**10. [Windows 7 Pony Edition 2015](https://mlpos.evanwindproof.top/catalog/windows-7-pony-edition-2015/)**

Crash King 為 TeamOS 自訂的英文 x64 Windows 7 SP1 安裝映像檔，MLP 主題涵蓋安裝、登入與桌面。

**收藏概況：** 11 筆核心作業系統與 Linux 發行版紀錄，以及 10 筆附加桌面自訂紀錄。附加收藏擴展檔案的歷史範圍，但不改變以作業系統為主的定位。

## 歷史研究、查證與貢獻

檔案庫將核心作業系統收藏與附加收藏明確區分：

**核心收藏 — MLP 主題作業系統**
- 獨立作業系統
- MLP 主題 Linux 發行版

**附加收藏 — 桌面主題與系統自訂**
- MLP 相關桌面主題、圖示集、Rainmeter 面板與其他系統整合自訂項目。
- 這些條目是補充性的歷史與文化紀錄，**並非作業系統或 Linux 發行版**，與核心收藏分開。

專案的實際系統或桌面體驗必須包含實質的 MLP 元素。歷史、停止維護、未完成及實驗性第三方專案，在其身分與關聯性有可追溯證據支持時可予收錄。提交者自己的作業系統專案必須已有實際開發成果，僅有計畫並不足夠。只加入 MLP 桌布或表面修改的標準 Linux 發行版不算獨立的發行版。

完整的資格、證據、重複項目、著作權及審查規則見[專案收錄規則](docs/INCLUSION_POLICY.md)。[貢獻指南](.github/CONTRIBUTING.md)說明如何透過 GitHub Issues 或 Pull Requests 提交。歷史來源、版本紀錄、截圖及下載來源的記錄方式見[歷史檔案指南](docs/HISTORICAL_ARCHIVE_GUIDE.md)。

目錄與歷史頁面由已審查且有來源支持的紀錄生成。GitHub Issue 僅為提案，並非已收錄紀錄。發布須經審查、合併、建置及部署。

## 語言與路由

| 語言 | Locale | 首頁 |
| --- | --- | --- |
| English | `en` | `/` |
| 简体中文 | `zh-CN` | `/zh-CN/` |
| 繁體中文 | `zh-TW` | `/zh-TW/` |
| 日本語 | `ja` | `/ja/` |
| Español | `es` | `/es/` |
| Français | `fr` | `/fr/` |
| Deutsch | `de` | `/de/` |

各語言均有首頁、目錄、歷史、貢獻及關於頁面。缺少譯文時使用英文。

## 開發文件

### 本機開發

網站使用 Astro 靜態網站生成、嚴格模式 TypeScript、CSS 與 npm。請使用 Node.js 24 LTS 或 Astro 與套件清單支援的版本。

```bash
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

### 正式環境部署

正式網站託管於 <https://mlpos.evanwindproof.top/>。Pull Request 驗證工作流程會檢查及建置網站。部署請使用既有授權的正式環境工作流程。

### 儲存庫結構

```text
docs/               收錄規則、提交指南與歷史研究指南
.github/            貢獻說明與在地化 Issue 表單
public/             靜態資源
src/
  components/       頁面內容與共用元件
  content/projects/ 已審查的 JSON 專案紀錄
  data/             網站常數、專案驗證與紀錄載入
  i18n/             語言登錄、字典與在地化路由
  layouts/          共用導覽、頁尾與中繼資料
  pages/            預先產生的頁面、在地化 404、robots.txt 與 sitemap.xml
  styles/           共用響應式樣式
```

## 授權與免責聲明

本專案為獨立維護的非官方同人專案，與 Hasbro 或其子公司並無隸屬、授權、認可或贊助關係。My Little Pony 及相關受保護素材屬各權利人所有。儲存庫授權見 [LICENSE](LICENSE)。
