<div align="center">

# 🧬 PrimerLite

**App web standalone tutto-in-uno per la progettazione e la verifica in silico di primer e sonde PCR**

[![Live Demo](https://img.shields.io/badge/Demo%20Live-GitHub%20Pages-0969da?style=flat-square)](https://tatsuroyamaguchi.github.io/PrimerLite/)
[![Zero Dependencies](https://img.shields.io/badge/Dipendenze-Zero%20(Singolo%20HTML)-1a7f37?style=flat-square)](#avvio-rapido)
[![Languages](https://img.shields.io/badge/Lingue-7-8250df?style=flat-square)](#)
[![License: MIT](https://img.shields.io/badge/Licenza-MIT-59636e?style=flat-square)](../LICENSE)

[English](../README.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md) · **Italiano** · [中文 (简体)](README.zh.md) · [한국어](README.ko.md)

</div>

---

**PrimerLite** è un'applicazione HTML/JavaScript a file singolo senza dipendenze esterne per progettare e verificare primer e sonde per **sequenziamento Sanger**, **metilazione con bisolfito (BSP / MSP / MS-HRM)**, **screening di mutazioni HRM**, **TaqMan SNP (qPCR)** e **PCR digitale (dPCR)**, oltre alla **PCR in silico** per oligo esistenti.

Nessun server, nessun Python e nessuna installazione richiesti.

---

## Avvio rapido

### Opzione 1 — Usa online (senza download)
Apri l'app direttamente nel browser:
> **https://tatsuroyamaguchi.github.io/PrimerLite/**

### Opzione 2 — Esegui in locale (singolo file)
1. Scarica [`PrimerLite.html`](../PrimerLite.html).
2. Fai doppio clic su `PrimerLite.html` per aprirlo in Chrome, Safari, Edge o Firefox.
3. Scegli il workflow nella barra laterale sinistra, seleziona `GRCh38` o `GRCh37` (oppure lavora completamente offline con **DNA / FASTA**) e avvia il calcolo.

---

## Workflow disponibili (7 modalità)

| Categoria | Workflow | Utilizzo e punti di forza |
| :--- | :--- | :--- |
| **Sequenziamento Sanger** | **Target singolo** | Ampliconi centrati sulla variante con margine di sicurezza 3′ (evita i primi 30–50 bp di rumore), esclusione di SNP comuni (MAF ≥ 1 %) e code M13 opzionali. |
| **Sequenziamento Sanger** | **Progettazione batch (VCF / CSV)** | Incolla più varianti o carica file `.vcf` / `.csv` / `.tsv` ed esporta un unico CSV pronto per l'ordine degli oligo. |
| **Sequenziamento Sanger** | **DNA / FASTA (Offline)** | Progettazione 100 % offline da qualsiasi sequenza; evidenzia il target con parentesi quadre come `[G/A]` o `[TARGET]`. |
| **Saggi specializzati** | **Metilazione (BSP / MSP / MS-HRM / MethyLight)** | Rilevamento isole CpG (Gardiner-Garden & Frommer 1987), filamento Top (`+`)/Bottom (`−`), BSP (`Y`/`R`), MSP (M+U), MS-HRM (Wojdacz & Dobrovic 2007) con **sonda non marcata 3′-C3 opzionale (PCR asimmetrica)** e **MethyLight** (qPCR M-specifico e dPCR a doppia sonda M+U TaqMan/MGB). |
| **Saggi specializzati** | **Analisi mutazioni HRM** | Ampliconi ultracorti (55–125 bp), controllo di singolo dominio GC, esclusione SNP sull'intero amplicone, classificazione SNP (Classi 1–4) e curve interattive WT / Het / MUT (`F(T)` e `-dF/dT`) con **sovrapposizione opzionale di tutte e 3 le sostituzioni di base** nella stessa posizione. |
| **Saggi specializzati** | **TaqMan SNP e dPCR** | Sonde TaqMan MGB / BHQ / TAMRA (`FAM/VIC` o `FAM/HEX`), assenza di G al 5′, selezione automatica del filamento `C ≥ G`, `Probe Tm > Primer Tm`, saggi dPCR ultracorti per mutazioni rare su cfDNA/FFPE (≤100 bp), dPCR CNV/quantificazione assoluta e QC anti-rain. |
| **Verifica oligo** | **PCR in silico / Verifica** | Inserisci i tuoi primer Forward/Reverse (e sonda opzionale): **anche senza indicare un target**, cerca automaticamente regioni amplificate e geni sull'intero genoma (`GRCh38`/`GRCh37` tramite GGGenome / UCSC BLAT) e stima lunghezza, Tm, Ta consigliata, code 5′ (M13), mismatch, SNP e curve di melting. |

---

## Formati di input supportati (13 formati)

Clicca su **📖 Formati (13)** nella barra superiore dell'app per aprire questa guida rapida in qualsiasi momento.

| Categoria | Esempio | Note |
| :--- | :--- | :--- |
| Gene + HGVS cDNA | `TP53:c.524G>A` | Risolve automaticamente il trascritto canonico / MANE |
| Trascritto + HGVS | `NM_000277.2:c.1A>G` | Supporta RefSeq (`NM_`) ed Ensembl (`ENST`) |
| dbSNP rsID | `rs1228544607` | Supporta GRCh38 e GRCh37 |
| SPDI / Filamento Ensembl | `chrX:153803771:1:A` | Commutabile tra SPDI (0-based) ed Ensembl (1-based) |
| Gene + HGVS proteina | `TP53:p.R175H` | Risolve automaticamente le coordinate del codone |
| HGVS genomico | `NC_000017.11:g.7675088C>T` | Accessioni cromosomiche RefSeq |
| VCF / gnomAD | `chr17-7675088-C-T` | Accetta anche `chr17:7675088:C:T` e righe VCF tab-delimitate |
| Regione / Posizione genomica | `chr17:7675050-7675150` / `chr17:7675088` | Intervallo o singola coordinata |
| ClinVar ID | `VCV000012374` | Supporta anche accessioni `RCV` |
| Gene + Esone | `TP53 exon 5` | Copre l'intero esone e i siti di splicing |
| Gene + Promotore / TSS | `MGMT promoter` / `MLH1 TSS` | Ideale per metilazione con bisolfito e isole CpG |
| DNA / FASTA diretto | `>seq` con `[G/A]` | 100 % offline |
| Batch / VCF / CSV / TSV | Testo multilinea o file | Progettazione Sanger massiva con barra di avanzamento |

---

## Funzionalità scientifiche e UI

- **Termodinamica accurata**: Modello Nearest-Neighbor SantaLucia (1998), correzione salina, stabilità ΔG all'estremità 3′, valutazione di hairpin, omodimeri ed eterodimeri, oltre al bonus MGB di Kutyavin (2000).
- **Grafici SVG interattivi**: Mappe dell'amplicone, allineamenti CpG bisolfito e curve di melting (`F(T)` e `-dF/dT`) renderizzati nativamente senza librerie esterne.
- **Esportazione e verifica in un clic**: Copia immediata delle sequenze, download CSV per l'ordine e FASTA annotato, e collegamenti diretti a **UCSC In-Silico PCR**, **NCBI Primer-BLAST**, **UCSC Genome Browser** ed **Ensembl**.
- **7 lingue**: Cambio immediato tra inglese, giapponese, tedesco, spagnolo, italiano, cinese semplificato e coreano.

---

## Pubblicazione su GitHub Pages

1. Carica il repository su GitHub (es. `https://github.com/tatsuroyamaguchi/PrimerLite`).
2. Vai su **Settings → Pages**.
3. In **Source** seleziona **Deploy from a branch**, ramo **`main`** e cartella **`/ (root)`**, quindi clicca **Save**.
4. Dopo circa 1 minuto `index.html` reindirizzerà automaticamente a `PrimerLite.html` su:
   `https://tatsuroyamaguchi.github.io/PrimerLite/`

---

## Test automatizzati locali (Opzionale)

È inclusa una suite di test Node.js (Node.js ≥ 18, senza dipendenze npm):

```bash
node tests/test_html_engine.mjs
```

---

## API esterne, privacy e disclaimer

- **API REST pubbliche**: Le query online vengono inviate direttamente dal browser a [Ensembl REST API](https://rest.ensembl.org/), [NCBI E-utilities](https://eutils.ncbi.nlm.nih.gov/), [NCBI Variation Services](https://api.ncbi.nlm.nih.gov/variation/v0/), [UCSC Genome API](https://api.genome.ucsc.edu/) e [VariantValidator](https://rest.variantvalidator.org/), senza server intermedi.
- **Privacy offline**: I flussi basati su FASTA vengono eseguiti al 100 % in locale nel browser senza inviare sequenze in rete.
- **Solo per uso di ricerca**: Verificare sempre la specificità genomica (es. UCSC In-Silico PCR o NCBI Primer-BLAST) e validare sperimentalmente prima di qualsiasi impiego clinico o diagnostico.

---

## Licenza

Rilasciato sotto [Licenza MIT](../LICENSE). Copyright (c) 2026 Tatsuro Yamaguchi.
