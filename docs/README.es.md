<div align="center">

# 🧬 PrimerLite

**Aplicación web independiente todo-en-uno para diseño y verificación in silico de primers y sondas PCR**

[![Live Demo](https://img.shields.io/badge/Demo%20en%20vivo-GitHub%20Pages-0969da?style=flat-square)](https://tatsuroyamaguchi.github.io/PrimerLite/)
[![Zero Dependencies](https://img.shields.io/badge/Dependencias-Cero%20(HTML%20único)-1a7f37?style=flat-square)](#inicio-rápido)
[![Languages](https://img.shields.io/badge/Idiomas-7-8250df?style=flat-square)](#)
[![License: MIT](https://img.shields.io/badge/Licencia-MIT-59636e?style=flat-square)](../LICENSE)

[English](../README.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · **Español** · [Italiano](README.it.md) · [中文 (简体)](README.zh.md) · [한국어](README.ko.md)

</div>

---

**PrimerLite** es una aplicación HTML/JavaScript en un solo archivo sin dependencias externas para diseñar y verificar primers y sondas de **secuenciación Sanger**, **metilación por bisulfito (BSP / MSP / MS-HRM)**, **escaneo de mutaciones por HRM**, **TaqMan SNP (qPCR)** y **PCR digital (dPCR)**, además de **PCR in silico** para oligonucleótidos existentes.

Sin servidor, sin Python y sin instalación.

---

## Inicio rápido

### Opción 1 — Uso en línea (sin descarga)
Abra la aplicación directamente en su navegador:
> **https://tatsuroyamaguchi.github.io/PrimerLite/**

### Opción 2 — Uso local (archivo único)
1. Descargue [`PrimerLite.html`](../PrimerLite.html).
2. Haga doble clic en `PrimerLite.html` para abrirlo en Chrome, Safari, Edge o Firefox.
3. Seleccione un flujo de trabajo en la barra lateral izquierda, elija `GRCh38` o `GRCh37` (o trabaje sin conexión con **DNA / FASTA**) y ejecute el diseño o la simulación.

---

## Flujos de trabajo (7 modos)

| Categoría | Flujo de trabajo | Uso y funciones principales |
| :--- | :--- | :--- |
| **Secuenciación Sanger** | **Objetivo único** | Amplicones centrados en la variante con margen de seguridad en 3′ (evita los primeros 30–50 bp de ruido), evitación de SNPs frecuentes (MAF ≥ 1 %) y colas M13 opcionales. |
| **Secuenciación Sanger** | **Diseño por lotes (VCF / CSV)** | Pegue múltiples variantes o cargue archivos `.vcf` / `.csv` / `.tsv` y exporte un único CSV listo para pedido de oligos. |
| **Secuenciación Sanger** | **DNA / FASTA (Sin conexión)** | Diseño 100 % local a partir de cualquier secuencia; marque el objetivo con corchetes como `[G/A]` o `[TARGET]`. |
| **Ensayos especializados** | **Metilación (BSP / MSP / MS-HRM / MethyLight)** | Detección de islas CpG (Gardiner-Garden & Frommer 1987), hebra Top (`+`)/Bottom (`−`), BSP (`Y`/`R`), MSP (M+U), MS-HRM (Wojdacz & Dobrovic 2007) con **sonda no marcada 3′-C3 opcional (PCR asimétrica)** y **MethyLight** (qPCR M-específico y dPCR de sonda dual M+U TaqMan/MGB). |
| **Ensayos especializados** | **Análisis de mutaciones HRM** | Amplicones ultracortos (55–125 bp), evaluación de dominio único de GC, evitación de SNPs en todo el amplicón, clasificación de SNPs (Clases 1–4) y curvas WT / Het / MUT (`F(T)` y `-dF/dT`) con **superposición opcional de las 3 sustituciones de base** en la misma posición. |
| **Ensayos especializados** | **TaqMan SNP y dPCR** | Sondas TaqMan MGB / BHQ / TAMRA (`FAM/VIC` o `FAM/HEX`), evitación de G en 5′, selección automática de hebra `C ≥ G`, `Probe Tm > Primer Tm`, dPCR ultracorto para mutaciones raras en cfDNA/FFPE (≤100 bp), dPCR CNV/cuantificación absoluta y QC contra *rain*. |
| **Verificación de oligos** | **PCR in silico / Verificar** | Introduzca sus primers Forward/Reverse (y sonda opcional): **incluso sin indicar diana**, busca automáticamente regiones amplificadas y genes en todo el genoma (`GRCh38`/`GRCh37` vía GGGenome / UCSC BLAT) y estima longitud, Tm, Ta recomendada, colas 5′ (M13), desajustes, SNPs y curvas de fusión. |

---

## Formatos de entrada compatibles (13 formatos)

Pulse **📖 Formatos (13)** en la barra superior de la aplicación para consultar esta guía en cualquier momento.

| Categoría | Ejemplo | Notas |
| :--- | :--- | :--- |
| Gen + HGVS cDNA | `TP53:c.524G>A` | Resuelve automáticamente el transcrito canónico / MANE |
| Transcrito + HGVS | `NM_000277.2:c.1A>G` | Compatible con RefSeq (`NM_`) y Ensembl (`ENST`) |
| dbSNP rsID | `rs1228544607` | Compatible con GRCh38 y GRCh37 |
| SPDI / Hebra Ensembl | `chrX:153803771:1:A` | Conmutable entre SPDI (base 0) y Ensembl (base 1) |
| Gen + HGVS proteína | `TP53:p.R175H` | Resuelve automáticamente las coordenadas del codón |
| HGVS genómico | `NC_000017.11:g.7675088C>T` | Accesiones cromosómicas RefSeq |
| VCF / gnomAD | `chr17-7675088-C-T` | También `chr17:7675088:C:T` y líneas VCF tabuladas |
| Región / Posición genómica | `chr17:7675050-7675150` / `chr17:7675088` | Intervalo o coordenada puntual |
| ClinVar ID | `VCV000012374` | También acepta accesiones `RCV` |
| Gen + Exón | `TP53 exon 5` | Cubre el exón completo y los sitios de empalme |
| Gen + Promotor / TSS | `MGMT promoter` / `MLH1 TSS` | Ideal para metilación por bisulfito e islas CpG |
| DNA / FASTA directo | `>seq` con `[G/A]` | 100 % sin conexión |
| Lotes / VCF / CSV / TSV | Texto multilínea o archivo | Diseño Sanger masivo con barra de progreso |

---

## Funciones científicas y de interfaz

- **Termodinámica precisa**: Nearest-Neighbor SantaLucia (1998), corrección salina, estabilidad ΔG en 3′, horquillas, homodímeros y heterodímeros, más bonificación MGB de Kutyavin (2000).
- **Visualización SVG interactiva**: Mapas de amplicón, alineamientos CpG por bisulfito y curvas de fusión (`F(T)` y `-dF/dT`) generados nativamente sin librerías externas.
- **Exportación y especificidad en un clic**: Copia rápida de secuencias, exportación a CSV de pedido y FASTA anotado, y enlaces directos a **UCSC In-Silico PCR**, **NCBI Primer-BLAST**, **UCSC Genome Browser** y **Ensembl**.
- **7 idiomas**: Cambio instantáneo entre inglés, japonés, alemán, español, italiano, chino simplificado y coreano.

---

## Publicación en GitHub Pages

1. Suba el repositorio a GitHub (p. ej., `https://github.com/tatsuroyamaguchi/PrimerLite`).
2. Abra **Settings → Pages**.
3. En **Source**, seleccione **Deploy from a branch**, rama **`main`** y carpeta **`/ (root)`**, y pulse **Save**.
4. En ~1 minuto, `index.html` redirigirá automáticamente a `PrimerLite.html` en:
   `https://tatsuroyamaguchi.github.io/PrimerLite/`

---

## Pruebas automatizadas locales (Opcional)

Incluye una suite de pruebas en Node.js (Node.js ≥ 18, sin dependencias npm):

```bash
node tests/test_html_engine.mjs
```

---

## APIs externas, privacidad y aviso legal

- **APIs REST públicas**: Las consultas en línea se realizan directamente desde el navegador a [Ensembl REST API](https://rest.ensembl.org/), [NCBI E-utilities](https://eutils.ncbi.nlm.nih.gov/), [NCBI Variation Services](https://api.ncbi.nlm.nih.gov/variation/v0/), [UCSC Genome API](https://api.genome.ucsc.edu/) y [VariantValidator](https://rest.variantvalidator.org/). No existe ningún servidor intermedio.
- **Privacidad sin conexión**: Los modos basados en FASTA se ejecutan 100 % localmente sin enviar secuencias por la red.
- **Solo para investigación**: Verifique siempre la especificidad genómica (p. ej., UCSC In-Silico PCR o NCBI Primer-BLAST) y valide experimentalmente antes de cualquier uso clínico o diagnóstico.

---

## Licencia

Distribuido bajo la [Licencia MIT](../LICENSE). Copyright (c) 2026 Tatsuro Yamaguchi.
