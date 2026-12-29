<div align="center">

# 🧬 PrimerLite

**All-in-One Standalone Browser App for PCR Primer & Probe Design and In-Silico Verification**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0969da?style=flat-square)](https://tatsuroyamaguchi.github.io/PrimerLite/)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero%20(Single%20HTML)-1a7f37?style=flat-square)](#quick-start)
[![Languages](https://img.shields.io/badge/Languages-7%20(EN%20%7C%20JA%20%7C%20DE%20%7C%20ES%20%7C%20IT%20%7C%20ZH%20%7C%20KO)-8250df?style=flat-square)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-59636e?style=flat-square)](LICENSE)

**English** · [日本語](docs/README.ja.md) · [Deutsch](docs/README.de.md) · [Español](docs/README.es.md) · [Italiano](docs/README.it.md) · [中文 (简体)](docs/README.zh.md) · [한국어](docs/README.ko.md)

</div>

---

**PrimerLite** is a zero-dependency, single-file HTML/JavaScript web application for designing and verifying **Sanger sequencing**, **Bisulfite Methylation (BSP / MSP / MS-HRM)**, **HRM mutation scanning**, **TaqMan SNP (qPCR)**, and **Digital PCR (dPCR)** primers and probes — plus **In-Silico PCR** simulation for your existing oligos.

No server, no Python, no installation required. Open `PrimerLite.html` locally in any modern browser or use it directly on GitHub Pages.

---

## Quick Start

### Option 1 — Use Online (No Download)
Open the live web app directly in your browser:
> **https://tatsuroyamaguchi.github.io/PrimerLite/**

### Option 2 — Run Locally (Single File)
1. Download [`PrimerLite.html`](PrimerLite.html).
2. Double-click `PrimerLite.html` to open it in Chrome, Safari, Edge, or Firefox.
3. Choose a workflow from the left sidebar, select `GRCh38` or `GRCh37` (or use **Direct DNA / FASTA** completely offline), and click **Design** or **Simulate**.

---

## Workflows (7 Modes)

| Category | Workflow | Purpose & Highlights |
| :--- | :--- | :--- |
| **Sanger Sequencing** | **Single Target** | Variant-centered amplicons with configurable 3′-end safety margin (avoids early 30–50 bp sequencing noise), common SNP masking (MAF ≥ 1%), and optional M13 tails. |
| **Sanger Sequencing** | **Batch (Multi-line / VCF / CSV)** | Paste multiple variants or upload `.vcf` / `.csv` / `.tsv` files to design primers in bulk and export a single synthesis-ready CSV. |
| **Sanger Sequencing** | **Direct DNA / FASTA (Offline)** | 100% offline primer design from any sequence; mark targets inline with brackets such as `[G/A]` or `[TARGET]`. |
| **Specialized Assays** | **Methylation (BSP / MSP / MS-HRM / MethyLight)** | CpG island detection (Gardiner-Garden & Frommer 1987), Top (`+`) / Bottom (`−`) bisulfite strand conversion, unbiased BSP (`Y`/`R`), paired M+U MSP, MS-HRM (Wojdacz & Dobrovic 2007) with **optional 3′-C3 unlabeled probe (asymmetric PCR)**, and **MethyLight** (M-specific qPCR & M+U dual-probe dPCR TaqMan/MGB). |
| **Specialized Assays** | **HRM Mutation Scanning** | Ultra-short amplicons (55–125 bp), single-domain GC uniformity check, full-amplicon common SNP avoidance, SNP melt classification (Class 1–4), and interactive WT / Het / MUT melt curves (`F(T)` & `-dF/dT`) with **optional overlay of all 3 base substitutions** at the same site. |
| **Specialized Assays** | **TaqMan SNP & dPCR** | Dual-labeled TaqMan MGB / BHQ / TAMRA probes (`FAM/VIC` or `FAM/HEX`), 5′-G avoidance, `C ≥ G` strand auto-selection, `Probe Tm > Primer Tm`, ultra-short cfDNA/FFPE dPCR rare mutation assays (≤100 bp), dPCR CNV / absolute quantification, and rain-reduction QC. |
| **Oligo Verification** | **In-Silico PCR / Verify** | Enter your existing Forward/Reverse primers (and optional probe) — **even without entering a target** — to automatically discover amplified regions and overlapping genes genome-wide (`GRCh38`/`GRCh37` via GGGenome / UCSC BLAT), or specify a variant/locus/FASTA to inspect amplicon length, Tm, recommended `Ta`, 5′ tails (M13), mismatches, SNP overlaps, and HRM/MS-HRM melt curves. |

---

## Supported Input Formats (13 Formats)

Click **📖 Input formats (13)** in the top bar inside the app at any time to view this quick reference.

| Category | Example | Notes |
| :--- | :--- | :--- |
| Gene + HGVS cDNA | `TP53:c.524G>A` | Resolves canonical / MANE transcript automatically |
| Transcript + HGVS | `NM_000277.2:c.1A>G` | Supports RefSeq (`NM_`) and Ensembl (`ENST`) |
| dbSNP rsID | `rs1228544607` | Supports GRCh38 and GRCh37 |
| SPDI / Ensembl Strand | `chrX:153803771:1:A` | Toggle SPDI (0-based) vs. Ensembl (1-based) in settings |
| Gene + HGVS Protein | `TP53:p.R175H` | Resolves codon coordinates automatically |
| Genomic HGVS | `NC_000017.11:g.7675088C>T` | RefSeq chromosome accessions |
| VCF / gnomAD | `chr17-7675088-C-T` | Also accepts `chr17:7675088:C:T` or tab-separated VCF lines |
| Genomic Region / Position | `chr17:7675050-7675150` / `chr17:7675088` | Direct genomic window or single coordinate |
| ClinVar ID | `VCV000012374` | Also supports `RCV` accessions |
| Gene + Exon | `TP53 exon 5` | Designs across the target exon and splice flanks |
| Gene + Promoter / TSS | `MGMT promoter` / `MLH1 TSS` | Ideal for bisulfite methylation & CpG islands |
| Direct DNA / FASTA | `>seq` with `[G/A]` | 100% offline (no network requests) |
| Batch / VCF / CSV / TSV | Multi-line text or file upload | Bulk Sanger design with progress bar |

---

## Key Scientific & UX Features

- **Accurate Thermodynamics**: SantaLucia (1998) nearest-neighbor `Tm`, salt correction, 3′-end ΔG stability, hairpin, homodimer, and heterodimer scoring, plus Kutyavin (2000) MGB stabilization bonus for TaqMan MGB probes.
- **Interactive SVG Visuals**: Amplicon schematic maps, bisulfite CpG alignment diagrams, and dual-panel melting curves (normalized fluorescence `F(T)` and derivative `-dF/dT`) rendered natively without external chart libraries.
- **One-Click Exports & Specificity Checks**: Copy oligo sequences, download synthesis-ready order CSVs or annotated FASTA files, and jump directly to **UCSC In-Silico PCR**, **NCBI Primer-BLAST**, **UCSC Genome Browser**, and **Ensembl**.
- **7-Language UI**: Instant switching between English, Japanese, German, Spanish, Italian, Simplified Chinese, and Korean (auto-detected from browser language and saved locally).

---

## Publishing on GitHub Pages

1. Push this repository to GitHub (e.g., `https://github.com/tatsuroyamaguchi/PrimerLite`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Wait ~1 minute; `index.html` automatically redirects visitors to `PrimerLite.html` at:
   `https://tatsuroyamaguchi.github.io/PrimerLite/`

---

## Local Automated Tests (Optional)

A lightweight Node.js test suite is included for developers verifying engine changes (no npm install required; requires Node.js ≥ 18):

```bash
node tests/test_html_engine.mjs
```

---

## Repository Structure

```text
PrimerLite/
├── PrimerLite.html          # Complete standalone application (HTML + CSS + JS)
├── index.html               # GitHub Pages entry redirect to PrimerLite.html
├── README.md                # Documentation (English)
├── docs/
│   ├── README.ja.md         # 日本語ドキュメント
│   ├── README.de.md         # Deutsche Dokumentation
│   ├── README.es.md         # Documentación en español
│   ├── README.it.md         # Documentazione in italiano
│   ├── README.zh.md         # 简体中文文档
│   └── README.ko.md         # 한국어 문서
├── tests/
│   └── test_html_engine.mjs # Automated Node.js unit & integration tests
└── LICENSE                  # MIT License
```

---

## External APIs, Privacy & Disclaimer

- **Public REST APIs**: When resolving genomic coordinates, gene structures, or common SNPs online, your browser queries public REST APIs directly — [Ensembl REST API](https://rest.ensembl.org/), [NCBI E-utilities](https://eutils.ncbi.nlm.nih.gov/), [NCBI Variation Services](https://api.ncbi.nlm.nih.gov/variation/v0/), [UCSC Genome API](https://api.genome.ucsc.edu/), and [VariantValidator](https://rest.variantvalidator.org/). No intermediary backend server is used.
- **Offline Privacy**: **Direct DNA / FASTA** and FASTA-based **In-Silico PCR / Methylation / HRM / Probe** workflows run 100% locally in your browser without sending sequences over the network.
- **Research Use Only**: Always verify candidate primers with genome-wide specificity tools (e.g., UCSC In-Silico PCR or NCBI Primer-BLAST) and wet-lab validation before clinical or diagnostic use.

---

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Tatsuro Yamaguchi.
