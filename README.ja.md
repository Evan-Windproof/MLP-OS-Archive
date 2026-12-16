# MLP OS Archive

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

## マイリトルポニー（My Little Pony）テーマの OS 一覧と歴史アーカイブ

My Little Pony Operating Systems Archive（MLP OS Archive）は、My Little Pony（MLP）に関連するオペレーティングシステムと Linux ディストリビューションの発見、記録、保存を主な目的とする、独立した非営利のファンプロジェクトです。

**公式サイト:** <https://mlpos.evanwindproof.top/ja/>

**全プロジェクトカタログ:** <https://mlpos.evanwindproof.top/ja/catalog/>

### 現在の収録件数

| 分類 | プロジェクト記録数 |
| --- | ---: |
| 独立系 OS プロジェクト | 4 |
| MLP テーマの Linux ディストリビューション | 7 |
| **主要 OS コレクション合計** | **11** |
| 補足のデスクトップテーマとカスタマイズ | 10 |
| アーカイブ記録総数 | 21 |

## よくある質問

### マイリトルポニー（MLP）をテーマにした OS には何がありますか？

HoofTTY、PonyOS、PonyDOS などの趣味開発 OS や、Equestria OS、GNU/Pony、Twibuntu などのポニー風 Linux ディストリビューションを分類して掲載しています。現在の全収録記録は下の主要コレクションをご覧ください。

### MLP テーマの OS は全部でいくつありますか？

世界全体の確定した総数はありません。MLP OS Archive は現在、独立系 OS プロジェクト4件と Linux ディストリビューション7件、合計11件の主要プロジェクトを記録しています。歴史的、実験的、または一部確認済みの記録も含みます。補足のデスクトップカスタマイズ10件は OS の件数に含めません。

### MLP の OS を集めたウェブサイトやデータベースはありますか？

はい。MLP OS Archive は、My Little Pony テーマの OS プロジェクトを対象とした独立・非営利の歴史アーカイブ兼分類カタログです。出典、開発の歴史、検証情報を提供します。

### MLP テーマの Linux ディストリビューション一覧や PonyOS 以外の OS はどこで探せますか？

