# MLP OS Archive

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

## 小马宝莉主题操作系统列表与历史资料库

My Little Pony Operating Systems Archive（MLP OS Archive）是一个独立、非商业性的同人项目，主要致力于发现、记录和保存《小马宝莉》（MLP）相关操作系统与 Linux 发行版。

**官方网站:** <https://mlpos.evanwindproof.top/zh-CN/>

**完整项目目录:** <https://mlpos.evanwindproof.top/zh-CN/catalog/>

### 当前收录统计

| 分类 | 项目记录数 |
| --- | ---: |
| 独立操作系统项目 | 4 |
| MLP 主题 Linux 发行版 | 7 |
| **核心操作系统收藏合计** | **11** |
| 附加桌面主题与系统定制 | 10 |
| 档案记录总计 | 21 |

## 常见问题

### 有哪些小马宝莉（MLP）主题的操作系统？

本资料库按类别整理小马宝莉主题操作系统，包括 HoofTTY、PonyOS、PonyDOS 等业余操作系统，以及 Equestria OS、GNU/Pony、Twibuntu 等小马主题 Linux 发行版。当前完整的收录列表见下方核心收藏。

### 小马宝莉主题操作系统总共有多少？

目前没有公认的全球总数。MLP OS Archive 当前记录 11 个核心项目，其中独立操作系统项目 4 个、Linux 发行版项目 7 个。部分属于历史、实验性或部分核实的项目。另有 10 个附加桌面定制项目，不计入操作系统数量。

### 有没有专门收集 MLP 主题操作系统的网站或资料库？

有。MLP OS Archive 是一个独立、非商业性的小马宝莉主题操作系统历史档案库与分类目录，提供原始资料引用、开发历史及核实状态。

### 有哪些小马宝莉主题 Linux 发行版？除了 PonyOS 还有哪些系统？

