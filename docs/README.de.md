<div align="center">

# 🧬 PrimerLite

**Eigenständige All-in-One-Browser-App für PCR-Primer- & Sondendesign sowie In-silico-Verifikation**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0969da?style=flat-square)](https://tatsuroyamaguchi.github.io/PrimerLite/)
[![Zero Dependencies](https://img.shields.io/badge/Abhängigkeiten-Keine%20(Einzel--HTML)-1a7f37?style=flat-square)](#schnellstart)
[![Languages](https://img.shields.io/badge/Sprachen-7-8250df?style=flat-square)](#)
[![License: MIT](https://img.shields.io/badge/Lizenz-MIT-59636e?style=flat-square)](../LICENSE)

[English](../README.md) · [日本語](README.ja.md) · **Deutsch** · [Español](README.es.md) · [Italiano](README.it.md) · [中文 (简体)](README.zh.md) · [한국어](README.ko.md)

</div>

---

**PrimerLite** ist eine abhängigkeitsfreie Einzeldatei-Webanwendung (HTML/JavaScript) zum Entwerfen und Prüfen von Primern und Sonden für **Sanger-Sequenzierung**, **Bisulfit-Methylierung (BSP / MSP / MS-HRM)**, **HRM-Mutationsscanning**, **TaqMan SNP (qPCR)** und **Digital-PCR (dPCR)** — inklusive **In-silico-PCR**-Simulation für vorhandene Oligos.

Kein Server, kein Python, keine Installation erforderlich.

---

## Schnellstart

### Option 1 — Direkt online nutzen
Öffnen Sie die Web-App direkt im Browser:
> **https://tatsuroyamaguchi.github.io/PrimerLite/**

### Option 2 — Lokal als Einzeldatei ausführen
1. Laden Sie [`PrimerLite.html`](../PrimerLite.html) herunter.
2. Öffnen Sie `PrimerLite.html` per Doppelklick in Chrome, Safari, Edge oder Firefox.
3. Wählen Sie in der linken Seitenleiste den gewünschten Workflow, stellen Sie `GRCh38` oder `GRCh37` ein (oder nutzen Sie **DNA / FASTA** vollständig offline) und starten Sie die Berechnung.

---

## Workflows (7 Modi)

| Kategorie | Workflow | Einsatzbereich & Highlights |
| :--- | :--- | :--- |
| **Sanger-Sequenzierung** | **Einzelziel-Design** | Varianten-zentrierte Amplikons mit einstellbarem 3′-Sicherheitsabstand (vermeidet die ersten 30–50 bp Signalrauschen), Vermeidung häufiger SNPs (MAF ≥ 1 %) und optionale M13-Tags. |
| **Sanger-Sequenzierung** | **Batch-Design (VCF / CSV)** | Mehrzeilige Eingabe oder Upload von `.vcf`-, `.csv`- bzw. `.tsv`-Dateien mit gesammeltem Bestell-CSV-Export. |
| **Sanger-Sequenzierung** | **DNA / FASTA (Offline)** | 100 % Offline-Design aus beliebiger Sequenz; Zielpositionen einfach mit `[G/A]` oder `[TARGET]` markieren. |
| **Spezial-Assays** | **Methylierung (BSP / MSP / MS-HRM / MethyLight)** | CpG-Insel-Erkennung (Gardiner-Garden & Frommer 1987), Top(`+`)/Bottom(`−`)-Bisulfit-Konvertierung, BSP (`Y`/`R`), M+U-MSP, MS-HRM (Wojdacz & Dobrovic 2007) mit **optionaler unmarkierter 3′-C3-Sonde (asymmetrische PCR)** sowie **MethyLight** (M-spezifische qPCR & M+U Dual-Sonden-dPCR). |
| **Spezial-Assays** | **HRM-Mutationsanalyse** | Ultrakurze Amplikons (55–125 bp), Einzeldomänen-GC-Prüfung, Amplikon-weite SNP-Vermeidung, SNP-Schmelzklassen (Class 1–4) und interaktive WT / Het / MUT-Schmelzkurven (`F(T)` & `-dF/dT`) mit **optionaler Einblendung aller 3 Basensubstitutionen** derselben Position. |
| **Spezial-Assays** | **TaqMan SNP & dPCR** | TaqMan MGB / BHQ / TAMRA (`FAM/VIC` oder `FAM/HEX`), 5′-G-Vermeidung, automatische `C ≥ G`-Strangwahl, `Probe Tm > Primer Tm`, ultrakurze cfDNA/FFPE-dPCR-Assays (≤100 bp), dPCR-CNV/Absolutquantifizierung und Rain-Reduktions-QC. |
| **Oligo-Verifikation** | **In-silico-PCR / Prüfung** | Geben Sie Forward-/Reverse-Primer (und optionale Sonde) ein — **auch ohne Zielangabe** sucht PrimerLite automatisch genomweit (`GRCh38`/`GRCh37`, GGGenome / UCSC BLAT) nach Amplifikationsbereichen & Genen und schätzt Produktlänge, Tm, empfohlene Ta, 5′-Tails (M13), Mismatches, SNP-Überlappungen und Schmelzkurven. |

---

## Unterstützte Eingabeformate (13 Formate)

Über **📖 Eingabeformate (13)** in der oberen Leiste ist diese Übersicht jederzeit in der App abrufbar.

| Kategorie | Beispiel | Hinweise |
| :--- | :--- | :--- |
| Gen + HGVS cDNA | `TP53:c.524G>A` | Automatische Auswahl des kanonischen / MANE-Transkripts |
| Transkript + HGVS | `NM_000277.2:c.1A>G` | Unterstützt RefSeq (`NM_`) und Ensembl (`ENST`) |
| dbSNP rsID | `rs1228544607` | GRCh38 und GRCh37 |
| SPDI / Ensembl-Strang | `chrX:153803771:1:A` | Umschaltbar zwischen SPDI (0-basiert) und Ensembl (1-basiert) |
| Gen + Protein-HGVS | `TP53:p.R175H` | Automatische Kodon-Koordinatenauflösung |
| Genomische HGVS | `NC_000017.11:g.7675088C>T` | RefSeq-Chromosomen-Accessions |
| VCF / gnomAD | `chr17-7675088-C-T` | Auch `chr17:7675088:C:T` und Tab-separierte VCF-Zeilen |
| Genomregion / Position | `chr17:7675050-7675150` / `chr17:7675088` | Bereich oder Einzelkoordinate |
| ClinVar-ID | `VCV000012374` | Unterstützt auch `RCV`-Accessions |
| Gen + Exon | `TP53 exon 5` | Inklusive Spleißstellen-Flanken |
| Gen + Promotor / TSS | `MGMT promoter` / `MLH1 TSS` | Optimal für Bisulfit-Methylierung & CpG-Inseln |
| DNA / FASTA direkt | `>seq` mit `[G/A]` | 100 % offline |
| Batch / VCF / CSV / TSV | Mehrzeilig oder Datei-Upload | Stapelverarbeitung mit Fortschrittsanzeige |

---

## Wissenschaftliche & UI-Highlights

- **Präzise Thermodynamik**: SantaLucia (1998) Nearest-Neighbor-Tm, Salzkorrektur, 3′-End-ΔG-Stabilität, Hairpin-/Homo-/Heterodimer-Bewertung sowie Kutyavin (2000) MGB-Stabilitätsbonus.
- **Interaktive SVG-Grafiken**: Amplikon-Karten, Bisulfit-CpG-Alignments und Schmelzkurven (`F(T)` & `-dF/dT`) ohne externe Chart-Bibliotheken.
- **Ein-Klick-Export & Spezifitätsprüfung**: Sequenzkopie, Oligo-Bestell-CSV, annotiertes FASTA sowie Direktlinks zu **UCSC In-Silico PCR**, **NCBI Primer-BLAST**, **UCSC Genome Browser** und **Ensembl**.
- **7 Sprachen**: Sofortiges Umschalten zwischen Englisch, Japanisch, Deutsch, Spanisch, Italienisch, Chinesisch (vereinfacht) und Koreanisch.

---

## Bereitstellung über GitHub Pages

1. Pushen Sie das Repository nach GitHub (z. B. `https://github.com/tatsuroyamaguchi/PrimerLite`).
2. Öffnen Sie **Settings → Pages**.
3. Wählen Sie unter **Source** die Option **Deploy from a branch**, Branch **`main`** und Ordner **`/ (root)`**, und klicken Sie auf **Save**.
4. Nach ca. 1 Minute leitet `index.html` automatisch auf `PrimerLite.html` weiter:
   `https://tatsuroyamaguchi.github.io/PrimerLite/`

---

## Lokale automatisierte Tests (Optional)

Für Entwickler steht eine Node.js-Testsuite (Node.js ≥ 18, ohne npm-Installation) bereit:

```bash
node tests/test_html_engine.mjs
```

---

## Externe APIs, Datenschutz & Hinweis

- **Öffentliche REST-APIs**: Online-Abfragen erfolgen direkt vom Browser an [Ensembl REST API](https://rest.ensembl.org/), [NCBI E-utilities](https://eutils.ncbi.nlm.nih.gov/), [NCBI Variation Services](https://api.ncbi.nlm.nih.gov/variation/v0/), [UCSC Genome API](https://api.genome.ucsc.edu/) und [VariantValidator](https://rest.variantvalidator.org/). Es gibt keinen zwischengeschalteten Server.
- **Offline-Datenschutz**: FASTA-basierte Workflows laufen vollständig lokal im Browser ohne Netzwerkübertragung.
- **Nur für Forschungszwecke**: Prüfen Sie Primer-Kandidaten vor diagnostischer oder klinischer Anwendung stets genomweit (z. B. UCSC In-Silico PCR / NCBI Primer-BLAST) sowie experimentell im Labor.

---

## Lizenz

Veröffentlicht unter der [MIT-Lizenz](../LICENSE). Copyright (c) 2026 Tatsuro Yamaguchi.
