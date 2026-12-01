# MLP OS Archive

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md)

My Little Pony Operating Systems Archive is an independent, non-commercial fan project dedicated primarily to discovering, documenting, and preserving My Little Pony (MLP)-related operating systems and Linux distributions.

The archive separates its core operating-system collection from a supplementary collection:

**Core collection — MLP-themed operating systems**
- Independent operating systems
- MLP-themed Linux distributions

**Supplementary collection — Desktop Themes & Customizations**
- Desktop themes, icon sets, Rainmeter skins, and other OS-integrated customizations related to MLP.
- These entries are supplementary historical and cultural records. They are **not operating systems or Linux distributions** and are kept separate from the core operating-system collection.

Projects must contain substantive MLP elements in their actual system or desktop experience. Historical, discontinued, unfinished, and experimental third-party projects may qualify when their identity and relevance are supported by traceable evidence. A submitter's own OS project must have actual development work; a plan alone is not enough. A standard Linux distribution with only an MLP wallpaper or superficial changes does not qualify as a distinct distribution.

Read the [Project Inclusion Policy](docs/INCLUSION_POLICY.md) for the complete eligibility, evidence, duplicate, copyright, and review rules. The [contribution guide](.github/CONTRIBUTING.md) explains how to submit through GitHub Issues or pull requests. Historical sources, release records, screenshots, and download provenance are documented in the [historical archive guide](docs/HISTORICAL_ARCHIVE_GUIDE.md).

## Languages and routes

| Language | Locale | Home |
| --- | --- | --- |
| English | `en` | `/` |
| 简体中文 | `zh-CN` | `/zh-CN/` |
| 繁體中文 | `zh-TW` | `/zh-TW/` |
| 日本語 | `ja` | `/ja/` |
| Español | `es` | `/es/` |
| Français | `fr` | `/fr/` |

Each language has Home, Catalog, History, Contribute, and About pages. English is the fallback for missing copy.

## Local development

The site uses Astro static site generation, strict TypeScript, CSS, and npm. Use Node.js 24 LTS or a version supported by Astro and the package manifest.

```bash
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

## Production deployment

The production site is hosted at <https://mlpos.evanwindproof.top/>. The pull-request validation workflow checks and builds the site. Deploy using the existing authorized production workflow.

## Repository structure

```text
docs/               Inclusion policy, submission guide, and historical research guidance
.github/            Contribution instructions and localized issue forms
public/             Static assets
src/
  components/       Page content and shared components
  content/projects/ Reviewed project records as JSON
  data/             Site constants, project validation, and record loading
  i18n/             Locale registry, dictionaries, and localized routes
  layouts/          Shared navigation, footer, and metadata
  pages/            Prerendered pages, localized 404s, robots.txt, and sitemap.xml
  styles/           Shared responsive styles
