<div align="center">

# 🧬 PrimerLite

**单文件离线/在线一体化 PCR 引物与探针设计及电子 PCR 验证工具**

[![Live Demo](https://img.shields.io/badge/在线体验-GitHub%20Pages-0969da?style=flat-square)](https://tatsuroyamaguchi.github.io/PrimerLite/)
[![Zero Dependencies](https://img.shields.io/badge/依赖-零依赖%20(单文件HTML)-1a7f37?style=flat-square)](#快速开始)
[![Languages](https://img.shields.io/badge/支持语言-7种语言-8250df?style=flat-square)](#)
[![License: MIT](https://img.shields.io/badge/许可证-MIT-59636e?style=flat-square)](../LICENSE)

[English](../README.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Italiano](README.it.md) · **中文 (简体)** · [한국어](README.ko.md)

</div>

---

**PrimerLite** 是一款零依赖、单 HTML 文件运行的浏览器端引物与探针设计验证应用。
支持 **Sanger 测序**、**亚硫酸氢盐甲基化（BSP / MSP / MS-HRM）**、**HRM 突变扫描**、**TaqMan SNP（qPCR）**、**数字 PCR（dPCR）** 设计，以及已有引物/探针的 **电子 PCR（In-Silico PCR）与熔解曲线模拟**。

无需服务器、无需安装 Python 或任何软件包，双击即可使用。

---

## 快速开始

### 方式 1 — 在线直接使用（免下载）
直接在浏览器中打开：
> **https://tatsuroyamaguchi.github.io/PrimerLite/**

### 方式 2 — 本地单文件运行
1. 下载 [`PrimerLite.html`](../PrimerLite.html)。
2. 双击 `PrimerLite.html`，使用 Chrome / Safari / Edge / Firefox 打开。
3. 在左侧导航栏选择所需流程，选择参考基因组（`GRCh38` / `GRCh37`）或使用完全离线的 **DNA / FASTA** 模式即可运行。

---

## 核心工作流（7 大模式）

| 分类 | 工作流 | 用途与核心特性 |
| :--- | :--- | :--- |
| **Sanger 测序** | **单靶点设计** | 以突变位点为中心的扩增子设计，可调 3′ 端安全距离（避开测序起始 30–50 bp 杂峰区），自动避开常见 SNP（MAF ≥ 1%），支持添加 M13 通用测序标签。 |
| **Sanger 测序** | **批量设计（VCF / CSV）** | 支持多行输入或上传 `.vcf` / `.csv` / `.tsv` 文件批量设计，并一键导出可直接订购的引物合成 CSV。 |
| **Sanger 测序** | **DNA / FASTA（离线）** | 100% 本地离线设计，不调用外部网络；使用 `[G/A]` 或 `[TARGET]` 即可标注目标位点。 |
| **专项检测设计** | **甲基化（BSP / MSP / MS-HRM / MethyLight）** | 自动识别 CpG 岛（Gardiner-Garden & Frommer 1987），支持 Top(`+`)/Bottom(`−`) 链转换、无偏倚 BSP（`Y`/`R`）、M+U 成对 MSP、**可选 3′-C3 非标记探针（不对称 PCR）的 MS-HRM**，以及 **MethyLight**（M 特异性 qPCR 与 M+U 双探针 dPCR TaqMan/MGB）。 |
| **专项检测设计** | **HRM 突变分析** | 超短扩增子（55–125 bp）、单熔解域 GC 均一性评估、全扩增子常见 SNP 规避、SNP 熔解分类（Class 1–4）及 WT / Het / MUT 熔解曲线（`F(T)` / `-dF/dT`），并支持**一键叠加显示同一位点全部 3 种碱基置换曲线**。 |
| **专项检测设计** | **TaqMan SNP 与 dPCR** | 支持 TaqMan MGB / BHQ / TAMRA 探针（`FAM/VIC` 或 `FAM/HEX`）、5′ 端避 G、`C ≥ G` 链自动优选、`Probe Tm > Primer Tm`、面向 cfDNA/FFPE 的超短 dPCR 稀有突变检测（≤100 bp）、dPCR CNV/绝对定量及液滴拖尾（rain）质控。 |
| **已有引物验证** | **电子 PCR / 引物验证** | 只需输入 Forward / Reverse 引物（及可选探针），**即使不填写目标位点也能在全基因组（`GRCh38`/`GRCh37`，GGGenome / UCSC BLAT）自动检索扩增区域与所属基因**；亦支持指定突变/坐标/FASTA 验证产物长度、Tm、推荐 Ta、5′ 端标签（M13）、错配、SNP 重叠与熔解曲线。 |

---

## 支持的输入格式（13 种）

在应用顶部点击 **📖 输入格式 (13种)** 可随时查看此速查表。

| 类别 | 示例 | 说明 |
| :--- | :--- | :--- |
| 基因 + HGVS cDNA | `TP53:c.524G>A` | 自动解析经典 / MANE 转录本 |
| 转录本 + HGVS | `NM_000277.2:c.1A>G` | 支持 RefSeq (`NM_`) 与 Ensembl (`ENST`) |
| dbSNP rsID | `rs1228544607` | 同时支持 GRCh38 与 GRCh37 |
| SPDI / Ensembl 链坐标 | `chrX:153803771:1:A` | 可在设置中切换 SPDI (0-based) 与 Ensembl (1-based) |
| 基因 + 蛋白 HGVS | `TP53:p.R175H` | 自动反推密码子基因组坐标 |
| 基因组 HGVS | `NC_000017.11:g.7675088C>T` | RefSeq 染色体编号 |
| VCF / gnomAD 格式 | `chr17-7675088-C-T` | 亦支持 `chr17:7675088:C:T` 及制表符分隔 VCF 行 |
| 基因组区间 / 单坐标 | `chr17:7675050-7675150` / `chr17:7675088` | 支持区间或单碱基坐标 |
| ClinVar ID | `VCV000012374` | 亦支持 `RCV` 编号 |
| 基因 + 外显子 | `TP53 exon 5` | 覆盖整个外显子及剪接位点侧翼 |
| 基因 + 启动子 / TSS | `MGMT promoter` / `MLH1 TSS` | 适用于甲基化与 CpG 岛分析 |
| DNA / FASTA 直接输入 | `>seq` + `[G/A]` | 100% 离线运行 |
| 批量 / VCF / CSV / TSV | 多行文本或上传文件 | 带进度条的批量 Sanger 引物设计 |

---

## 核心算法与交互亮点

- **严谨热力学计算**：采用 SantaLucia (1998) 最近邻法（NN）计算 Tm、盐浓度校正、3′ 端 ΔG 稳定性、发夹结构、同源/异源二聚体评分，以及 TaqMan MGB 探针的 Kutyavin (2000) 稳定化加成。
- **原生交互式 SVG 图表**：无需第三方图表库，清晰呈现扩增子结构图、亚硫酸氢盐 CpG 比对图及双视图熔解曲线（归一化荧光 `F(T)` 与一阶导数 `-dF/dT`）。
- **一键导出与特异性核验**：支持一键复制序列、导出合成订购 CSV 与注释 FASTA，并直达 **UCSC In-Silico PCR**、**NCBI Primer-BLAST**、**UCSC Genome Browser** 和 **Ensembl**。
- **7 种界面语言**：一键切换简体中文、英语、日语、德语、西班牙语、意大利语和韩语。

---

## 发布到 GitHub Pages

1. 将仓库推送至 GitHub（例如 `https://github.com/tatsuroyamaguchi/PrimerLite`）。
2. 进入仓库 **Settings → Pages**。
3. 在 **Source** 选择 **Deploy from a branch**，分支选 **`main`**，目录选 **`/ (root)`**，点击 **Save**。
4. 等待约 1 分钟，`index.html` 会自动跳转至 `PrimerLite.html`：
   `https://tatsuroyamaguchi.github.io/PrimerLite/`

---

## 本地自动化测试（可选）

仓库附带零依赖 Node.js 测试脚本（需要 Node.js ≥ 18）：

```bash
node tests/test_html_engine.mjs
```

---

## 外部 API、隐私与免责声明

- **公开 REST API**：在线解析坐标与常见 SNP 时，浏览器直接请求 [Ensembl REST API](https://rest.ensembl.org/)、[NCBI E-utilities](https://eutils.ncbi.nlm.nih.gov/)、[NCBI Variation Services](https://api.ncbi.nlm.nih.gov/variation/v0/)、[UCSC Genome API](https://api.genome.ucsc.edu/) 和 [VariantValidator](https://rest.variantvalidator.org/)，不经过任何中转服务器。
- **离线隐私保护**：使用直接 DNA / FASTA 的设计与电子验证均 100% 在本地浏览器内运行，不会向外部发送任何序列数据。
- **仅供科研使用**：用于临床或诊断场景前，请务必通过 UCSC In-Silico PCR / NCBI Primer-BLAST 进行全基因组特异性评估并完成湿实验验证。

---

## 许可证

基于 [MIT 许可证](../LICENSE) 开源发布。Copyright (c) 2026 Tatsuro Yamaguchi.
