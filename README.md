# PrimerLite — Sanger, Methylation, HRM & dPCR Primer/Probe Designer

> **Live Demo (GitHub Pages):** https://tatsuroyamaguchi.github.io/PrimerLite/

A zero-dependency, single-file HTML/JavaScript web application for designing PCR primers and probes across **Sanger sequencing, bisulfite methylation (BSP / MSP / MS-HRM), High-Resolution Melting (HRM), TaqMan SNP (qPCR), and Digital PCR (dPCR)**. Open `PrimerLite.html` directly in any modern browser or host it on GitHub Pages—no server, Python runtime, or build step required.

Sangerシーケンス・バイサルファイトメチル化（BSP / MSP / MS-HRM）・HRM・TaqMan SNP・dPCR用のプライマーおよびプローブを、ブラウザ単体で設計できるスタンドアロンHTML/JavaScriptアプリケーションです。サーバーやPython環境は不要で、`PrimerLite.html` をブラウザで開くだけ（またはGitHub Pagesに配置するだけ）で利用できます。

---

## Features / 主な機能

- **Single-File Standalone Distribution (`PrimerLite.html`)** — Zero external JS/CSS dependencies; double-click locally or publish directly on GitHub Pages (`index.html` redirects automatically to `PrimerLite.html`).
- **Multilingual UI (7 Languages)** — Instant switching with `localStorage` persistence:
  - 日本語 (`ja`) / English (`en`) / Deutsch (`de`) / Español (`es`) / Italiano (`it`) / 中文 简体 (`zh`) / 한국어 (`ko`)
- **Sanger-Optimized Primer Design Engine (Pure JavaScript)**:
  - **SantaLucia (1998)** unified nearest-neighbor thermodynamics with **von Ahsen (2001)** divalent/monovalent salt correction ($T_m$ closely matches Primer3).
  - **Sanger Read-Start Clearance**: Enforces a configurable flanking buffer (default 80 bp) between each primer 3' end and the target variant to avoid early-read dye-blob noise (first 30–50 bp).
  - **Common SNP Avoidance (Allele Dropout Prevention)**: Queries UCSC `dbSnp155Common` (MAF ≥ 1%) and masks polymorphic positions from primer binding sites (with automatic fallback and overlap flagging if strict masking yields no candidates).
  - **Thermodynamic QC**: Evaluates GC%, 3' GC clamp, homopolymer (Poly-X) runs, 3'-end stability ($\Delta G_{37}^\circ$), hairpin $T_m$, homodimer $T_m$, heterodimer $T_m$, and pair $\Delta T_m$.
  - **Universal M13 Sequencing Tails**: Optional 5' M13 Forward / Reverse tails with oligo-order CSV export.
- **6 Workflows**:
  1. **Single Target Sanger Design** — Live format auto-detection, clickable examples, interactive SVG amplicon schematic, annotated amplicon sequence, and one-click external verification links (**UCSC In-Silico PCR**, **NCBI Primer-BLAST**, **UCSC Genome Browser**, **Ensembl**).
  2. **Batch Sanger Design** — Multi-line text or `.vcf` / `.csv` / `.tsv` file upload with combined oligo order CSV and summary CSV export.
  3. **Direct DNA / FASTA Input (100% Offline)** — Works completely offline for plasmids, custom constructs, or non-human species using `[REF/ALT]` or `[TARGET]` bracket notation.
  4. **Bisulfite Methylation Primer Design (BSP / MSP / MS-HRM)** — Designs unbiased **BSP** primers for Sanger sequencing, paired **MSP** (Methylated **M** + Unmethylated **U**) primers anchored on 3'-end CpGs, and **MS-HRM** (Methylation-Sensitive HRM, Wojdacz & Dobrovic 2007) short bisulfite primers with 0% / 50% / 100% predicted melt-curve SVG, **Gardiner-Garden & Frommer (1987)** CpG island detection, Top (`+`) / Bottom (`-`) strand selection, MethPrimer-style bisulfite alignment view, and oligo CSV export.
  5. **HRM Mutation Scanning (High-Resolution Melting)** — Designs ultra-short amplicons (55–125 bp) with local GC single-domain uniformity check, full-amplicon common-SNP avoidance, SNP melt class (Class 1–4), WT/MUT predicted $\Delta T_m$, and dual-panel normalized + $-dF/dT$ melt-curve SVG.
  6. **TaqMan SNP (qPCR) & Digital PCR (dPCR) Probe + Primer Design** — Supports **TaqMan SNP** (dual 5'-FAM REF / 5'-VIC or HEX ALT probes, MGB or BHQ/TAMRA), **dPCR Rare Mutation Detection** (cfDNA/FFPE-ready ≤100 bp amplicons, rain-minimization QC), and **dPCR CNV / Absolute Quantification** (optimal single hydrolysis probe + ultra-short primers across any exon/locus), with 4-oligo order CSV export.