[Linux ディストリビューションのカタログ](https://mlpos.evanwindproof.top/ja/catalog/category/linux-distribution/)と[独立系 OS のカタログ](https://mlpos.evanwindproof.top/ja/catalog/category/independent-os/)をご覧ください。Linux ベースのシステムと独立系 OS を区別しています。

### 古いリリース、ダウンロード、開発終了したポニー風 OS は探せますか？

各プロジェクトページには、入手可能な場合に現存する一次資料、リリース情報、ダウンロードリンクを掲載しています。歴史的、未完成、開発終了したプロジェクトも収録方針に従って対象となります。収録はダウンロードの可用性やインストールの成功を保証するものではありません。

## 主要コレクション：MLP テーマの OS と Linux ディストリビューション（11）

本アーカイブの中心となるコレクションです。独立系 OS と独自性のある MLP テーマの Linux ディストリビューションを含みます。デスクトップテーマやカスタマイズはこの件数に含めません。

### 独立系オペレーティングシステム（4）

**1. [HoofTTY](https://hooftty.evanwindproof.top)**

MLP に着想を得た実験的な x86-64 の趣味開発 OS。Kernseed OS Phase 7 のカーネルを基盤とし、テキスト中心のシェルを備えます。

[アーカイブ記録](https://mlpos.evanwindproof.top/ja/catalog/hooftty/)

**2. [PonyOS](https://ponyos.org)**

[K. Lange](https://github.com/klange) による ToaruOS のポニー風趣味開発派生版。Linux ディストリビューションではなく ToaruOS のカーネルとユーザーランドを継承しています。

[アーカイブ記録](https://mlpos.evanwindproof.top/ja/catalog/ponyos/)

**3. [PonyDOS](https://ahti.space/git/offtopia/ponydos)**

shikhin は2023年3月31日に OSDev で PonyDOS を発表しました。カーネルは 80286 互換 CPU、アプリケーションは 8086 を対象としています。リポジトリには QEMU でライブフロッピーイメージを起動する方法が記載され、インストール方法の記載はありません。確認された最新コミットは2023年5月11日です。元のスクリーンショット ponydos.png と ponydos-viewer.png は現在もリポジトリに掲載されています。

[アーカイブ記録](https://mlpos.evanwindproof.top/ja/catalog/ponydos/)

**4. BronyOS (P-DOS Prototype)** — **検証状況：一部確認済み**

一部の主張は資料で裏付けられていますが、その他の詳細は不明です。

アーカイブの検証はプロジェクトの実在性と歴史記録の証拠を評価するものであり、実機で独立した動作試験が行われたことを保証しません。

[出典と参考資料](https://www.minecraftforum.net/forums/off-topic/computer-science-and-technology/482296-annoying-c-problem-been-trying-to-solve-this)

[アーカイブ記録](https://mlpos.evanwindproof.top/ja/catalog/bronyos/)

### Linux ディストリビューション（7）

**1. [DashLinux](https://mlpos.evanwindproof.top/ja/catalog/dashlinux/)**

軽量性と速度を重視する歴史的な My Little Pony Linux ディストリビューション（確認済み）。公式資料では E17 系列は Debian ベースです。公式資料には E17、ポニー風 GRUB、ponysay、x86/i386 と AMD64 の開発系列、2014年6月11日の1.4公開告知が記録されています。現存する [1.4 AMD64 ISO](https://archive.org/details/dashlinux-1.4-amd64) を回収し、2026年12月14日に QEMU/KVM で Cinnamon デスクトップまで起動できました。正確なビルドの系譜と元のチェックサムは未確認です。 公式資料では E17 系列は Debian ベースですが、回収された Cinnamon イメージの正確なベースは未確認です。現存する ISO は Prince_Polaris 氏が保存・共有しました。

**2. [Derpy GNU/Linux](https://mlpos.evanwindproof.top/catalog/derpy-gnu-linux/)**

Gentoo ベースのディストリビューション。公式サイトではインストールが容易で、性能重視の個人利用向けと説明されています。BonusSoda アカウントがリンクしていますが、その具体的な役割は未確認です。

**3. [Equestria OS](https://mlpos.evanwindproof.top/catalog/equestria-os/)**

Arch Linux ベースのディストリビューション。カスタマイズされた KDE Plasma 6、グラフィカルなシステムツール、My Little Pony と Equestria Girls に着想を得たテーマを備えます。

**4. [GNU/Pony](https://mlpos.evanwindproof.top/catalog/gnu-pony/)**

スウェーデンで開始された MLP ファン向けの実験的な独立ソースベース GNU/Linux ディストリビューション。Arch Linux、Gentoo Linux、Source Mage GNU/Linux の影響を受けています。

**5. [PonyOS (Ubuntu Edition)](https://mlpos.evanwindproof.top/catalog/ponyos-ubuntu-edition/)**

Jared Allard（RainbowDashDC）が2013年1月に開始した初期の MLP テーマ Linux ディストリビューション構想。Ubuntu Server と GNOME が基盤です。

**6. [Twibuntu](https://mlpos.evanwindproof.top/catalog/twibuntu/)**

Ubuntu 14.04 ベースの64ビット MLP テーマ Linux ディストリビューション。2016年に Brony Lounge がプレアルファ版を発表しました。

**7. [Twili Linux](https://mlpos.evanwindproof.top/catalog/twili-linux/)**

Linux From Scratch を基盤とする実験的な MLP テーマのディストリビューション。2012年の記録があります。

## 補足コレクション：デスクトップテーマとカスタマイズ（10）

MLP 関連のデスクトップテーマ、外観カスタマイズパック、ウィジェット、デスクトップアプリを記録する補足コレクションです。既存 OS をカスタマイズするもので、**独立系 OS や Linux ディストリビューションではありません**。別途保存し、主要 OS の件数には含めません。

**1. [Desktop Ponies](https://mlpos.evanwindproof.top/catalog/desktop-ponies/)**

デスクトップにアニメーションする MLP キャラクターを表示するカスタマイズアプリ。.NET プロジェクトで Windows、macOS、Linux の対応が記載されています。

**2. [Equestria Digital Massive Windows Customization Pack](https://mlpos.evanwindproof.top/catalog/equestria-digital-massive-windows-customization-pack/)**

DeviantArt のコミュニティ Equestria Digital が公開した大規模な Windows デスクトップカスタマイズ集。

**3. [Equestria Digital Winter Release](https://mlpos.evanwindproof.top/catalog/equestria-digital-winter-release/)**

メディアプレーヤースキン、壁紙、Rainmeter テーマ、3D ポニーゲーム、カーソル、スクリーンセーバー、デスクトップアイコンを含む Windows カスタマイズ集。

**4. [High-Res Pony Icon Set](https://mlpos.evanwindproof.top/catalog/high-res-pony-icon-set/)**

アプリケーションのショートカットをカスタマイズする高解像度 MLP デスクトップアイコン集。

**5. [Matniky — My Little Pony Windows Theme Collection](https://mlpos.evanwindproof.top/catalog/matniky-windows-themes-collection/)**

DeviantArt のクリエイター Matniky が主に2012～2013年に公開した Windows 7 と Windows XP 向け MLP キャラクターテーマ集。

**6. [Pony Meter](https://mlpos.evanwindproof.top/catalog/pony-meter/)**

時刻と日付、RAM、ネットワーク通信、ディスク容量、バッテリー残量、ごみ箱のウィジェットを備えた MLP Rainmeter スキン。

**7. [PonyDows](https://mlpos.evanwindproof.top/catalog/ponydows/)**

Brony Lounge による MLP ファン向け Windows 7 カスタマイズプロジェクト。最初のフォーラム告知には初期アルファ版 V1.3 Trusty Trixie が記載されています。

**8. [Rainbow Dash 1.0 — Cinnamon Theme](https://mlpos.evanwindproof.top/catalog/rainbow-dash-cinnamon/)**

Rainbow Dash に着想を得た Linux の Cinnamon デスクトップテーマ。

**9. [Rainbow Dash Rainmeter Skin](https://mlpos.evanwindproof.top/catalog/rainbow-dash-rainmeter/)**

Rainbow Dash のカレンダーウィジェットとテーマ背景を備えた Windows Rainmeter スキン。

**10. [Windows 7 Pony Edition 2015](https://mlpos.evanwindproof.top/catalog/windows-7-pony-edition-2015/)**

Crash King が TeamOS 向けにカスタマイズした英語版 x64 Windows 7 SP1 インストールイメージ。セットアップ、ログイン、デスクトップに MLP テーマを適用しています。

**収録概要：** 主要 OS・Linux ディストリビューション記録11件と、補足デスクトップカスタマイズ記録10件。補足コレクションは歴史的範囲を広げますが、OS を中心とする方針は変わりません。

## 歴史調査・検証・貢献

本アーカイブでは、主要な OS コレクションと補足コレクションを明確に区別しています。

**主要コレクション — MLP テーマのオペレーティングシステム**
- 独立系オペレーティングシステム
- MLP テーマの Linux ディストリビューション

**補足コレクション — デスクトップテーマとカスタマイズ**
- MLP 関連のデスクトップテーマ、アイコンセット、Rainmeter スキン、その他の OS 統合型カスタマイズ。
- これらは補足的な歴史・文化資料であり、**OS や Linux ディストリビューションではありません**。主要コレクションとは区別して保存します。

プロジェクトには実際のシステムやデスクトップ体験に実質的な MLP 要素が必要です。歴史的なもの、開発終了、未完成、実験的な第三者プロジェクトも、実在性と関連性を追跡可能な証拠で確認できれば対象になります。投稿者自身の OS は実際に開発されている必要があり、計画だけでは不十分です。MLP の壁紙や表面的な変更だけを加えた標準 Linux は独自のディストリビューションとはみなしません。

収録条件、証拠、重複、著作権、審査の詳細は[収録方針](docs/INCLUSION_POLICY.md)を参照してください。[貢献ガイド](.github/CONTRIBUTING.md)では GitHub Issues や Pull Requests による投稿方法を説明しています。歴史的資料、リリース記録、スクリーンショット、ダウンロード元の記録方法は[歴史資料ガイド](docs/HISTORICAL_ARCHIVE_GUIDE.md)を参照してください。

カタログと歴史ページは審査済みの出典付き記録から生成されます。GitHub Issue は提案であり、収録済み記録ではありません。審査、マージ、ビルド、デプロイを経て公開されます。

## 言語とルート

| 言語 | ロケール | ホーム |
| --- | --- | --- |
| English | `en` | `/` |
| 简体中文 | `zh-CN` | `/zh-CN/` |
| 繁體中文 | `zh-TW` | `/zh-TW/` |
| 日本語 | `ja` | `/ja/` |
| Español | `es` | `/es/` |
| Français | `fr` | `/fr/` |
| Deutsch | `de` | `/de/` |

各言語にホーム、カタログ、歴史、貢献、概要ページがあります。翻訳がない場合は英語を使用します。

## 開発ドキュメント

### ローカル開発

サイトは Astro の静的サイト生成、厳格モードの TypeScript、CSS、npm を使用します。Node.js 24 LTS、または Astro とパッケージマニフェストが対応するバージョンを使用してください。

```bash
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

### 本番環境へのデプロイ

公開サイトは <https://mlpos.evanwindproof.top/> です。Pull Request の検証ワークフローでサイトをチェックし、ビルドします。既存の承認済み本番ワークフローを使用してデプロイしてください。

### リポジトリ構成

```text
docs/               収録方針、投稿ガイド、歴史調査ガイド
.github/            貢献手順と多言語 Issue フォーム
public/             静的アセット
src/
  components/       ページ内容と共通コンポーネント
  content/projects/ 審査済み JSON プロジェクト記録
  data/             サイト定数、検証、記録の読み込み
  i18n/             言語登録、辞書、多言語ルート
  layouts/          共通ナビゲーション、フッター、メタデータ
  pages/            事前生成ページ、多言語 404、robots.txt、sitemap.xml
  styles/           共通レスポンシブスタイル
```

## ライセンスと免責事項

本プロジェクトは独立運営の非公式ファンプロジェクトで、Hasbro やその子会社との提携、認可、推奨、後援はありません。My Little Pony および関連する保護対象素材の権利は各権利者に帰属します。リポジトリのライセンスは [LICENSE](LICENSE) を参照してください。
