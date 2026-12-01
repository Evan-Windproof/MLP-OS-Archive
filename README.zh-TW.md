# MLP OS Archive

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md)

My Little Pony Operating Systems Archive（MLP OS Archive）是一個獨立、非商業性的同人專案，主要致力於發現、記錄與保存《彩虹小馬》（MLP）相關作業系統及 Linux 發行版。

檔案庫將核心作業系統收藏與附加收藏明確區分：

**核心收藏 — MLP 主題作業系統**
- 獨立作業系統
- MLP 主題 Linux 發行版

**附加收藏 — 桌面主題與系統自訂**
- MLP 相關桌面主題、圖示集、Rainmeter 面板與其他系統整合自訂項目。
- 這些條目是補充性的歷史與文化紀錄，**並非作業系統或 Linux 發行版**，與核心收藏分開。

專案的實際系統或桌面體驗必須包含實質的 MLP 元素。歷史、停止維護、未完成及實驗性第三方專案，在其身分與關聯性有可追溯證據支持時可予收錄。提交者自己的作業系統專案必須已有實際開發成果，僅有計畫並不足夠。只加入 MLP 桌布或表面修改的標準 Linux 發行版不算獨立的發行版。

完整的資格、證據、重複項目、著作權及審查規則見[專案收錄規則](docs/INCLUSION_POLICY.md)。[貢獻指南](.github/CONTRIBUTING.md)說明如何透過 GitHub Issues 或 Pull Requests 提交。歷史來源、版本紀錄、截圖及下載來源的記錄方式見[歷史檔案指南](docs/HISTORICAL_ARCHIVE_GUIDE.md)。

## 語言與路由

| 語言 | Locale | 首頁 |
| --- | --- | --- |
| English | `en` | `/` |
| 简体中文 | `zh-CN` | `/zh-CN/` |
| 繁體中文 | `zh-TW` | `/zh-TW/` |
| 日本語 | `ja` | `/ja/` |
| Español | `es` | `/es/` |
| Français | `fr` | `/fr/` |

各語言均有首頁、目錄、歷史、貢獻及關於頁面。缺少譯文時使用英文。

## 本機開發

網站使用 Astro 靜態網站生成、嚴格模式 TypeScript、CSS 與 npm。請使用 Node.js 24 LTS 或 Astro 與套件清單支援的版本。

```bash
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

## 正式環境部署

正式網站託管於 <https://mlpos.evanwindproof.top/>。Pull Request 驗證工作流程會檢查及建置網站。部署請使用既有授權的正式環境工作流程。

## 儲存庫結構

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

目錄與歷史頁面由已審查且有來源支持的紀錄生成。GitHub Issue 僅為提案，並非已收錄紀錄。發布須經審查、合併、建置及部署。

本專案為獨立維護的非官方同人專案，與 Hasbro 或其子公司並無隸屬、授權、認可或贊助關係。My Little Pony 及相關受保護素材屬各權利人所有。儲存庫授權見 [LICENSE](LICENSE)。

## 核心收藏：MLP 主題作業系統與 Linux 發行版（10）

這是檔案庫的主要收藏，包含獨立作業系統及具有明確特色的 MLP 主題 Linux 發行版。桌面主題與自訂專案不計入本節。

### 獨立作業系統（4）

**1. [HoofTTY](https://hooftty.evanwindproof.top)**

受《彩虹小馬》啟發的實驗性 x86-64 業餘作業系統，以文字 Shell 為主，基於 Kernseed OS Phase 7 核心。

**2. [PonyOS](https://ponyos.org)**

[K. Lange](https://github.com/klange) 開發的 ToaruOS 小馬主題業餘變體，沿用 ToaruOS 核心與使用者空間體系，而非基於 Linux 發行版。

**3. [PonyDOS](https://ahti.space/git/offtopia/ponydos)**

shikhin 於 2023 年 3 月 31 日在 OSDev 宣布 PonyDOS。核心以相容 80286 的 CPU 為目標，應用程式以 8086 為目標。儲存庫記載在 QEMU 啟動 Live 軟碟映像檔的方法，未描述安裝選項。最近觀察到的提交日期為 2023 年 5 月 11 日。原始截圖檔案 ponydos.png 與 ponydos-viewer.png 仍列於儲存庫中。

**4. BronyOS (P-DOS Prototype)** — **查證狀態：部分查證**

來源支持部分說法，其他細節仍不確定。

檔案查證評估專案身分及歷史紀錄的證據，不代表已在實體硬體上進行獨立測試。

[來源與參考資料](https://www.minecraftforum.net/forums/off-topic/computer-science-and-technology/482296-annoying-c-problem-been-trying-to-solve-this)

### Linux 發行版（6）

**1. [Derpy GNU/Linux](https://mlpos.evanwindproof.top/catalog/derpy-gnu-linux/)**

基於 Gentoo 的發行版，專案網站將其描述為易於安裝、注重效能且供個人使用。BonusSoda 帳號連結至該專案，但其具體角色尚未查證。

**2. [Equestria OS](https://mlpos.evanwindproof.top/catalog/equestria-os/)**

基於 Arch Linux 的發行版，提供自訂 KDE Plasma 6 桌面、圖形化系統工具，以及受《彩虹小馬》和 Equestria Girls 啟發的主題。

**3. [GNU/Pony](https://mlpos.evanwindproof.top/catalog/gnu-pony/)**

在瑞典啟動、面向《彩虹小馬》粉絲的實驗性獨立原始碼型 GNU/Linux 發行版，設計受到 Arch Linux、Gentoo Linux 與 Source Mage GNU/Linux 啟發。

**4. [PonyOS (Ubuntu Edition)](https://mlpos.evanwindproof.top/catalog/ponyos-ubuntu-edition/)**

Jared Allard（RainbowDashDC）於 2013 年 1 月啟動的早期 MLP 主題 Linux 發行版構想，基於 Ubuntu Server 與 GNOME 桌面。

**5. [Twibuntu](https://mlpos.evanwindproof.top/catalog/twibuntu/)**

基於 Ubuntu 14.04 的完整 64 位元 MLP 主題 Linux 發行版，由 Brony Lounge 於 2016 年宣布 Pre-Alpha 版本。

**6. [Twili Linux](https://mlpos.evanwindproof.top/catalog/twili-linux/)**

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

---

**收藏概況：** 10 筆核心作業系統與 Linux 發行版紀錄，以及 10 筆附加桌面自訂紀錄。附加收藏擴展檔案的歷史範圍，但不改變以作業系統為主的定位。