- **Reference Genome Builds**: Supports both **GRCh38** (default) and **GRCh37**.

---

## Supported Input Formats / 対応入力形式 (13 Formats)

| # | Format | Examples | Notes |
|---|---|---|---|
| 1 | **Gene + HGVS cDNA** | `TP53:c.524G>A`, `BRCA1:c.4185+1G>A` | Resolved via Ensembl canonical transcript |
| 2 | **Transcript + HGVS** | `NM_000277.2:c.1A>G`, `ENST00000269305.9:c.524G>A` | Supports historical RefSeq versions via NCBI Variation API |
| 3 | **dbSNP rsID** | `rs1228544607`, `rs28934578` | Resolved via Ensembl Variation / NCBI RefSNP |
| 4 | **SPDI / Ensembl Strand** | `chrX:153803771:1:A`, `NC_000023.11:153803771:1:A` | Toggleable between 0-based SPDI (default) and 1-based strand |
| 5 | **Gene + HGVS Protein** | `TP53:p.R175H`, `TP53:p.Arg175His` | Targets the 3-bp coding codon |
| 6 | **Genomic HGVS (`g.`)** | `NC_000017.11:g.7675088C>T`, `chr17:g.7675088C>T` | Auto-detects build from `NC_` accession |
| 7 | **VCF / gnomAD** | `chr17-7675088-C-T`, `chr17:7675088:C:T`, `17:7675088 C>T` | Supports SNVs, indels, and MNVs (1-based) |
| 8 | **Genomic Region / Pos** | `chr17:7675050-7675150`, `chr17:7675088` | Useful for deletions, breakpoints, or custom regions |
| 9 | **ClinVar Variation ID** | `VCV000012374`, `ClinVar:12374` | Direct lookup via NCBI ClinVar E-utilities |
| 10 | **Gene + Exon** | `TP53 exon 5`, `BRCA1:exon10` | Flanks the full coding exon including splice junctions |
| 11 | **Gene + Promoter / TSS** | `MGMT promoter`, `MLH1 promoter`, `CDKN2A TSS` | Fetches TSS promoter window (-500 to +200 bp) with CpG island detection |
| 12 | **Direct DNA / FASTA** | `>seq` + `...ATC[G/A]TTA...` | 100% offline; works for any organism or vector |
| 13 | **Batch / VCF / CSV / TSV** | Multi-line list or file upload | Batch primer design with unified oligo order CSV export |

---

## Usage / 使い方

### Local Use (ローカル利用)
1. Download `PrimerLite.html` (or clone this repository).
2. Double-click `PrimerLite.html` to open it in Chrome, Safari, Edge, or Firefox.

### Publish on GitHub Pages (GitHub Pagesでの公開)
1. Push this repository to GitHub.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` (root `/`), and click **Save**.
4. Your app will be live at https://tatsuroyamaguchi.github.io/PrimerLite/ .

---

## Testing / テスト

Automated unit tests verify the parser, SantaLucia thermodynamics, Sanger primer design engine, SNP avoidance, M13 tailing, SVG/CSV output, and 7-language translation key parity (requires Node.js 18+):

```bash
node tests/test_html_engine.mjs
```

---

## External Data Sources / 利用している公開API

When resolving human variants or genomic coordinates online, PrimerLite communicates directly from the browser over HTTPS with the following public bioinformatics APIs:

- [Ensembl REST API](https://rest.ensembl.org/) (`GRCh38` / `GRCh37`) — Gene/transcript lookup, VEP HGVS resolution, variation lookup, genomic sequences, exon annotations
- [NCBI Variation Services](https://api.ncbi.nlm.nih.gov/variation/v0/) & [NCBI E-utilities (ClinVar)](https://eutils.ncbi.nlm.nih.gov/) — RefSeq HGVS / SPDI normalization, RefSNP fallback, ClinVar lookup
- [UCSC Genome Browser REST API](https://api.genome.ucsc.edu/) — Common SNP track (`dbSnp155Common`, MAF ≥ 1%) and sequence fallback
- [VariantValidator REST API](https://rest.variantvalidator.org/) — HGVS resolution fallback

> **Disclaimer**: Always verify designed primers for genome-wide specificity (e.g., using the built-in UCSC In-Silico PCR or NCBI Primer-BLAST links) before clinical or diagnostic use.

---

## Repository Structure

```text
.
├── PrimerLite.html           # Standalone multilingual primer & probe design app
├── index.html                # Redirect to PrimerLite.html for GitHub Pages root URL
├── tests/
│   └── test_html_engine.mjs  # Automated Node.js test suite
├── README.md
├── LICENSE                   # MIT License
└── .gitignore
```

---

## License

This project is licensed under the [MIT License](LICENSE).
