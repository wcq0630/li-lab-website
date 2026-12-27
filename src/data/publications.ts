export const topics = {
  'drug-discovery': { zh: 'AI 药物发现', en: 'AI Drug Discovery' },
  'single-cell': { zh: '单细胞多组学', en: 'Single-cell Multi-omics' },
  bioinformatics: { zh: '生物信息学', en: 'Bioinformatics' },
  'medical-ai': { zh: '医学 AI', en: 'Medical AI' },
  'systems-biology': { zh: '系统生物学', en: 'Systems Biology' },
};

export type Paper = {
  year: string;
  title: string;
  authors: string;
  venue: string;
  doi: string;
  tags: (keyof typeof topics)[];
  representative?: boolean;
};

// Use the first online publication year. Within a year, put the latest paper first.
export const publications: Paper[] = [
  {
    year: '2025',
    title: 'Integrative genomics characterizes HCC eRNAs for prognosis and targeted therapy.',
    authors:
      'Chen Z, Wang L, Chen J, Li L, Zhang R, Zhu Y, Feng D, Han H, Li T, Liu X, Wang X, Wang Z, Wang H, Li X, Hao J, Zeng Z, Li J.',
    venue: 'Scientific Reports. 2025 Nov 25;15:41913.',
    doi: '10.1038/s41598-025-25853-0',
    tags: ['bioinformatics', 'systems-biology'],
    representative: true,
  },
  {
    year: '2025',
    title:
      'Prediction of Moderate-to-Severe Sepsis-Associated Acute Kidney Injury Using a Dual-Timepoint Machine Learning Model: Development, Multiregional Validation, and Clinical Deployment Study.',
    authors: 'Ge X, Chen W, Shi J, Zhang J, Tai H, Zhang Y, Wang B, Liu W, Chen S, Han H*.',
    venue: 'Journal of Medical Internet Research. 2025 Sep 30;27:e73840.',
    doi: '10.2196/73840',
    tags: ['medical-ai'],
  },
  {
    year: '2025',
    title:
      'Drug discovery for chemotherapeutic resistance based on pathway-responsive gene sets and its application in breast cancer.',
    authors:
      'Feng D#, Hao J#, Li L#, Chen J, Liu X, Zhang R, Han H, Li T, Wang X, Li X, Yu L, Li B*, Li J*, Wang L*.',
    venue: 'Frontiers in Bioinformatics. 2025 Sep 16;5:1661601.',
    doi: '10.3389/fbinf.2025.1661601',
    tags: ['drug-discovery', 'bioinformatics'],
    representative: true,
  },
  {
    year: '2025',
    title:
      'MK-NMF: a novel multiple kernel-based non-negative matrix factorization model to mine synergistic drug combinations in cell lines.',
    authors:
      'Li T#, Han H#, Chen J, Feng D, Chen Z, Wang X, Liu X, Zhang R, Wang Q, Li X, Li B*, Wang L*, Li J*.',
    venue: 'Current Bioinformatics. Online 2025 Jul 14. 2026;21(5):374–387.',
    doi: '10.2174/0115748936364740250614061809',
    tags: ['drug-discovery', 'medical-ai'],
    representative: true,
  },
  {
    year: '2025',
    title:
      'HCDT 2.0: A Highly Confident Drug-Target Database for Experimentally Validated Genes, RNAs, and Pathways.',
    authors:
      'Liu X#, Feng D#, Chen J, Li T, Wang X, Zhang R, Chen J, Cai X, Han H, Yu L, Li X, Li B, Wang L*, Li J*.',
    venue: 'Scientific Data. 2025 Apr 25;12(1):695.',
    doi: '10.1038/s41597-025-04981-2',
    tags: ['drug-discovery', 'bioinformatics'],
    representative: true,
  },
  {
    year: '2025',
    title:
      'Prediction of cancer cell line-specific synergistic drug combinations based on multi-omics data.',
    authors:
      'Chen J, Han H, Li L, Chen Z, Liu X, Li T, Wang X, Wang Q, Zhang R, Feng D, Yu L, Li X, Wang L, Li B*, Li J*.',
    venue: 'PeerJ. 2025 Feb 25;13:e19078.',
    doi: '10.7717/peerj.19078',
    tags: ['drug-discovery', 'single-cell'],
    representative: true,
  },
  {
    year: '2025',
    title:
      'Enhancer RNA in cancer: identification, expression, resources, relationship with immunity, drugs, and prognosis.',
    authors: 'Zhang R, Chen Z, Li T, Feng D, Liu X, Wang X, Han H, Yu L, Li X, Li B*, Wang L*, Li J*.',
    venue: 'Briefings in Functional Genomics. 2025 Jan 15;24:elaf007.',
    doi: '10.1093/bfgp/elaf007',
    tags: ['bioinformatics', 'systems-biology'],
    representative: true,
  },
  {
    year: '2024',
    title:
      'Integrated single-cell transcriptome and TCR profiles of hepatocellular carcinoma highlight the convergence on interferon signaling during immunotherapy.',
    authors:
      'Li T#, Guo S#, Xu C#, Zhang M, Lyu C, Xu H, Hou Z, Zhang M, Li X, Ren J, Liu C, Kong D, Hao D, Wang G.',
    venue: 'Journal for ImmunoTherapy of Cancer. 2024 Nov 24;12(11):e010534.',
    doi: '10.1136/jitc-2024-010534',
    tags: ['single-cell', 'systems-biology'],
  },
  {
    year: '2024',
    title: 'RNA-RBP interactions recognition using multi-label learning and feature attention allocation.',
    authors: 'Han H, Talpur B A, Liu W, et al.',
    venue: 'Journal of Cloud Computing. 2024 Mar 7;13:54.',
    doi: '10.1186/s13677-024-00612-0',
    tags: ['medical-ai', 'bioinformatics'],
  },
  {
    year: '2024',
    title:
      'Paired single-B-cell transcriptomics and receptor sequencing reveal activation states and clonal signatures that characterize B cells in acute myeloid leukemia.',
    authors: 'Guo S, Mohan GS, Wang B, Li T, Daver N, Zhao Y, Reville PK, Hao D, Abbas HA.',
    venue: 'Journal for ImmunoTherapy of Cancer. 2024 Feb 28;12(2):e008318.',
    doi: '10.1136/jitc-2023-008318',
    tags: ['single-cell'],
  },
  {
    year: '2022',
    title: 'HCDT: an integrated highly confident drug-target resource.',
    authors: 'Chen J, Chen Z, Chen R, Feng D, Li T, Han H, Bi X, Wang Z, Li K, Li Y, Li X, Wang L*, Li J*.',
    venue: 'Database (Oxford). 2022 Nov 24;2022:baac101.',
    doi: '10.1093/database/baac101',
    tags: ['drug-discovery', 'bioinformatics'],
  },
  {
    year: '2022',
    title:
      'Prognostic Implications and Immune Infiltration Characteristics of Chromosomal Instability-Related Dysregulated CeRNA in Lung Adenocarcinoma.',
    authors: 'Guo S#, Li T#, Xu D#, Xu J, Wang H, Li J, Bi X, Cao M, Xu Z, Xia Q, Cui Y, Li K.',
    venue: 'Frontiers in Molecular Biosciences. 2022 Mar 28;9:843640.',
    doi: '10.3389/fmolb.2022.843640',
    tags: ['bioinformatics', 'systems-biology'],
  },
  {
    year: '2021',
    title: 'DysPIA: A Novel Dysregulated Pathway Identification Analysis Method.',
    authors: 'Wang L, Xie W, Li K, Wang Z, Li X, Feng W*, Li J*.',
    venue: 'Frontiers in Genetics. 2021 Jul 5;12:647653.',
    doi: '10.3389/fgene.2021.647653',
    tags: ['bioinformatics', 'systems-biology'],
  },
  {
    year: '2020',
    title: 'Essentiality and Transcriptome-Enriched Pathway Scores Predict Drug-Combination Synergy.',
    authors: 'Li J, Huo Y, Wu X, Liu E, Zeng Z, Tian Z, Fan K, Stover D, Cheng L, Li L*.',
    venue: 'Biology (Basel). 2020 Sep 7;9(9):278.',
    doi: '10.3390/biology9090278',
    tags: ['drug-discovery', 'systems-biology'],
  },
  {
    year: '2019',
    title:
      'Identification of Alternatively-Activated Pathways between Primary Breast Cancer and Liver Metastatic Cancer Using Microarray Data.',
    authors:
      'Wang L#, Li J#, Liu E, Kinnebrew G, Zhang X, Stover D, Huo Y, Zeng Z, Jiang W, Cheng L, Feng W*, Li L*.',
    venue: 'Genes (Basel). 2019 Sep 25;10(10):753.',
    doi: '10.3390/genes10100753',
    tags: ['bioinformatics', 'systems-biology'],
  },
  {
    year: '2018',
    title: 'A Clinical Decision Support Framework for Heterogeneous Data Sources.',
    authors: 'Huang M, Han H, Wang H, Li L, Zhang Y, Bhatti UA.',
    venue: 'IEEE Journal of Biomedical and Health Informatics. 2018 Nov;22(6):1824–1833.',
    doi: '10.1109/JBHI.2018.2846626',
    tags: ['medical-ai'],
  },
  {
    year: '2016',
    title: 'eSNPO: An eQTL-based SNP Ontology and SNP functional enrichment analysis platform.',
    authors: 'Li J, Wang L, Jiang T, Wang J, Li X, Liu X, Wang C, Teng Z, Zhang R, Lv H, Guo M.',
    venue: 'Scientific Reports. 2016 Jul 29;6:30595.',
    doi: '10.1038/srep30595',
    tags: ['bioinformatics', 'systems-biology'],
  },
  {
    year: '2015',
    title:
      'A gene-based information gain method for detecting gene-gene interactions in case-control studies.',
    authors: 'Li J, Huang D, Guo M, Liu X, Wang C, Teng Z, Zhang R, Jiang Y, Lv H, Wang L.',
    venue: 'European Journal of Human Genetics. 2015 Nov;23(11):1566-72.',
    doi: '10.1038/ejhg.2015.16',
    tags: ['bioinformatics', 'systems-biology'],
  },
];
