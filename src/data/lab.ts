import photo2026 from '../assets/images/team-photo.jpg';
import photo2025 from '../assets/images/lab/graduation-2025.jpg';
import photo2024 from '../assets/images/lab/graduation-2024.jpg';
import type { Paper } from './publications';
import type { Text } from '../lib/site';

export const site = {
  name: { zh: '李晋课题组', en: 'LiJin Lab' },
  university: { zh: '海南医科大学', en: 'Hainan Medical University' },
  school: { zh: '智能医学与技术学院', en: 'School of Intelligent Medicine and Technology' },
  description: {
    zh: '课题组从事生物信息学与医学人工智能研究，关注肿瘤细胞的药物敏感性、肿瘤免疫微环境的异质性及组织形态与分子特征的关系。',
    en: 'We use bioinformatics and artificial intelligence to study drug sensitivity in cancer cells, heterogeneity in the tumor immune microenvironment, and the relationship between tissue morphology and molecular features.',
  },
  email: 'lijin@muhn.edu.cn',
  address: {
    zh: '海南省海口市龙华区椰海大道 234 号，海南医科大学润深楼 408-2 室',
    en: 'Room 408-2, Runshen Building, Hainan Medical University, 234 Yehai Avenue, Longhua District, Haikou, Hainan, China',
  },
  unit: {
    zh: '海南医科大学（海南省医学科学院）智能医学与技术学院',
    en: 'School of Intelligent Medicine and Technology, Hainan Medical University (Hainan Academy of Medical Sciences)',
  },
  funding: {
    zh: '课题组已主持 2 项国家自然科学基金项目、6 项省自然科学基金项目，发表 SCI 论文 60 余篇。',
    en: 'The lab has led two projects funded by the National Natural Science Foundation of China and six funded by provincial science foundations, and published over 60 SCI-indexed papers.',
  },
};

type Area = {
  id: string;
  title: Text;
  brief: Text;
  summary: Text;
  profiles: string[];
  topic?: Paper['tags'][number];
  papers: string[];
};

export const research: Area[] = [
  {
    id: 'drug-discovery',
    title: { zh: '药物基因组学与 AI 药物发现', en: 'Pharmacogenomics and AI drug discovery' },
    brief: {
      zh: '研究肿瘤细胞对化疗药物的敏感性及联合用药的协同作用，建设药物靶点数据库 HCDT。',
      en: 'Drug sensitivity, chemotherapy resistance, drug synergy and drug–target databases.',
    },
    summary: {
      zh: '课题组研究肿瘤细胞对药物的响应差异，关注化疗耐药、药物相互作用和药物重定位。相关工作包括乳腺癌耐药研究、基于多组学数据的药物组合预测，以及药物与靶点关系数据库 HCDT 的建设。',
      en: 'Our work on variation in drug response in cancer cells covers chemoresistance, drug interactions and repurposing. Projects include studies of chemotherapy resistance in breast cancer, prediction of drug combinations from multi-omics data, and development of the HCDT drug–target database.',
    },
    profiles: ['jin-li', 'limei-wang'],
    topic: 'drug-discovery',
    papers: ['10.3389/fbinf.2025.1661601', '10.1038/s41597-025-04981-2', '10.7717/peerj.19078'],
  },
  {
    id: 'single-cell',
    title: { zh: '单细胞多组学与肿瘤免疫', en: 'Single-cell multi-omics and tumor immunology' },
    brief: {
      zh: '分析肿瘤微环境中免疫细胞的组成与功能状态，研究它们与免疫治疗应答的关系。',
      en: 'Immune cell populations in tumors, their functional states and their relationship to immunotherapy response.',
    },
    summary: {
      zh: '课题组结合单细胞转录组和免疫组库数据，研究肿瘤微环境中免疫细胞的异质性、细胞间相互作用及受体多样性。已发表的工作涉及肝细胞癌免疫治疗中的干扰素信号，以及急性髓系白血病患者 B 细胞的活化状态与克隆特征。',
      en: 'We study immune cell heterogeneity, cell interactions and receptor diversity using single-cell transcriptomes and immune repertoire data. Published studies cover interferon signaling during immunotherapy for hepatocellular carcinoma and B-cell activation states and clonal signatures in acute myeloid leukemia.',
    },
    profiles: ['shengnan-guo'],
    topic: 'single-cell',
    papers: ['10.1136/jitc-2024-010534', '10.1136/jitc-2023-008318'],
  },
  {
    id: 'pathology',
    title: { zh: '数字病理', en: 'Digital pathology' },
    brief: {
      zh: '结合全切片图像和组学数据研究组织形态与分子特征的关系，关注病理分类模型的可解释性。',
      en: 'Whole-slide imaging, integration of histology and omics data, and interpretable classification.',
    },
    summary: {
      zh: '课题组研究数字病理全切片图像中的组织形态及其与分子特征的关系。目前的研究包括小样本条件下的弱监督学习与病理图像分类，以及结合医学影像和多组学数据分析慢性肾病的异质性。',
      en: 'We study tissue morphology in whole-slide pathology images and its relationship to molecular features. Current work includes weakly supervised image classification in small clinical cohorts and the integration of medical imaging and multi-omics data to study heterogeneity in chronic kidney disease.',
    },
    profiles: ['huirui-han', 'shengnan-guo', 'jiahong-ji', 'changqi-wang'],
    papers: [],
  },
];

export const photos = [
  { year: '2026', image: photo2026, title: { zh: '2026 届毕业合影', en: 'Class of 2026' } },
  { year: '2025', image: photo2025, title: { zh: '2025 届毕业合影', en: 'Class of 2025' } },
  { year: '2024', image: photo2024, title: { zh: '2024 届师生合影', en: 'Faculty and students, 2024' } },
];