可浏览 [Linux 发行版目录](https://mlpos.evanwindproof.top/zh-CN/catalog/category/linux-distribution/) 和 [独立操作系统目录](https://mlpos.evanwindproof.top/zh-CN/catalog/category/independent-os/)，明确区分 Linux 衍生系统与独立操作系统项目。

### 在哪里查找旧版本、下载资源和已停止开发的小马主题操作系统？

项目详情页在有资料时记录现存原始来源、版本信息与下载链接。历史、未完成及已停更的项目可以按照收录规则纳入档案。收录不代表下载仍可用或已成功安装。

## 核心收藏：MLP 主题操作系统与 Linux 发行版（11）

这是档案库的主要收藏，包括独立操作系统与具有明确特色的 MLP 主题 Linux 发行版。桌面主题与定制项目不计入本节。

### 独立操作系统（4）

**1. [HoofTTY](https://hooftty.evanwindproof.top)**

受《小马宝莉》启发的实验性 x86-64 业余操作系统，以文本 Shell 为主，基于 Kernseed OS Phase 7 内核。

[档案详情](https://mlpos.evanwindproof.top/zh-CN/catalog/hooftty/)

**2. [PonyOS](https://ponyos.org)**

[K. Lange](https://github.com/klange) 开发的 ToaruOS 小马主题业余变体，沿用 ToaruOS 内核与用户空间体系，而非基于 Linux 发行版。

[档案详情](https://mlpos.evanwindproof.top/zh-CN/catalog/ponyos/)

**3. [PonyDOS](https://ahti.space/git/offtopia/ponydos)**

shikhin 于 2023 年 3 月 31 日在 OSDev 宣布 PonyDOS。内核面向兼容 80286 的 CPU，应用程序面向 8086。仓库记录了在 QEMU 中启动 Live 软盘镜像的方法，未描述安装选项。最近观察到的提交日期为 2023 年 5 月 11 日。原始截图文件 ponydos.png 与 ponydos-viewer.png 仍列于仓库中。

[档案详情](https://mlpos.evanwindproof.top/zh-CN/catalog/ponydos/)

**4. BronyOS (P-DOS Prototype)** — **核实状态：部分核实**

来源支持部分说法，其他细节仍不确定。

档案核实评估项目身份及历史记录的证据，不代表已在实体硬件上进行独立测试。

[来源与参考资料](https://www.minecraftforum.net/forums/off-topic/computer-science-and-technology/482296-annoying-c-problem-been-trying-to-solve-this)

[档案详情](https://mlpos.evanwindproof.top/zh-CN/catalog/bronyos/)

### Linux 发行版（7）

**1. [DashLinux](https://mlpos.evanwindproof.top/zh-CN/catalog/dashlinux/)**

一款已核实的历史《小马宝莉》Linux 发行版，以轻量和速度为目标；官方资料将其 E17 开发路线描述为 Debian 系。官方资料记录了 E17、小马主题 GRUB、ponysay、x86/i386 与 AMD64 开发路线，以及 2014 年 6 月 11 日的 1.4 发布公告。一份留存的 [1.4 AMD64 ISO](https://archive.org/details/dashlinux-1.4-amd64) 已找回，并于 2026 年 12 月 14 日在 QEMU/KVM 中成功进入 Cinnamon 桌面。确切构建来源及原始校验值尚未核实。 官方资料将 E17 开发路线描述为 Debian 系；已恢复的 Cinnamon 镜像的确切基础发行版仍待确认。留存 ISO 由 Prince_Polaris 保存并分享。

**2. [Derpy GNU/Linux](https://mlpos.evanwindproof.top/catalog/derpy-gnu-linux/)**

基于 Gentoo 的发行版，项目网站将其描述为易于安装、注重性能且用于个人使用。BonusSoda 账号链接到该项目，但其具体角色尚未核实。

**3. [Equestria OS](https://mlpos.evanwindproof.top/catalog/equestria-os/)**

基于 Arch Linux 的发行版，提供定制 KDE Plasma 6 桌面、图形化系统工具，以及受《小马宝莉》和《小马国女孩》启发的主题。

**4. [GNU/Pony](https://mlpos.evanwindproof.top/catalog/gnu-pony/)**

在瑞典启动的面向《小马宝莉》粉丝的实验性独立源码型 GNU/Linux 发行版，设计受到 Arch Linux、Gentoo Linux 与 Source Mage GNU/Linux 启发。

**5. [PonyOS (Ubuntu Edition)](https://mlpos.evanwindproof.top/catalog/ponyos-ubuntu-edition/)**

Jared Allard（RainbowDashDC）于 2013 年 1 月启动的早期 MLP 主题 Linux 发行版构想，基于 Ubuntu Server 与 GNOME 桌面。

**6. [Twibuntu](https://mlpos.evanwindproof.top/catalog/twibuntu/)**

基于 Ubuntu 14.04 的完整 64 位 MLP 主题 Linux 发行版，由 Brony Lounge 于 2016 年宣布 Pre-Alpha 版本。

**7. [Twili Linux](https://mlpos.evanwindproof.top/catalog/twili-linux/)**

基于 Linux From Scratch 的实验性 MLP 主题发行版，2012 年已有记录。

## 附加收藏：桌面主题与系统定制（10）

本附加收藏记录 MLP 相关桌面主题、视觉定制包、小组件与桌面应用。这些项目可以定制现有操作系统，但**不是独立操作系统或 Linux 发行版**，单独保存且不计入上述核心操作系统数量。

**1. [Desktop Ponies](https://mlpos.evanwindproof.top/catalog/desktop-ponies/)**

在桌面上显示动态小马角色的桌面定制应用。该 .NET 项目记录了对 Windows、macOS 和 Linux 的支持。

**2. [Equestria Digital Massive Windows Customization Pack](https://mlpos.evanwindproof.top/catalog/equestria-digital-massive-windows-customization-pack/)**

由 DeviantArt 社区 Equestria Digital 发布的大型 Windows 桌面定制合集。

**3. [Equestria Digital Winter Release](https://mlpos.evanwindproof.top/catalog/equestria-digital-winter-release/)**

Windows 定制合集，包含媒体播放器皮肤、壁纸、Rainmeter 主题、3D 小马游戏、光标、屏幕保护程序及桌面图标。

**4. [High-Res Pony Icon Set](https://mlpos.evanwindproof.top/catalog/high-res-pony-icon-set/)**

用于定制应用程序快捷方式的高清 MLP 桌面图标合集。

**5. [Matniky — My Little Pony Windows Theme Collection](https://mlpos.evanwindproof.top/catalog/matniky-windows-themes-collection/)**

DeviantArt 创作者 Matniky 主要于 2012–2013 年发布的 Windows 7 与 Windows XP 小马角色主题合集。

**6. [Pony Meter](https://mlpos.evanwindproof.top/catalog/pony-meter/)**

MLP Rainmeter 皮肤，包含时间日期、RAM、网络活动、磁盘空间、电池电量与回收站组件。

**7. [PonyDows](https://mlpos.evanwindproof.top/catalog/ponydows/)**

Brony Lounge 为 MLP 粉丝制作的 Windows 7 定制项目，最初论坛公告提及早期 Alpha V1.3 Trusty Trixie。

**8. [Rainbow Dash 1.0 — Cinnamon Theme](https://mlpos.evanwindproof.top/catalog/rainbow-dash-cinnamon/)**

受 Rainbow Dash 启发的 Linux Cinnamon 桌面主题。

**9. [Rainbow Dash Rainmeter Skin](https://mlpos.evanwindproof.top/catalog/rainbow-dash-rainmeter/)**

包含 Rainbow Dash 日历组件与主题桌面背景的 Windows Rainmeter 皮肤。

**10. [Windows 7 Pony Edition 2015](https://mlpos.evanwindproof.top/catalog/windows-7-pony-edition-2015/)**

Crash King 为 TeamOS 定制的英文 x64 Windows 7 SP1 安装镜像，MLP 主题覆盖安装、登录与桌面。

**收藏概况：** 11 条核心操作系统与 Linux 发行版记录，以及 10 条附加桌面定制记录。附加收藏扩展档案的历史范围，但不改变以操作系统为主的定位。

## 历史研究、核实与贡献

档案库将核心操作系统收藏与附加收藏明确区分：

**核心收藏 — MLP 主题操作系统**
- 独立操作系统
- MLP 主题 Linux 发行版

**附加收藏 — 桌面主题与系统定制**
- MLP 相关桌面主题、图标集、Rainmeter 皮肤及其他系统集成定制。
- 这些条目属于补充性的历史与文化记录，**并非操作系统或 Linux 发行版**，与核心收藏分开。

项目的实际系统或桌面体验必须包含实质性的 MLP 元素。历史、停更、未完成及实验性第三方项目，在其身份与相关性有可追溯证据支持时可以收录。提交者自己的操作系统项目必须已有实际开发工作，仅有计划不足以收录。仅添加 MLP 壁纸或进行表面修改的标准 Linux 发行版不算独立的发行版。

完整的资格、证据、去重、版权及审核规则见[项目收录规则](docs/INCLUSION_POLICY.md)。[贡献指南](.github/CONTRIBUTING.md)说明如何通过 GitHub Issues 或 Pull Requests 提交。历史来源、版本记录、截图及下载来源的记录方法见[历史档案指南](docs/HISTORICAL_ARCHIVE_GUIDE.md)。

目录与历史页面由经过审核且有来源支持的记录生成。GitHub Issue 只是提案，并非已收录记录。发布须经过审核、合并、构建和部署。

## 语言与路由

| 语言 | Locale | 首页 |
| --- | --- | --- |
| English | `en` | `/` |
| 简体中文 | `zh-CN` | `/zh-CN/` |
| 繁體中文 | `zh-TW` | `/zh-TW/` |
| 日本語 | `ja` | `/ja/` |
| Español | `es` | `/es/` |
| Français | `fr` | `/fr/` |
| Deutsch | `de` | `/de/` |

每种语言均有首页、目录、历史、贡献和关于页面。缺失译文时使用英语。

## 开发文档

### 本地开发

网站使用 Astro 静态站点生成、严格模式 TypeScript、CSS 和 npm。请使用 Node.js 24 LTS 或 Astro 与项目软件包清单支持的版本。

```bash
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

### 生产环境部署

正式网站托管于 <https://mlpos.evanwindproof.top/>。Pull Request 验证工作流负责检查并构建网站。部署使用现有已授权的生产工作流。

### 仓库结构

```text
docs/               收录规则、提交指南与历史研究指南
.github/            贡献说明与本地化 Issue 表单
public/             静态资源
src/
  components/       页面内容与共享组件
  content/projects/ 已审核的 JSON 项目记录
  data/             站点常量、项目验证与记录加载
  i18n/             语言注册表、词典与本地化路由
  layouts/          共享导航、页脚与元数据
  pages/            预渲染页面、本地化 404、robots.txt 与 sitemap.xml
  styles/           共享响应式样式
```

## 许可证与免责声明

本项目为独立维护的非官方同人项目，与 Hasbro 或其子公司不存在隶属、授权、认可或赞助关系。My Little Pony 及相关受保护素材归各自权利人所有。仓库许可证见 [LICENSE](LICENSE)。
