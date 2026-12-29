<div align="center">

# 🧬 PrimerLite

**설치 없이 브라우저에서 완결되는 올인원 PCR 프라이머·프로브 설계 및 인실리코 검증 앱**

[![Live Demo](https://img.shields.io/badge/라이브%20데모-GitHub%20Pages-0969da?style=flat-square)](https://tatsuroyamaguchi.github.io/PrimerLite/)
[![Zero Dependencies](https://img.shields.io/badge/의존성-없음%20(단일%20HTML)-1a7f37?style=flat-square)](#빠른-시작)
[![Languages](https://img.shields.io/badge/지원%20언어-7개국어-8250df?style=flat-square)](#)
[![License: MIT](https://img.shields.io/badge/라이선스-MIT-59636e?style=flat-square)](../LICENSE)

[English](../README.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Italiano](README.it.md) · [中文 (简体)](README.zh.md) · **한국어**

</div>

---

**PrimerLite**는 외부 의존성 없이 단일 HTML 파일로 동작하는 PCR 프라이머 및 프로브 설계·검증 도구입니다.
**Sanger 시퀀싱**, **바이설파이트 메틸화(BSP / MSP / MS-HRM)**, **HRM 변이 스캐닝**, **TaqMan SNP(qPCR)**, **디지털 PCR(dPCR)** 설계부터 기존 프라이머·프로브의 **인실리코 PCR 및 융해 곡선 시뮬레이션**까지 브라우저에서 바로 수행할 수 있습니다.

서버, Python, 추가 패키지 설치가 전혀 필요 없습니다.

---

## 빠른 시작

### 방법 1 — 온라인에서 바로 사용 (다운로드 불필요)
브라우저에서 아래 주소로 접속하세요:
> **https://tatsuroyamaguchi.github.io/PrimerLite/**

### 방법 2 — 로컬에서 실행 (단일 HTML 파일)
1. [`PrimerLite.html`](../PrimerLite.html) 파일을 다운로드합니다.
2. Chrome, Safari, Edge, Firefox에서 `PrimerLite.html`을 더블클릭하여 엽니다.
3. 왼쪽 사이드바에서 원하는 워크플로우를 선택하고, 참조 유전체(`GRCh38` / `GRCh37`) 또는 완전 오프라인 **DNA / FASTA** 서열을 입력해 실행합니다.

---

## 지원 워크플로우 (7가지 모드)

| 카테고리 | 워크플로우 | 용도 및 주요 기능 |
| :--- | :--- | :--- |
| **Sanger 시퀀싱** | **단일 타겟 설계** | 변이 중심 앰플리콘 설계, 3′ 말단 안전 거리 설정(초반 30–50 bp 노이즈 회피), 공통 SNP 회피(MAF ≥ 1%), M13 시퀀싱 태그 추가 지원. |
| **Sanger 시퀀싱** | **일괄 배치 설계 (VCF / CSV)** | 여러 변이를 한 번에 입력하거나 `.vcf` / `.csv` / `.tsv` 파일을 불러와 일괄 설계하고 주문용 CSV로 내보내기. |
| **Sanger 시퀀싱** | **DNA / FASTA (오프라인)** | 네트워크 연결 없이 100% 로컬 설계; `[G/A]` 또는 `[TARGET]`처럼 대괄호로 타겟 위치를 지정할 수 있습니다. |
| **전문 어세이 설계** | **메틸화 (BSP / MSP / MS-HRM / MethyLight)** | CpG 섬 자동 탐지(Gardiner-Garden & Frommer 1987), Top(`+`)/Bottom(`−`) 가닥 변환, 비편향 BSP(`Y`/`R`), M+U MSP, **3′-C3 비표지 프로브(비대칭 PCR) 옵션 포함 MS-HRM**, 및 **MethyLight**(M 특이적 qPCR / M+U 듀얼 프로브 dPCR TaqMan·MGB) 지원. |
| **전문 어세이 설계** | **HRM 변이 분석** | 초단쇄 앰플리콘(55–125 bp), 단일 융해 도메인 GC 균일성 평가, 전체 앰플리콘 공통 SNP 회피, SNP 융해 클래스(Class 1–4) 판정, WT / Het / MUT 융해 곡선(`F(T)` / `-dF/dT`) 및 **동일 위치의 다른 염기 치환 3종 곡선 동시 비교** 지원. |
| **전문 어세이 설계** | **TaqMan SNP 및 dPCR** | TaqMan MGB / BHQ / TAMRA 프로브(`FAM/VIC` 또는 `FAM/HEX`), 5′-G 회피, `C ≥ G` 가닥 자동 선택, `Probe Tm > Primer Tm`, cfDNA/FFPE용 초단쇄 dPCR 희귀 변이 검출(≤100 bp), dPCR CNV/절대 정량 및 rain 저감 QC 지원. |
| **기존 올리고 검증** | **인실리코 PCR / 검증** | Forward/Reverse 프라이머(및 선택 프로브)만 입력해도 **대상 미입력 시 전체 유전체(`GRCh38`/`GRCh37`, GGGenome / UCSC BLAT)에서 증폭 구간과 유전자를 자동 탐색**하며, 산물 길이, Tm, 권장 Ta, 5′ 테일(M13), 불일치, SNP 중첩 및 예측 융해 곡선을 추정합니다. |

---

## 지원 입력 형식 (13종)

앱 상단의 **📖 입력 형식 (13종)** 버튼을 누르면 언제든 빠르게 확인할 수 있습니다.

| 카테고리 | 입력 예시 | 비고 |
| :--- | :--- | :--- |
| 유전자 + HGVS cDNA | `TP53:c.524G>A` | 대표 / MANE 전사체 자동 해석 |
| 전사체 + HGVS | `NM_000277.2:c.1A>G` | RefSeq(`NM_`) 및 Ensembl(`ENST`) 지원 |
| dbSNP rsID | `rs1228544607` | GRCh38 및 GRCh37 지원 |
| SPDI / Ensembl 가닥 | `chrX:153803771:1:A` | 설정에서 SPDI(0-based) / Ensembl(1-based) 전환 가능 |
| 유전자 + 단백질 HGVS | `TP53:p.R175H` | 코돈 유전체 좌표 자동 해석 |
| 유전체 HGVS | `NC_000017.11:g.7675088C>T` | RefSeq 염색체 번호 |
| VCF / gnomAD | `chr17-7675088-C-T` | `chr17:7675088:C:T` 및 탭 구분 VCF 행 지원 |
| 유전체 구간 / 단일 좌표 | `chr17:7675050-7675150` / `chr17:7675088` | 구간 또는 단일 염기 좌표 |
| ClinVar ID | `VCV000012374` | `RCV` 번호 지원 |
| 유전자 + 엑손 | `TP53 exon 5` | 엑손 전체 및 스플라이스 인접부 포함 |
| 유전자 + 프로모터 / TSS | `MGMT promoter` / `MLH1 TSS` | 바이설파이트 메틸화 및 CpG 섬 분석에 적합 |
| DNA / FASTA 직접 입력 | `>seq` + `[G/A]` | 100% 오프라인 동작 |
| 일괄 배치 / VCF / CSV / TSV | 여러 줄 텍스트 또는 파일 업로드 | 진행률 표시줄 포함 일괄 Sanger 설계 |

---

## 주요 과학·UI 기능

- **정밀 열역학 계산**: SantaLucia(1998) Nearest-Neighbor Tm, 염 농도 보정, 3′ 말단 ΔG 안정성, 헤어핀/호모다이머/헤테로다이머 평가, 그리고 TaqMan MGB 프로브용 Kutyavin(2000) 보정 적용.
- **인터랙티브 SVG 시각화**: 외부 차트 라이브러리 없이 앰플리콘 모식도, 바이설파이트 CpG 정렬도, 정규화 형광(`F(T)`) 및 미분(`-dF/dT`) 융해 곡선 렌더링.
- **원클릭 내보내기 & 특이성 검증**: 서열 복사, 올리고 주문 CSV 및 주석 FASTA 다운로드, **UCSC In-Silico PCR** · **NCBI Primer-BLAST** · **UCSC Genome Browser** · **Ensembl** 바로가기 제공.
- **7개 언어 UI**: 한국어, 영어, 일본어, 독일어, 스페인어, 이탈리아어, 중국어(간체) 즉시 전환.

---

## GitHub Pages 배포 방법

1. 저장소를 GitHub에 푸시합니다 (예: `https://github.com/tatsuroyamaguchi/PrimerLite`).
2. 저장소의 **Settings → Pages**로 이동합니다.
3. **Source**에서 **Deploy from a branch**를 선택하고, 브랜치를 **`main`**, 폴더를 **`/ (root)`**로 지정한 뒤 **Save**를 클릭합니다.
4. 약 1분 후 `index.html`이 자동으로 `PrimerLite.html`로 리디렉션됩니다:
   `https://tatsuroyamaguchi.github.io/PrimerLite/`

---

## 로컬 자동 테스트 (선택 사항)

개발자를 위한 Node.js 테스트 스위트가 포함되어 있습니다 (Node.js ≥ 18, npm 설치 불필요):

```bash
node tests/test_html_engine.mjs
```

---

## 외부 API, 개인정보 및 면책 조항

- **공개 REST API**: 온라인 좌표 해석 및 공통 SNP 조회 시 브라우저가 직접 [Ensembl REST API](https://rest.ensembl.org/), [NCBI E-utilities](https://eutils.ncbi.nlm.nih.gov/), [NCBI Variation Services](https://api.ncbi.nlm.nih.gov/variation/v0/), [UCSC Genome API](https://api.genome.ucsc.edu/), [VariantValidator](https://rest.variantvalidator.org/)에 요청하며 중계 서버를 거치지 않습니다.
- **오프라인 프라이버시**: DNA / FASTA 기반 설계 및 인실리코 검증은 외부로 서열을 전송하지 않고 100% 브라우저 내부에서 처리됩니다.
- **연구 목적 전용**: 임상 또는 진단 목적으로 사용하기 전에는 반드시 UCSC In-Silico PCR / NCBI Primer-BLAST를 통한 전유전체 특이성 확인과 실험적 검증을 수행하세요.

---

## 라이선스

[MIT 라이선스](../LICENSE)로 배포됩니다. Copyright (c) 2026 Tatsuro Yamaguchi.