```

The catalog and History page are generated from reviewed, source-backed records. A GitHub Issue is a proposal, not an accepted record. Publication occurs after review, merge, build, and deployment.

This is an unofficial, independently maintained fan project. It is not affiliated with, authorized, endorsed by, or sponsored by Hasbro or its subsidiaries. My Little Pony and related protected materials belong to their respective rights holders. See [LICENSE](LICENSE) for the repository license.

## Core collection: MLP-themed operating systems and Linux distributions (10)

This is the archive's primary collection. It includes independent operating systems and distinct MLP-themed Linux distributions. Desktop themes and customization projects are not counted in this section.

### Independent operating systems (4)

**1. [HoofTTY](https://hooftty.evanwindproof.top)**

A My Little Pony-inspired experimental x86-64 hobby operating system with a text-first shell, built on the Kernseed OS Phase 7 kernel foundation.

**2. [PonyOS](https://ponyos.org)**

[K. Lange](https://github.com/klange)’s pony-themed hobby variant of ToaruOS. It uses the ToaruOS kernel and userland lineage instead of a Linux distribution base.

**3. [PonyDOS](https://ahti.space/git/offtopia/ponydos)**

shikhin announced PonyDOS on OSDev on March 31, 2023. The kernel targets 80286-compatible CPUs and applications target the 8086. The repository documents booting a live floppy image in QEMU and describes no installation option. Its latest observed commit is dated May 11, 2023. The original screenshot files ponydos.png and ponydos-viewer.png remain listed in the repository.

**4. BronyOS (P-DOS Prototype)** — **Verification status: Partially verified**

Sources support some claims. Other details remain uncertain.

Archive verification evaluates evidence for the project’s identity and historical record. The status does not certify independent testing on physical hardware.

[Sources and references](https://www.minecraftforum.net/forums/off-topic/computer-science-and-technology/482296-annoying-c-problem-been-trying-to-solve-this)

### Linux distributions (6)

**1. [Derpy GNU/Linux](https://mlpos.evanwindproof.top/catalog/derpy-gnu-linux/)**

A Gentoo-based distribution described on its project site as easy to install, focused on performance and made for personal use. The BonusSoda account links to the project; its exact role remains unverified.

**2. [Equestria OS](https://mlpos.evanwindproof.top/catalog/equestria-os/)**

An Arch Linux distribution with a customized KDE Plasma 6 desktop, graphical system utilities, and themes inspired by My Little Pony and Equestria Girls.

**3. [GNU/Pony](https://mlpos.evanwindproof.top/catalog/gnu-pony/)**

An experimental, independent source-based GNU/Linux distribution started in Sweden for My Little Pony fans. Its design drew inspiration from Arch Linux, Gentoo Linux and Source Mage GNU/Linux.

**4. [PonyOS (Ubuntu Edition)](https://mlpos.evanwindproof.top/catalog/ponyos-ubuntu-edition/)**

An early My Little Pony-themed Linux distribution concept started in January 2013 by Jared Allard (RainbowDashDC), based on Ubuntu Server with the GNOME desktop.

**5. [Twibuntu](https://mlpos.evanwindproof.top/catalog/twibuntu/)**

A complete 64-bit Ubuntu 14.04-based Linux distribution with a My Little Pony theme, announced by Brony Lounge in 2016 as a Pre-Alpha release.

**6. [Twili Linux](https://mlpos.evanwindproof.top/catalog/twili-linux/)**

An experimental My Little Pony-themed distribution based on Linux From Scratch, documented in 2012.

## Supplementary collection: Desktop Themes & Customizations (10)

This is an auxiliary collection that documents MLP-related desktop themes, visual customization packs, widgets, and desktop applications. These projects may customize an existing operating system, but they are **not independent operating systems or Linux distributions**. They are preserved separately and are not included in the core operating-system count above.

**1. [Desktop Ponies](https://mlpos.evanwindproof.top/catalog/desktop-ponies/)**

A desktop customization application that places animated My Little Pony characters on the desktop. The .NET project documents support for Windows, macOS, and Linux.

**2. [Equestria Digital Massive Windows Customization Pack](https://mlpos.evanwindproof.top/catalog/equestria-digital-massive-windows-customization-pack/)**

A large collection of Windows desktop customizations released by the DeviantArt community Equestria Digital.

**3. [Equestria Digital Winter Release](https://mlpos.evanwindproof.top/catalog/equestria-digital-winter-release/)**

A Windows customization collection with media player skins, wallpapers, Rainmeter themes, a 3D pony game, cursors, screensavers, and desktop icons.

**4. [High-Res Pony Icon Set](https://mlpos.evanwindproof.top/catalog/high-res-pony-icon-set/)**

A collection of high-resolution My Little Pony desktop icons for customizing application shortcuts.

**5. [Matniky — My Little Pony Windows Theme Collection](https://mlpos.evanwindproof.top/catalog/matniky-windows-themes-collection/)**

A documented collection of My Little Pony character-themed desktop themes for Windows 7 and Windows XP published by DeviantArt creator Matniky, primarily during 2012–2013.

**6. [Pony Meter](https://mlpos.evanwindproof.top/catalog/pony-meter/)**

A My Little Pony Rainmeter skin with widgets for the time and date, RAM, network activity, disk space, battery level, and Recycle Bin.

**7. [PonyDows](https://mlpos.evanwindproof.top/catalog/ponydows/)**

A Windows 7 customization project by Brony Lounge for My Little Pony fans. The initial forum announcement described the early alpha V1.3 Trusty Trixie.

**8. [Rainbow Dash 1.0 — Cinnamon Theme](https://mlpos.evanwindproof.top/catalog/rainbow-dash-cinnamon/)**

A Rainbow Dash-inspired theme for the Cinnamon desktop on Linux.

**9. [Rainbow Dash Rainmeter Skin](https://mlpos.evanwindproof.top/catalog/rainbow-dash-rainmeter/)**

A Windows Rainmeter skin featuring a Rainbow Dash calendar widget and a themed desktop background.

**10. [Windows 7 Pony Edition 2015](https://mlpos.evanwindproof.top/catalog/windows-7-pony-edition-2015/)**

An English-language x64 Windows 7 SP1 installation image customized by Crash King for TeamOS. The My Little Pony theming covers setup, login, and the desktop.

---

**Collection summary:** 10 core operating-system and Linux distribution records, plus 10 supplementary desktop customization records. The supplementary collection expands the historical scope of the archive without changing its primary focus on operating systems.
