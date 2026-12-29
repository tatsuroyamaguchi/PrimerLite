<div align="center">

# 🧬 PrimerLite

**ブラウザ単体で完結するオールインワン PCRプライマー＆プローブ設計・検証ツール**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0969da?style=flat-square)](https://tatsuroyamaguchi.github.io/PrimerLite/)
[![Zero Dependencies](https://img.shields.io/badge/依存パッケージ-なし%20(単一HTML)-1a7f37?style=flat-square)](#クイックスタート)
[![Languages](https://img.shields.io/badge/対応言語-7言語-8250df?style=flat-square)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-59636e?style=flat-square)](../LICENSE)

[English](../README.md) · **日本語** · [Deutsch](README.de.md) · [Español](README.es.md) · [Italiano](README.it.md) · [中文 (简体)](README.zh.md) · [한국어](README.ko.md)

</div>

---

**PrimerLite** は、インストール不要・単一HTMLファイルで動作する PCR プライマー＆プローブ設計・検証アプリです。
**Sangerシーケンス**、**バイサルファイトメチル化（BSP / MSP / MS-HRM）**、**HRM変異解析**、**TaqMan SNP（qPCR）**、**デジタルPCR（dPCR）** の設計から、既存プライマー・プローブ配列の **インシリコPCR・融解曲線シミュレーション** までをブラウザだけで完結できます。

---

## クイックスタート

### 方法 1 — Web版をそのまま使う（ダウンロード不要）
ブラウザで以下のURLを開くだけで利用できます：
> **https://tatsuroyamaguchi.github.io/PrimerLite/**

### 方法 2 — ローカルで使う（単一HTMLファイル）
1. [`PrimerLite.html`](../PrimerLite.html) をダウンロードします。
2. ファイルをダブルクリックして Chrome / Safari / Edge / Firefox で開きます。
3. 左サイドバーから目的のワークフローを選び、参照ゲノム（`GRCh38` / `GRCh37`）またはオフラインFASTA配列を指定して実行します。

---

## 対応ワークフロー（全7モード）

| カテゴリ | ワークフロー | 用途・主な機能 |
| :--- | :--- | :--- |
| **Sanger シーケンス** | **単一ターゲット設計** | 変異中心アンプリコン設計、波形開始直後ノイズ回避（3'安全距離設定）、共通SNP回避（MAF ≥ 1%）、M13シーケンス用タグ付加に対応。 |
| **Sanger シーケンス** | **一括バッチ設計** | 複数行テキストまたは `.vcf` / `.csv` / `.tsv` ファイルを一括処理し、そのまま発注できるオリゴ注文CSVを出力。 |
| **Sanger シーケンス** | **DNA / FASTA (オフライン)** | 外部APIを一切使わず完全オフラインで設計可能。`[G/A]` や `[TARGET]` のように角括弧でターゲット位置を指定できます。 |
| **専門アッセイ設計** | **メチル化 (BSP / MSP / MS-HRM / MethyLight)** | CpGアイランド自動検出（Gardiner-Garden & Frommer 1987）、Top(`+`)/Bottom(`−`)鎖変換、縮重塩基(`Y`/`R`)対応BSP、M+U同時設計MSP、**3'-C3非標識プローブ（非対称PCR）併用オプション付きMS-HRM**（Wojdacz & Dobrovic 2007）、および **MethyLight**（M特異的qPCR / M+UデュアルプローブdPCR TaqMan・MGB）に対応。 |
| **専門アッセイ設計** | **HRM 変異解析** | 超短鎖アンプリコン（55–125 bp）、単一融解ドメイン評価、産物全体での共通SNP回避、SNP融解クラス（Class 1–4）判定、WT / Het / MUT 予測融解曲線（`F(T)` / `-dF/dT`）に加え、**同一位置の別塩基置換（全3種）の曲線同時重ね表示**に対応。 |
| **専門アッセイ設計** | **プローブ / dPCR** | TaqMan MGB / BHQ / TAMRA プローブ（`FAM/VIC`・`FAM/HEX`）、5'末端G回避、`C ≥ G` 鎖自動選択、`Probe Tm > Primer Tm`、cfDNA/FFPE向け超短鎖dPCR希少変異検出（≤100 bp）、dPCR CNV/絶対定量、レイン低減QCに対応。 |
| **既存オリゴ検証** | **インシリコPCR / 検証** | 手持ちの Forward / Reverse プライマー配列（＋任意プローブ）を入力するだけで、**対象未入力でも全ゲノム（`GRCh38`/`GRCh37`）から増幅領域・該当遺伝子を自動探索**（GGGenome / UCSC BLAT）。変異・座標・FASTA指定時の産物長・Tm・推奨Ta・5'テール（M13等）・ミスマッチ・SNP重複・予測融解曲線（HRM / MS-HRM）推定にも対応。 |

---

## 対応入力形式（全13形式）

アプリ右上の **📖 入力形式 (13種)** ボタンからいつでも確認できます。

| カテゴリ | 入力例 | 備考 |
| :--- | :--- | :--- |
| 遺伝子 + HGVS cDNA | `TP53:c.524G>A` | 代表転写産物（MANE / Canonical）を自動解決 |
| 転写産物 + HGVS | `NM_000277.2:c.1A>G` | RefSeq (`NM_`) / Ensembl (`ENST`) 対応 |
| dbSNP rsID | `rs1228544607` | GRCh38 / GRCh37 両対応 |
| SPDI / Ensembl Strand | `chrX:153803771:1:A` | サイドバー詳細設定で SPDI (0-based) / Ensembl (1-based) を切替可能 |
| 遺伝子 + タンパク質 HGVS | `TP53:p.R175H` | コドン座標を自動解決 |
| ゲノム HGVS | `NC_000017.11:g.7675088C>T` | RefSeq 染色体アクセッション対応 |
| VCF / gnomAD 形式 | `chr17-7675088-C-T` | `chr17:7675088:C:T` やタブ区切りVCF行にも対応 |
| ゲノム領域 / 単一座標 | `chr17:7675050-7675150` / `chr17:7675088` | 範囲指定・単一点指定の両対応 |
| ClinVar ID | `VCV000012374` | `RCV` アクセッションにも対応 |
| 遺伝子 + エクソン | `TP53 exon 5` | エクソン全体とスプライス部位を含む設計 |
| 遺伝子 + プロモーター / TSS | `MGMT promoter` / `MLH1 TSS` | メチル化解析・CpGアイランド設計に最適 |
| DNA / FASTA 直接入力 | `>seq` + `[G/A]` | 完全オフライン動作 |
| 一括バッチ / VCF / CSV / TSV | 複数行テキスト・ファイル読込 | 進捗バー付きの一括Sanger設計 |

---

## 主な科学・UI 機能

- **高精度な熱力学計算**: SantaLucia (1998) Nearest-Neighbor 法による Tm・塩濃度補正・3'末端ΔG安定性・ヘアピン／ホモダイマー／ヘテロダイマー評価、および TaqMan MGB プローブの Kutyavin (2000) 安定化補正を搭載。
- **インタラクティブ SVG 可視化**: 外部ライブラリなしでアンプリコン模式図、バイサルファイトCpGアライメント図、および予測融解曲線（正規化蛍光 `F(T)`・一次微分 `-dF/dT`）を鮮明に描画。
- **ワンクリック出力＆特異性チェック**: 配列コピー、オリゴ発注用CSV・注釈付きFASTAダウンロードに加え、**UCSC In-Silico PCR**・**NCBI Primer-BLAST**・**UCSC Genome Browser**・**Ensembl** へワンクリック遷移。
- **7言語マルチリンガル対応**: 日本語・英語・ドイツ語・スペイン語・イタリア語・中国語（簡体）・韓国語をワンクリックで切り替え可能。

---

## GitHub Pages での公開手順

1. リポジトリを GitHub にプッシュします（例: `https://github.com/tatsuroyamaguchi/PrimerLite`）。
2. リポジトリの **Settings → Pages** を開きます。
3. **Source** で **Deploy from a branch** を選び、Branch を **`main`**、フォルダを **`/ (root)`** にして **Save** をクリックします。
4. 約1分後、`index.html` が自動的に `PrimerLite.html` へリダイレクトされ、以下のURLで公開されます：
   `https://tatsuroyamaguchi.github.io/PrimerLite/`

---

## ローカル自動テスト（開発者向け）

コードを修正した際の動作確認用に Node.js（v18以上）で動く自動テストを同梱しています（追加インストール不要）：

```bash
node tests/test_html_engine.mjs
```

---

## リポジトリ構成

```text
PrimerLite/
├── PrimerLite.html          # スタンドアロン本体（HTML + CSS + JS 完結）
├── index.html               # GitHub Pages 用リダイレクトページ
├── README.md                # ドキュメント（英語）
├── docs/
│   ├── README.ja.md         # 日本語ドキュメント（本ファイル）
│   ├── README.de.md         # ドイツ語ドキュメント
│   ├── README.es.md         # スペイン語ドキュメント
│   ├── README.it.md         # イタリア語ドキュメント
│   ├── README.zh.md         # 中国語（簡体）ドキュメント
│   └── README.ko.md         # 韓国語ドキュメント
├── tests/
│   └── test_html_engine.mjs # Node.js 自動テスト
└── LICENSE                  # MIT ライセンス
```

---

## 外部API・プライバシー・免責事項

- **公開REST APIの利用**: ゲノム座標解決や共通SNP取得を行う場合、ブラウザから直接 [Ensembl REST API](https://rest.ensembl.org/)、[NCBI E-utilities](https://eutils.ncbi.nlm.nih.gov/)、[NCBI Variation Services](https://api.ncbi.nlm.nih.gov/variation/v0/)、[UCSC Genome API](https://api.genome.ucsc.edu/)、[VariantValidator](https://rest.variantvalidator.org/) へ通信します（独自の中継サーバーは使用しません）。
- **オフライン利用時のプライバシー**: DNA / FASTA 直接入力モードおよび FASTA を用いたインシリコ検証・メチル化・HRM・プローブ設計は、配列を外部へ一切送信せずブラウザ内で完結します。
- **研究用途限定**: 臨床・診断用途に用いる前には、必ず UCSC In-Silico PCR や NCBI Primer-BLAST による全ゲノム特異性検証とウェット実験でのバリデーションを行ってください。

---

## ライセンス

[MIT License](../LICENSE) の下で公開されています。Copyright (c) 2026 Tatsuro Yamaguchi.
