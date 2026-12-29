/**
 * Automated verification for standalone PrimerLite.html core JS engine & 7-language i18n.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const html = fs.readFileSync(new URL("../PrimerLite.html", import.meta.url), "utf8");
const m = html.match(/<script id="primerlite-core">([\s\S]*?)<\/script>/);
assert.ok(m, "Could not find <script id='primerlite-core'> in PrimerLite.html");

const sandbox = {
  module: { exports: {} },
  exports: {},
  fetch: globalThis.fetch,
  AbortController: globalThis.AbortController,
  setTimeout, clearTimeout, console, URL, Blob, Uint8Array, Int32Array, Map, Set, RegExp, Math, Number, String, Object, Array
};
vm.runInNewContext(m[1], sandbox);
const core = sandbox.module.exports;

// 1. Verify all 7 languages exist and share identical top-level & nested keys
const expectedLangs = ["ja", "en", "de", "es", "it", "zh", "ko"];
assert.deepEqual(Object.keys(core.I18N).sort(), [...expectedLangs].sort());
const refKeys = Object.keys(core.I18N.en).sort();
const refFmtKeys = Object.keys(core.I18N.en.fmtNames).sort();
const refSvgTracks = Object.keys(core.I18N.en.svgTracks).sort();
const refSvgLegend = Object.keys(core.I18N.en.svgLegend).sort();

for (const lang of expectedLangs) {
  const dict = core.I18N[lang];
  assert.deepEqual(Object.keys(dict).sort(), refKeys, `Key mismatch in ${lang}`);
  assert.deepEqual(Object.keys(dict.fmtNames).sort(), refFmtKeys, `fmtNames mismatch in ${lang}`);
  assert.deepEqual(Object.keys(dict.svgTracks).sort(), refSvgTracks, `svgTracks mismatch in ${lang}`);
  assert.deepEqual(Object.keys(dict.svgLegend).sort(), refSvgLegend, `svgLegend mismatch in ${lang}`);
  assert.equal(dict.fmtTable.length, 13, `fmtTable must have 13 rows in ${lang}`);
}
console.log("[PASS] All 7 languages (ja, en, de, es, it, zh, ko) have 100% key parity");

// 2. Verify all 12 input formats parse accurately
const parseCases = [
  ["TP53:c.524G>A", "gene_hgvs_c"],
  ["NM_000277.2:c.1A>G", "transcript_hgvs"],
  ["rs1228544607", "rsid"],
  ["chrX:153803771:1:A", "spdi_or_strand"],
  ["TP53:p.R175H", "gene_hgvs_p"],
  ["NC_000017.11:g.7675088C>T", "genomic_hgvs"],
  ["chr17-7675088-C-T", "vcf_variant"],
  ["chr17:7675050-7675150", "genomic_region"],
  ["chr17:7675088", "genomic_pos"],
  ["VCV000012374", "clinvar_id"],
  ["TP53 exon 5", "gene_exon"],
  ["MGMT promoter", "gene_promoter"],
  ["MLH1 TSS", "gene_promoter"]
];
for (const [input, expectedFmt] of parseCases) {
  const parsed = core.parseSingleInput(input);
  assert.equal(parsed.fmt, expectedFmt, `Expected ${expectedFmt} for ${input}, got ${parsed.fmt}`);
}
console.log("[PASS] All 11 text input formats parsed accurately");

// 3. Verify batch parser (VCF, CSV, multiline)
const vcfSample = "##fileformat=VCFv4.2\n#CHROM\tPOS\tID\tREF\tALT\nchr17\t7675088\t.\tC\tT\n";
assert.deepEqual([...core.parseBatchText(vcfSample)], ["chr17-7675088-C-T"]);
assert.deepEqual([...core.parseBatchText("variant,gene\nTP53:c.524G>A,TP53\n")], ["TP53:c.524G>A"]);
console.log("[PASS] Batch VCF / CSV parsing passed");

// 4. Verify offline FASTA parsing + Sanger primer design + SNP avoidance + M13 + SVG + CSV
const demoFasta = `>TP53_exon5_demo
TACTCCCCTGCCCTCAACAAGATGTTTTGCCAACTGGCCAAGACCTGCCCTGTGCAGCTGTGGGTTGATTCCACACCCCC
GCCCGGCACCCGCGTCCGCGCCATGGCCATCTACAAGCAGTCACAGCACATGACGGAGGTTGTGAGGCGCTGCCCCCACC
ATGAGCGCTGCTCAGATAGCGATGGTCTGGCCCCTCCTCAGCATCTTATCCGAGTGGAAGGAAATTTGCGTGTGGAGTAT
TTGGATGACAGAAACACTTTTCGACATAGTGTGGTGGTGCCCTATGAGCCGCCTGAGGTTGGCTCTGACTGTACCACCAT
CCACTACAACTACATGTGTAACAGTTCCTGCATGGGCGGCATGAACCGGAGGCCCATCCTCACCATCATCACACTGGAAG
ACTCCAGTGGTAATCTACTGGGACGGAACAGCTTTGAGGTGC[G/A]TGTTTGTGCCTGTCCTGGGAGAGACCGGCGCAC
AGAGGAAGAGAATCTCCGCAAGAAAGGGGAGCCTCACCACGAGCTGCCCCCAGGGAGCACTAAGCGAGCACTGCCCAACA
ACACCAGCTCCTCTCCCCAGCCAAAGAAGAAACCACTGGATGGAGAATATTTCACCCTTCAGATCCGTGGGCGTGAGCGC
TTCGAGATGTTCCGAGAGCTGAATGAGGCCTTGGAACTCAAGGATGCCCAGGCTGGGAAGGAGCCAGGGGGGAGCAGGGC
TCACTCCAGCCACCTGAAGTCCAAAAAGGGTCAGTCTACCTCCCGCCATAAAAAACTCATGTTCAAGACAGAAGGGCCTG`;

const parsedSeq = core.parseSingleInput(demoFasta);
assert.equal(parsedSeq.fmt, "raw_sequence");
assert.equal(parsedSeq.ref, "G");
assert.equal(parsedSeq.alt, "A");

const target = {
  query: demoFasta,
  parsed: parsedSeq,
  assembly: "Custom",
  chrom: "Custom",
  targetStart: parsedSeq.seqTargetStart0 + 1,
  targetEnd: parsedSeq.seqTargetStart0 + parsedSeq.seqTargetLen,
  templateStart: 1,
  templateEnd: parsedSeq.sequence.length,
  templateSeq: parsedSeq.sequence,
  refAllele: "G",
  altAllele: "A",
  displayLabel: "TP53_exon5_demo",
  resolutionSource: "Direct",
  commonSnps: [],
  exons: [],
  warnings: []
};

const tFn = (k) => core.I18N.en[k] || k;
const cfg = {
  productSizeMin: 300, productSizeOpt: 450, productSizeMax: 650,
  sangerMarginBp: 80, primerSizeMin: 18, primerSizeOpt: 20, primerSizeMax: 25,
  tmMin: 57, tmOpt: 60, tmMax: 63, maxTmDiff: 2.0,
  gcMin: 40, gcOpt: 50, gcMax: 60, gcClamp: 1, maxPolyX: 4,
  numReturn: 5, maskCommonSnps: true, addM13Tails: true,
  m13FwdTail: "TGTAAAACGACGGCCAGT", m13RevTail: "CAGGAAACAGCTATGACC"
};

const res = core.designSangerPrimers(target, cfg, tFn);
assert.equal(res.error, null);
assert.ok(res.pairs.length >= 1, "Expected at least 1 Sanger primer pair");
const top = res.pairs[0];
assert.ok(top.productSize >= 300 && top.productSize <= 650);
assert.ok(top.distFwdToTarget >= 80, `Fwd dist ${top.distFwdToTarget} < 80`);
assert.ok(top.distTargetToRev >= 80, `Rev dist ${top.distTargetToRev} < 80`);
assert.ok(top.ampliconSeq.startsWith(top.fwdSeq));
assert.ok(top.ampliconSeq.endsWith(core.reverseComplement(top.revSeq)));
assert.equal(top.fwdOrderSeq, cfg.m13FwdTail.toLowerCase() + top.fwdSeq);
assert.equal(top.revOrderSeq, cfg.m13RevTail.toLowerCase() + top.revSeq);

// SNP avoidance test
const midPos = Math.floor((top.fwdStart + top.fwdEnd) / 2);
const targetWithSnp = {
  ...target,
  commonSnps: [{ rsid: "rs999999", chrom: "Custom", start: midPos, end: midPos, ref: "C", alts: "T", maxMaf: 0.25 }]
};
const resSnp = core.designSangerPrimers(targetWithSnp, cfg, tFn);
assert.ok(resSnp.pairs.length >= 1);
assert.equal(resSnp.pairs[0].overlappingSnps.length, 0);
assert.ok(!(resSnp.pairs[0].fwdStart <= midPos && midPos <= resSnp.pairs[0].fwdEnd));

// SVG, annotated sequence & CSV generation
const svg = core.renderAmpliconSvg(targetWithSnp, resSnp.pairs[0], core.I18N.ja);
assert.ok(svg.startsWith("<svg") && svg.endsWith("</svg>"));
const mapTxt = core.formatAnnotatedAmplicon(target, top);
assert.ok(mapTxt.includes(">>>>") && mapTxt.includes("****") && mapTxt.includes("<<<<"));
const csv = core.buildOligoOrderCsv([{ label: "TP53", result: res }]);
assert.ok(csv.includes("Oligo_Name") && csv.includes(top.fwdOrderSeq));

console.log(`[PASS] Pure-JS Sanger engine (top pair: ${top.productSize} bp, F=${top.fwdSeq} Tm=${top.fwdTm}°C, R=${top.revSeq} Tm=${top.revTm}°C)`);

// 5. Verify Bisulfite Methylation engine (CpG islands, conversion, BSP top/bottom, MSP M+U)
const cpgSeq = (
  "TCTCCAGGTCCCGCCCGCAGGCCCCAGCCCCAGCCCCGCCGCCTCCTGCAGCCCCGGCGCCCTCCCCTTCCCGCCTGCCC" +
  "AGGCGCCTCCCTCCCCCGCTCCCGCGCCTCCCTGCCCCGGGCCGCCCCGGCCCGCCGCCCCCAGCCTGCCCACCCCCGCC" +
  "CCAGCCCAGCCCCGCCCCTCGGCCCCGCCCCCGCCTGCCCCGGCCGGCCCCGCCCTCCCGGCCCCGCCTCGGCCCCCCCG" +
  "CCCCGGCCGCCTCGCCCCGCCCCCAGGGCCGCCCCGCCCCCAGCCCCGCCCCTGCCCAGCCCCTCGGCCCCGCCCGCCCG" +
  "CGCCCAGCCCCGCCCCCAGCCCCTGCCTGGCCCTCCCCGCCGCCCCCAGCCCCGCCCCTCCCCGGCCGCCTCCCCCGCCC" +
  "AGCCCCTGCCTGCCCGCCCAGCCCCTCCCTCCCCGCCTGCCCAGGCCCTCCCCGCCTCGCCCCAGCCCCGCCCCTCCCCT" +
  "GCCCAGGCCCTCCCTCCCCGCCCGCCCAGCCCCTCCCTCCCCGCCTGCCCAGGCCCTCCCCGCCGCCCCCAGCCCCGCCC"
);
const conv = core.bisulfiteConvert("ATCGTACC");
assert.equal(conv.methSeq, "ATCGTATT");
assert.equal(conv.unmethSeq, "ATTGTATT");

const islands = core.detectCpGIslands(cpgSeq);
assert.ok(islands.length >= 1, "Expected CpG island detection on MGMT-like sequence");

const methTarget = {
  query: "MGMT_demo",
  parsed: core.parseSingleInput(">MGMT_demo\n" + cpgSeq),
  assembly: "Custom",
  chrom: "Custom",
  targetStart: 120,
  targetEnd: 440,
  templateStart: 1,
  templateEnd: cpgSeq.length,
  templateSeq: cpgSeq,
  displayLabel: "MGMT_demo",
  resolutionSource: "Direct",
  commonSnps: [],
  exons: [],
  warnings: []
};

// 5a. BSP (Top + strand & Bottom - strand)
for (const strand of ["+", "-"]) {
  const bspCfg = {
    assay: "bsp", strand, prodMin: 140, prodOpt: 240, prodMax: 380,
    lenMin: 20, lenOpt: 25, lenMax: 30, tmMin: 50, tmOpt: 57, tmMax: 65,
    maxTmDiff: 3.5, maxPolyX: 6, minNonCpgC: 4, bspMaxPrimerCpg: 0, mspMinPrimerCpg: 1,
    numReturn: 3, maskCommonSnps: true, addM13Tails: false, m13FwdTail: "", m13RevTail: ""
  };
  const bspRes = core.designBspPrimers(methTarget, bspCfg, tFn);
  assert.equal(bspRes.error, null, `BSP (${strand}) failed: ${bspRes.error}`);
  assert.ok(bspRes.pairs.length >= 1, `Expected BSP (${strand}) pairs`);
  const bp = bspRes.pairs[0];
  assert.ok(bp.ampliconCpgCount >= 1);
  assert.ok(bp.fwdNonCpgC >= 2 && bp.revNonCpgC >= 2);
  const bSvg = core.renderMethylationSvg(bspRes, bp, core.I18N.ja);
  assert.ok(bSvg.startsWith("<svg") && bSvg.endsWith("</svg>"));
  const bAlign = core.formatBisulfiteAlignment(bspRes, bp);
  assert.ok(bAlign.includes("++") && bAlign.includes(":"));
  const bCsv = core.buildMethylationOrderCsv(bspRes, 0);
  assert.ok(bCsv.includes("_BSP_F") && bCsv.includes("_BSP_R"));
  console.log(`[PASS] BSP (${strand} strand): ${bp.productSize} bp, ${bp.ampliconCpgCount} CpGs, F=${bp.fwdSeq}(${bp.fwdTm}°C), R=${bp.revSeq}(${bp.revTm}°C)`);
}

// 5b. MSP (Paired M + U)
const mspCfg = {
  assay: "msp", strand: "+", prodMin: 100, prodOpt: 160, prodMax: 260,
  lenMin: 18, lenOpt: 23, lenMax: 28, tmMin: 50, tmOpt: 58, tmMax: 68,
  maxTmDiff: 4.0, maxPolyX: 6, minNonCpgC: 3, bspMaxPrimerCpg: 0, mspMinPrimerCpg: 1,
  numReturn: 3, maskCommonSnps: true, addM13Tails: false, m13FwdTail: "", m13RevTail: ""
};
const mspRes = core.designMspPrimers(methTarget, mspCfg, tFn);
assert.equal(mspRes.error, null, `MSP failed: ${mspRes.error}`);
assert.ok(mspRes.pairs.length >= 1, "Expected MSP M+U sets");
const ms = mspRes.pairs[0];
assert.ok(ms.mPair.fwdCpgCnt >= 1 && ms.mPair.revCpgCnt >= 1);
assert.ok(ms.uPair.fwdCpgCnt >= 1 && ms.uPair.revCpgCnt >= 1);
assert.notEqual(ms.mPair.fwdSeq, ms.uPair.fwdSeq);
const mSvg = core.renderMethylationSvg(mspRes, ms, core.I18N.en);
assert.ok(mSvg.startsWith("<svg") && mSvg.endsWith("</svg>"));
const mCsv = core.buildMethylationOrderCsv(mspRes, 0);
assert.ok(mCsv.includes("_MSP_M_F") && mCsv.includes("_MSP_M_R") && mCsv.includes("_MSP_U_F") && mCsv.includes("_MSP_U_R"));
console.log(`[PASS] MSP (M+U): M=${ms.mPair.productSize}bp (MF=${ms.mPair.fwdSeq}), U=${ms.uPair.productSize}bp (UF=${ms.uPair.fwdSeq})`);

// 6. Verify SNP Genotyping Probe + qPCR Primer Engine (TaqMan MGB & Standard BHQ/TAMRA)
for (const chemistry of ["mgb", "standard"]) {
  const pCfg = {
    chemistry, probeStrand: "auto", dyePair: "FAM/VIC",
    ampMin: 65, ampOpt: 100, ampMax: 160,
    probeLenMin: chemistry === "mgb" ? 13 : 18,
    probeLenOpt: chemistry === "mgb" ? 16 : 24,
    probeLenMax: chemistry === "mgb" ? 19 : 30,
    probeTmMin: 65, probeTmOpt: 69, probeTmMax: 74,
    priTmOpt: 59, minDeltaTm: 6.0, numReturn: 3, maskCommonSnps: true
  };
  const pRes = core.designSnpProbeAssay(target, pCfg, tFn);
  assert.equal(pRes.error, null, `Probe (${chemistry}) failed: ${pRes.error}`);
  assert.ok(pRes.assays.length >= 1, `Expected probe assays for ${chemistry}`);
  const a = pRes.assays[0];
  assert.ok(a.productSize >= 65 && a.productSize <= 160);
  assert.ok(a.refProbeSeq && a.altProbeSeq && a.refProbeSeq !== a.altProbeSeq);
  assert.ok(a.refProbeSeq[0] !== "G" && a.altProbeSeq[0] !== "G", "Probe must avoid 5' G quenching");
  assert.ok(a.probeStart > a.fwdEnd && a.probeEnd < a.revStart, "Probe must lie strictly between Fwd and Rev primers");
  assert.ok(a.probeMinusPriTm >= 6.0, `Probe Tm must exceed Primer Tm by >=6C, got ${a.probeMinusPriTm}`);
  assert.ok(a.ampliconSeq.startsWith(a.fwdSeq) && a.ampliconSeq.endsWith(core.reverseComplement(a.revSeq)));
  const pSvg = core.renderProbeAssaySvg(target, a, core.I18N.ja);
  assert.ok(pSvg.startsWith("<svg") && pSvg.endsWith("</svg>"));
  const pAlign = core.formatProbeAlignment(target, a);
  assert.ok(pAlign.includes("====") && pAlign.includes("*"));
  const pCsv = core.buildProbeOrderCsv(pRes, 0);
  assert.ok(pCsv.includes("_Probe_REF") && pCsv.includes("_Probe_ALT") && pCsv.includes("FAM") && pCsv.includes("VIC"));
  console.log(`[PASS] SNP Probe (${chemistry}): amp=${a.productSize}bp, strand=${a.probeStrand}, REF=${a.refProbeSeq}, ALT=${a.altProbeSeq}, effTm=${a.meanProbeEffTm}°C (+${a.probeMinusPriTm}°C)`);
}

// 7. Verify HRM (High-Resolution Melting) engine
assert.equal(core.classifySnpMeltClass("G", "A").cls, "Class 1");
assert.equal(core.classifySnpMeltClass("C", "A").cls, "Class 2");
assert.equal(core.classifySnpMeltClass("C", "G").cls, "Class 3");
assert.equal(core.classifySnpMeltClass("A", "T").cls, "Class 4");
const hrmCfg = { ampMin: 55, ampOpt: 85, ampMax: 125, priTmOpt: 60, avoidAmpSnp: true, maskCommonSnps: true, numReturn: 3 };
const hrmRes = core.designHrmPrimers(target, hrmCfg, tFn);
assert.equal(hrmRes.error, null, `HRM failed: ${hrmRes.error}`);
assert.ok(hrmRes.pairs.length >= 1);
const hp = hrmRes.pairs[0];
assert.ok(hp.productSize >= 55 && hp.productSize <= 125);
assert.ok(hp.wtTm > 60 && hp.mutTm !== null && hp.deltaTm > 0);
const hrmMeltSvg = core.renderMeltCurveSvg([
  { label: "WT", color: "#0969da", tm: hp.wtTm },
  { label: "Het", color: "#8250df", tm: hp.wtTm, tm2: hp.mutTm, isHet: true },
  { label: "MUT", color: "#cf222e", tm: hp.mutTm }
]);
assert.ok(hrmMeltSvg.startsWith("<svg") && hrmMeltSvg.endsWith("</svg>"));
const altSubs = core.computeAltSubstitutionTms(target, hp, "A");
assert.equal(altSubs.length, 3, "Expected all 3 non-WT single-base substitutions");
assert.equal(altSubs[0].altBase, "A");
assert.equal(altSubs[0].isPrimary, true);
const multiCurveSvg = core.renderMeltCurveSvg([
  { label: "WT", color: "#0969da", tm: hp.wtTm },
  ...altSubs.map(s => ({ label: `${s.refBase}>${s.altBase}`, color: "#1a7f37", tm: s.tm }))
]);
assert.ok(multiCurveSvg.startsWith("<svg") && multiCurveSvg.endsWith("</svg>"));
console.log(`[PASS] HRM: amp=${hp.productSize}bp, WT=${hp.wtTm}°C, altSubs=${altSubs.map(s => `${s.refBase}>${s.altBase}:${s.tm}°C(${s.signedDelta >= 0 ? "+" : ""}${s.signedDelta})`).join(", ")}`);

// 8. Verify MS-HRM (Methylation-Sensitive HRM, Wojdacz & Dobrovic 2007) + optional 3'-C3 Unlabeled Probe
const msHrmCfg = {
  assay: "mshrm", strand: "+", mshrmCpgMode: "classic", mshrmUnlabeledProbe: true,
  prodMin: 70, prodOpt: 105, prodMax: 150, lenMin: 18, lenOpt: 22, lenMax: 27,
  tmMin: 50, tmOpt: 57, tmMax: 65, maxTmDiff: 3.5, maxPolyX: 6,
  minNonCpgC: 3, bspMaxPrimerCpg: 0, mspMinPrimerCpg: 1, numReturn: 3,
  maskCommonSnps: true, addM13Tails: false, m13FwdTail: "", m13RevTail: ""
};
const msHrmRes = core.designMsHrmPrimers(methTarget, msHrmCfg, tFn);
assert.equal(msHrmRes.error, null, `MS-HRM failed: ${msHrmRes.error}`);
assert.ok(msHrmRes.pairs.length >= 1);
const mhp = msHrmRes.pairs[0];
assert.ok(mhp.productSize >= 70 && mhp.productSize <= 150);
assert.ok(mhp.ampliconCpgCount >= 2 && mhp.deltaTmMeth > 0);
assert.ok(mhp.unlabeledProbe, "Expected 3'-C3 unlabeled probe inside MS-HRM amplicon");
assert.ok(mhp.unlabeledProbe.deltaTm > 0 && mhp.unlabeledProbe.cpgCount >= 1);
const msHrmProbeSvg = core.renderMethylationSvg(msHrmRes, mhp, core.I18N.ja);
assert.ok(msHrmProbeSvg.startsWith("<svg") && msHrmProbeSvg.includes("Unlabeled Probe"));
const msHrmMeltProbeSvg = core.renderMeltCurveSvg([
  { label: "0%", color: "#0969da", tm: mhp.tmUnmeth, probeTm: mhp.unlabeledProbe.tmUnmeth },
  { label: "100%", color: "#cf222e", tm: mhp.tmMeth, probeTm: mhp.unlabeledProbe.tmMeth }
]);
assert.ok(msHrmMeltProbeSvg.startsWith("<svg") && msHrmMeltProbeSvg.endsWith("</svg>"));
const msHrmCsv = core.buildMethylationOrderCsv(msHrmRes, 0);
assert.ok(msHrmCsv.includes("_MSHRM_F") && msHrmCsv.includes("_MSHRM_R") && msHrmCsv.includes("_MSHRM_UnlabeledProbe"));
console.log(`[PASS] MS-HRM + Unlabeled Probe: amp=${mhp.productSize}bp, ${mhp.ampliconCpgCount} CpGs, probe=${mhp.unlabeledProbe.seq} (Meth ${mhp.unlabeledProbe.tmMeth}°C / Unmeth ${mhp.unlabeledProbe.tmUnmeth}°C)`);

// 8b. Verify MethyLight (M-specific qPCR & M+U Dual-Probe dPCR)
for (const mlMode of ["m_only", "dual_dpcr"]) {
  const mlCfg = {
    assay: "methylight", strand: "+", mlMode, mlChem: "mgb", mlDye: "FAM/VIC",
    prodMin: 60, prodOpt: 95, prodMax: 145, lenMin: 18, lenOpt: 22, lenMax: 28,
    tmMin: 52, tmOpt: 58, tmMax: 64, maxTmDiff: 3.5, maxPolyX: 6,
    minNonCpgC: 3, mlProbeTmMin: 65, mlProbeTmMax: 74, mlMinDeltaTm: 5.5, mlProbeMinCpg: 2,
    numReturn: 3, maskCommonSnps: true, addM13Tails: false, m13FwdTail: "", m13RevTail: ""
  };
  const mlRes = core.designMethyLightAssay(methTarget, mlCfg, tFn);
  assert.equal(mlRes.error, null, `MethyLight (${mlMode}) failed: ${mlRes.error}`);
  assert.ok(mlRes.pairs.length >= 1, `Expected MethyLight (${mlMode}) assays`);
  const mlp = mlRes.pairs[0];
  assert.ok(mlp.mProbeSeq && mlp.probeCpgCnt >= 1 && mlp.probeMinusPriTm >= 3.0);
  if (mlMode === "dual_dpcr") assert.ok(mlp.uProbeSeq && mlp.uProbeTm, "Expected matched U-probe for dual_dpcr");
  const mlSvg = core.renderMethylationSvg(mlRes, mlp, core.I18N.en);
  assert.ok(mlSvg.startsWith("<svg") && mlSvg.includes("MethyLight M-Probe"));
  const mlAlign = core.formatBisulfiteAlignment(mlRes, mlp);
  assert.ok(mlAlign.includes("====") && mlAlign.includes("M-Probe"));
  const mlCsv = core.buildMethylationOrderCsv(mlRes, 0);
  assert.ok(mlCsv.includes("_MethyLight_M_Probe"));
  if (mlMode === "dual_dpcr") assert.ok(mlCsv.includes("_MethyLight_U_Probe"));
  console.log(`[PASS] MethyLight (${mlMode}): amp=${mlp.productSize}bp, M-Probe=${mlp.mProbeSeq}(${mlp.mProbeTm.effTm}°C)${mlp.uProbeSeq ? `, U-Probe=${mlp.uProbeSeq}(${mlp.uProbeTm.effTm}°C)` : ""}`);
}

// 9. Verify dPCR CNV / Absolute Quantification (single probe, ultra-short amplicon)
const cnvCfg = {
  platform: "dpcr_cnv", chemistry: "mgb", probeStrand: "auto", dyePair: "FAM/VIC",
  ampMin: 60, ampOpt: 85, ampMax: 115, probeLenMin: 13, probeLenOpt: 16, probeLenMax: 19,
  probeTmMin: 65, probeTmOpt: 69, probeTmMax: 74, priTmOpt: 59.5, minDeltaTm: 6.0,
  numReturn: 3, maskCommonSnps: true
};
const cnvRes = core.designDpcrCnvAssay(target, cnvCfg, tFn);
assert.equal(cnvRes.error, null, `dPCR CNV failed: ${cnvRes.error}`);
assert.ok(cnvRes.assays.length >= 1);
const ca = cnvRes.assays[0];
assert.ok(ca.productSize >= 60 && ca.productSize <= 115);
assert.equal(ca.altProbeSeq, null);
assert.ok(ca.refProbeSeq[0] !== "G");
console.log(`[PASS] dPCR CNV: amp=${ca.productSize}bp, probe=${ca.refProbeSeq} (${ca.meanProbeEffTm}°C), F=${ca.fwdSeq}, R=${ca.revSeq}`);

// 10. Verify In-Silico PCR / Primer & Probe Simulator (standard, probe, M13-tailed, swapped, bisulfite, oligo-only)
// 10a. Standard + Probe + SNP melt curves
const isRes = core.simulateInsilicoPcr(
  "TAATCTACTGGGACGGAACA",
  "GAGATTCTCTTCCTCTGTGC",
  "ACAAACACGCACCTC",
  target,
  { probeChem: "mgb", maxMm: 1, bisulfite: false, bisStrand: "+" },
  tFn
);
assert.equal(isRes.error, null, `In-Silico PCR failed: ${isRes.error}`);
assert.equal(isRes.products.length, 1);
const isp = isRes.products[0];
assert.equal(isp.productSize, 82);
assert.equal(isp.coversTarget, true);
assert.equal(isp.probeBinding.bound, true);
assert.equal(isp.probeBinding.coversTargetSnp, true);
assert.equal(isp.altSubs.length, 3);
assert.ok(isp.wtTm > 80 && isp.mutTm !== null && isp.deltaTm > 0);

// 10b. M13-tailed + swapped primers still resolve accurately
const isSwapped = core.simulateInsilicoPcr(
  "caggaaacagctatgaccGAGATTCTCTTCCTCTGTGC",
  "tgtaaaacgacggccagtTAATCTACTGGGACGGAACA",
  "",
  target,
  { probeChem: "mgb", maxMm: 0, bisulfite: false, bisStrand: "+" },
  tFn
);
assert.equal(isSwapped.products.length, 1);
assert.equal(isSwapped.products[0].swapped, true);
assert.equal(isSwapped.products[0].productSize, 82);
assert.equal(isSwapped.products[0].fwdTailLen, 18);

// 10c. Bisulfite in-silico PCR (MS-HRM pair)
const isBis = core.simulateInsilicoPcr(
  mhp.fwdSeq, mhp.revSeq, "", methTarget,
  { probeChem: "mgb", maxMm: 0, bisulfite: true, bisStrand: "+" },
  tFn
);
assert.equal(isBis.products.length, 1);
assert.equal(isBis.products[0].productSize, mhp.productSize);
assert.ok(isBis.products[0].deltaTmMeth > 0);

// 10d. Oligo-only mode (no target/template)
const isOligo = core.simulateInsilicoPcr("TAGGGCACCACCACACTATG", "TTTCTTTGCTGCCGTCTTCC", "CACCCTGGCTTTCAAC", null, { probeChem: "mgb" }, tFn);
assert.equal(isOligo.error, null);
assert.ok(isOligo.oligoSummary.fwdInfo.tm > 55 && isOligo.oligoSummary.probeInfo.effTm > 65);

// 10e. Target-free genome-wide discovery parsers & pairing (GGGenome + UCSC BLAT PSL + single-anchor rescue)
const gggF = core.parseGggHits({
  error: "none",
  results: [
    { name: "chr17", strand: "+", position: 7674880, position_end: 7674899, edit_distance: 0 },
    { name: "chrUn_gl000220", strand: "+", position: 100, position_end: 119, edit_distance: 0 }
  ]
}, 20);
const gggR = core.parseGggHits({
  error: "none",
  results: [
    { docname: "chr17", strand: "-", pos: 7675250, length: 20, mis: 0 }
  ]
}, 20);
assert.equal(gggF.length, 1);
assert.equal(gggR.length, 1);
const pairedGgg = core.pairGenomeWideHits(gggF, gggR, { maxProd: 2000 });
assert.equal(pairedGgg.length, 1);
assert.equal(pairedGgg[0].mode, "paired");
assert.equal(pairedGgg[0].chrom, "chr17");
assert.equal(pairedGgg[0].estProdSize, 390);

const blatByQ = core.parseUcscBlatPsl({
  fields: ["matches","misMatches","repMatches","nCount","qNumInsert","qBaseInsert","tNumInsert","tBaseInsert","strand","qName","qSize","qStart","qEnd","tName","tSize","tStart","tEnd","blockCount","blockSizes","qStarts","tStarts"],
  blat: [
    [20, 0, 0, 0, 0, 0, 0, 0, "+", "F", 20, 0, 20, "chr17", 83257441, 7674879, 7674899, 1, "20", "0", "7674879"],
    [20, 0, 0, 0, 0, 0, 0, 0, "-", "R", 20, 0, 20, "chr17", 83257441, 7675249, 7675269, 1, "20", "0", "7675249"]
  ]
});
const pairedBlat = core.pairGenomeWideHits(blatByQ.F, blatByQ.R, { maxProd: 2000 });
assert.equal(pairedBlat.length, 1);
assert.equal(pairedBlat[0].mode, "paired");
assert.equal(pairedBlat[0].start, 7674880);
assert.equal(pairedBlat[0].end, 7675269);

// Single-anchor rescue when mate primer was <20 bp (missed by BLAT)
const anchorRescue = core.pairGenomeWideHits(blatByQ.F, [], { anchorFlank: 1500 });
assert.equal(anchorRescue.length, 1);
assert.equal(anchorRescue[0].mode, "anchor");
assert.equal(anchorRescue[0].chrom, "chr17");
console.log(`[PASS] In-Silico PCR: amp=${isp.productSize}bp (probe bound=${isp.probeBinding.bound}, WT=${isp.wtTm}°C, MUT=${isp.mutTm}°C, M13-tail+swapped=OK, bisulfite=OK, genome-wide GGG/BLAT+anchor=OK)`);
