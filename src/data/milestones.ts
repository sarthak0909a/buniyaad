export type MilestoneStatus = 'approved' | 'active' | 'pending';

export interface ProjectMilestone {
  id: string;
  stage: number;
  title: { en: string; hi: string };
  targetDate: string;
  budgetShare: string;
  status: MilestoneStatus;
  ownerApproved: boolean;
  contractorNote: { en: string; hi: string };
  checklist: { en: string[]; hi: string[] };
}

export const DEMO_PROJECT_META = {
  code: 'BNY-2026-014',
  homeowner: 'Mehta Residence',
  location: { en: 'Saket, South Delhi · G+1 (2,400 sq. ft.)', hi: 'साकेत, साउथ दिल्ली · G+1 (2,400 वर्ग फुट)' },
  engineer: 'Ananya Verma (Lead Civil)',
  contractor: 'Shree Infra Works',
};

export const INITIAL_MILESTONES: ProjectMilestone[] = [
  {
    id: 'ms-design',
    stage: 1,
    title: { en: 'Architectural Plans & BOQ Lock', hi: 'नक्शा और BOQ स्वीकृति' },
    targetDate: '12 Aug 2026',
    budgetShare: '10%',
    status: 'approved',
    ownerApproved: true,
    contractorNote: {
      en: 'Structural drawings stamped and brand schedule signed by homeowner.',
      hi: 'स्ट्रक्चरल ड्राइंग और ब्रांड शेड्यूल पर मकान मालिक के हस्ताक्षर पूर्ण।',
    },
    checklist: {
      en: ['Soil bearing test uploaded', 'Final floorplan frozen', 'Brand & finish schedule signed'],
      hi: ['मृदा परीक्षण रिपोर्ट अपलोड', 'अंतिम फ्लोरप्लान लॉक', 'ब्रांड और फिनिश शेड्यूल स्वीकृत'],
    },
  },
  {
    id: 'ms-foundation',
    stage: 2,
    title: { en: 'Excavation, Footing & Plinth', hi: 'खुदाई, फुटिंग और प्लिंथ बीम' },
    targetDate: '28 Sep 2026',
    budgetShare: '20%',
    status: 'approved',
    ownerApproved: true,
    contractorNote: {
      en: 'Anti-termite treatment completed and plinth height verified against road level.',
      hi: 'दीमक-रोधी उपचार पूरा और सड़क स्तर से प्लिंथ ऊँचाई सत्यापित।',
    },
    checklist: {
      en: ['PCC bed leveled & checked', 'Anti-termite barrier sprayed', 'Plinth beam cured 10 days'],
      hi: ['PCC बेड लेवल की जांच', 'एंटी-टरमाइट स्प्रे पूर्ण', 'प्लिंथ बीम की 10 दिन तराई'],
    },
  },
  {
    id: 'ms-structure',
    stage: 3,
    title: { en: 'RCC Slab & External Brickwork', hi: 'RCC छत और बाहरी चिनाई' },
    targetDate: '15 Dec 2026',
    budgetShare: '30%',
    status: 'active',
    ownerApproved: false,
    contractorNote: {
      en: 'First floor slab shuttering complete; rebar spacing inspection scheduled tomorrow.',
      hi: 'पहली मंजिल की शटरिंग पूरी; कल सरिया दूरी की जांच निर्धारित।',
    },
    checklist: {
      en: ['Rebar cover blocks placed (20mm)', 'Fan boxes & conduits checked', 'Slump test recorded'],
      hi: ['20mm कवर ब्लॉक लगाए गए', 'फैन बॉक्स और पाइप चेक', 'स्लम्प टेस्ट रिकॉर्ड'],
    },
  },
  {
    id: 'ms-mep',
    stage: 4,
    title: { en: 'Plumbing, Wiring & Waterproofing', hi: 'प्लंबिंग, वायरिंग और वाटरप्रूफिंग' },
    targetDate: '24 Feb 2027',
    budgetShare: '20%',
    status: 'pending',
    ownerApproved: false,
    contractorNote: {
      en: 'CPVC pressure test and 48-hour bathroom ponding test planned before tiling.',
      hi: 'टाइल लगाने से पहले CPVC प्रेशर टेस्ट और 48 घंटे का पॉन्डिंग टेस्ट निर्धारित।',
    },
    checklist: {
      en: ['CPVC 6-bar pressure test', 'Earthing pit resistance verified', '48-hr ponding test photos'],
      hi: ['CPVC प्रेशर टेस्ट', 'अर्थिंग पिट जांच', '48-घंटे पॉन्डिंग टेस्ट फोटो'],
    },
  },
  {
    id: 'ms-handover',
    stage: 5,
    title: { en: 'Finishing, Snag Audit & Handover', hi: 'फिनिशिंग, स्नैग ऑडिट और हैंडओवर' },
    targetDate: '18 Apr 2027',
    budgetShare: '20%',
    status: 'pending',
    ownerApproved: false,
    contractorNote: {
      en: 'Final paint, electrical load check, and warranty folder compiled before keys.',
      hi: 'अंतिम पेंट, लोड टेस्ट और वारंटी फोल्डर तैयार होने के बाद चाबी हैंडओवर।',
    },
    checklist: {
      en: ['420-point snag list closed', 'Warranty & receipts folder handed over', 'Final deep clean complete'],
      hi: ['420-पॉइंट स्नैग लिस्ट बंद', 'वारंटी और बिल फोल्डर सौंपा', 'अंतिम डीप क्लीन पूर्ण'],
    },
  },
];
