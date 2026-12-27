import type { Text } from '../lib/site';
import lijin from '../assets/images/members/lijin.jpg';
import wanglimei from '../assets/images/members/wanglimei.jpg';
import hhr from '../assets/images/members/hhr.jpg';
import gsn from '../assets/images/members/gsn.jpg';
import czx from '../assets/images/members/czx.jpg';
import cm from '../assets/images/members/cm.jpg';
import masters from './masters.json';
import { chinaMonth, masterStatus, type Group, type Study } from '../lib/roster';

export type Member = {
  slug: string;
  group: Group;
  name: Text;
  role: Text;
  study?: Study;
  graduated?: number;
  focus?: Text;
  interests?: Text;
  destination?: Text;
  email?: string;
  photo?: ImageMetadata;
};

const portraits = import.meta.glob<ImageMetadata>('../assets/images/members/*.{png,jpg,jpeg,webp}', {
  eager: true, import: 'default',
});
export const rosterMonth = chinaMonth();

function master(record: Study & { zh: string; en: string; slug: string; photo?: string; focus?: Text; destination?: Text }): Member {
  const { zh, en, slug, entryYear, graduation, focus, destination } = record;
  const study = { entryYear, graduation };
  const photo = record.photo ? portraits['../assets/images/members/' + record.photo] : undefined;
  if (record.photo && !photo) throw new Error(zh + ' 的照片不存在 ' + record.photo);
  return {
    name: { zh, en }, slug, photo, study, focus, destination,
    ...masterStatus(study, rosterMonth),
  };
}

export const members: Member[] = [
  {
    slug: 'jin-li',
    group: 'faculty',
    name: { zh: '李晋', en: 'Jin Li' },
    role: { zh: '博士，教授，博士生导师，海南省拔尖人才', en: 'PhD, Professor, Doctoral Supervisor' },
    focus: {
      zh: '海南医科大学智能医学与技术学院（大数据研究中心）副院长，曾留学美国印第安纳大学和俄亥俄州立大学。长期从事人工智能和生物信息学教学与科研，研究方向包括机器学习、人工智能及其在药物基因组学、药物信息学和癌症系统生物学中的应用。',
      en: 'Professor Li is Vice Dean of the School of Intelligent Medicine and Technology (Big Data Research Center) at Hainan Medical University. He studied at Indiana University and The Ohio State University. His teaching and research span machine learning and bioinformatics, with applications in pharmacogenomics, pharmacoinformatics and cancer systems biology.',
    },
    email: 'lijin@muhn.edu.cn',
    interests: {
      zh: '药物组合预测、癌症风险通路挖掘、表达数量性状位点（eQTL）、基因间相互作用',
      en: 'Drug combination prediction, cancer risk pathways, expression quantitative trait loci (eQTLs) and gene interactions',
    },
    photo: lijin,
  },
  {
    slug: 'limei-wang',
    group: 'faculty',
    name: { zh: '王丽美', en: 'Limei Wang' },
    role: { zh: '博士，教授，海南省E类人才', en: 'PhD, Professor' },
    focus: {
      zh: '曾留学美国印第安纳大学和俄亥俄州立大学，从事医学大数据生物信息学相关研究，主要研究方向为癌症系统生物学和药物组学信息学。以第一作者或通讯作者身份发表SCI论文20余篇，主持2项海南省自然科学基金。',
      en: 'Professor Wang studied at Indiana University and The Ohio State University. She works on cancer systems biology and pharmacogenomics. She has authored more than 20 SCI-indexed papers as first or corresponding author and led two projects funded by the Hainan Provincial Natural Science Foundation.',
    },
    interests: {
      zh: '癌症系统生物学、药物组学信息学、医学大数据、生物信息学',
      en: 'Cancer systems biology, pharmacogenomics, biomedical data and bioinformatics',
    },
    photo: wanglimei,
  },
  {
    slug: 'huirui-han',
    group: 'faculty',
    name: { zh: '韩惠蕊', en: 'Huirui Han' },
    role: { zh: '博士，讲师', en: 'PhD, Lecturer' },
    focus: {
      zh: '现任智能医学与技术学院讲师，主要研究方向为智能医学，包括医学人工智能与深度学习、临床医学数据挖掘、病理图像智能识别等。主持海南省自然科学基金1项，发表SCI论文十余篇，指导本科生科研竞赛获省级以上奖励多项。',
      en: 'Dr Han studies medical AI, deep learning, clinical data mining and pathology image recognition. She has led a project funded by the Hainan Provincial Natural Science Foundation, published over ten SCI-indexed articles and supervised award-winning undergraduate research.',
    },
    interests: {
      zh: '数字病理、医学人工智能、深度学习、病理图像识别',
      en: 'Digital pathology, medical AI, deep learning and pathology image recognition',
    },
    photo: hhr,
  },
  {
    slug: 'shengnan-guo',
    group: 'faculty',
    name: { zh: '郭胜男', en: 'Shengnan Guo' },
    role: { zh: '教师，肿瘤生物学与生物医学大数据方向', en: 'Faculty Member' },
    focus: {
      zh: '聚焦肿瘤生物学与生物医学大数据分析研究，主要围绕肿瘤微环境细胞互作机制、空间异质性演化规律及免疫治疗应答与耐药调控网络开展研究。',
      en: 'Research focuses on tumor biology and biomedical big data, including tumor microenvironment interactions, spatial heterogeneity, immunotherapy response and resistance networks.',
    },
    interests: {
      zh: '数字病理、肿瘤微环境、空间异质性、免疫治疗应答',
      en: 'Digital pathology, the tumor microenvironment, spatial heterogeneity and immunotherapy response',
    },
    photo: gsn,
  },
  {
    slug: 'zhengxin-chen',
    group: 'phd',
    name: { zh: '陈正鑫', en: 'Zhengxin Chen' },
    role: { zh: '博士研究生', en: 'PhD Student' },
    photo: czx,
  },
  {
    slug: 'meng-cao',
    group: 'phd',
    name: { zh: '曹勐', en: 'Meng Cao' },
    role: { zh: '博士研究生', en: 'PhD Student' },
    photo: cm,
  },
  ...masters.map(master),
  {
    slug: 'jiaqi-chen',
    group: 'alumni',
    name: { zh: '陈家齐', en: 'Jiaqi Chen' },
    role: { zh: '已毕业学生', en: 'Graduate' },
    destination: { zh: '去向：中山大学读博。', en: 'Destination: PhD study at Sun Yat-sen University.' },
  },
  {
    slug: 'tianyi-li',
    group: 'alumni',
    name: { zh: '李天一', en: 'Tianyi Li' },
    role: { zh: '已毕业学生', en: 'Graduate' },
    destination: { zh: '去向：暨南大学读博。', en: 'Destination: PhD study at Jinan University.' },
  },
  {
    slug: 'dehua-feng',
    group: 'alumni',
    name: { zh: '冯德华', en: 'Dehua Feng' },
    role: { zh: '已毕业学生', en: 'Graduate' },
    destination: { zh: '去向：复旦大学读博。', en: 'Destination: PhD study at Fudan University.' },
  },
];

const slugs = new Set<string>();
for (const member of members) {
  if (!member.name.zh.trim() || !member.name.en.trim() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(member.slug) || slugs.has(member.slug)) {
    throw new Error('成员姓名为空、网址重复或格式错误 ' + member.slug);
  }
  slugs.add(member.slug);
}
