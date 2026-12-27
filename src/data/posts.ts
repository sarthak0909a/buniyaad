export interface LocalizedSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export interface BlogPost {
  slug: string;
  category: 'Budgeting' | 'Quality' | 'Planning' | 'Materials';
  categoryLabel: {
    en: string;
    hi: string;
  };
  title: {
    en: string;
    hi: string;
  };
  excerpt: {
    en: string;
    hi: string;
  };
  author: string;
  authorRole: {
    en: string;
    hi: string;
  };
  readTimeMinutes: number;
  publishedAt: string;
  accentTheme: 'blueprint' | 'terracotta' | 'sage' | 'amber';
  sections: {
    en: LocalizedSection[];
    hi: LocalizedSection[];
  };
}

export const SEED_POSTS: BlogPost[] = [
  {
    slug: 'home-construction-cost-delhi-ncr-2026',
    category: 'Budgeting',
    categoryLabel: { en: 'Budgeting', hi: 'बजटिंग' },
    title: {
      en: 'Real Home Construction Costs in Delhi NCR (2026 Breakdown)',
      hi: 'दिल्ली एनसीआर में घर बनाने की असली लागत (2026 पूरा हिसाब)',
    },
    excerpt: {
      en: 'Where every rupee actually goes across structure, finishing, MEP, and why low per-sq-ft quotes hide expensive extras.',
      hi: 'स्ट्रक्चर, फिनिशिंग और MEP में हर रुपया कहाँ जाता है, और सस्ते कोटेशन में कौन से छुपे खर्च होते हैं।',
    },
    author: 'Rohan Malhotra',
    authorRole: { en: 'Principal Estimator', hi: 'प्रमुख एस्टीमेटर' },
    readTimeMinutes: 5,
    publishedAt: '2026-11-18',
    accentTheme: 'terracotta',
    sections: {
      en: [
        {
          heading: 'Why two contractor quotes can differ by ₹500/sq. ft.',
          paragraphs: [
            'Most headline quotes leave out items that homeowners inevitably pay for later: underground water tanks, staircase granite, boundary walls, waterproofing warranties, or branded switches.',
            'Always compare quotes against a single Bill of Quantities (BOQ) listing brand grades, wall thicknesses, and electrical point counts before signing.',
          ],
          bullets: [
            'Structure & core civil usually takes 42–46% of total construction spend.',
            'Finishing (tiles, doors, windows, paint) averages 32–36%.',
            'Plumbing, electrical, and waterproofing account for 18–22%.',
          ],
        },
        {
          heading: 'Protect your budget with stage-wise payments',
          paragraphs: [
            'Never advance large lump sums ahead of work done on site. Tie every payment to a completed, engineer-checked milestone such as Plinth Beam, First Slab Casting, or Concealed Conduit Pressure Test.',
          ],
          callout: 'Rule of thumb: keep a 5% reserve separate from your BOQ for small design upgrades decided during finishing.',
        },
      ],
      hi: [
        {
          heading: 'दो ठेकेदारों के कोटेशन में ₹500/वर्ग फुट का अंतर क्यों होता है?',
          paragraphs: [
            'अधिकतर शुरुआती कोटेशन में ज़रूरी आइटम शामिल नहीं होते — जैसे अंडरग्राउंड पानी की टंकी, सीढ़ियों पर ग्रेनाइट, बाउंड्री वॉल, वाटरप्रूफिंग वारंटी या ब्रांडेड स्विच।',
            'एग्रीमेंट साइन करने से पहले हर कोटेशन की तुलना एक समान BOQ से करें जिसमें ब्रांड, दीवार की मोटाई और इलेक्ट्रिकल पॉइंट साफ लिखे हों।',
          ],
          bullets: [
            'स्ट्रक्चर और मुख्य सिविल कार्य में कुल लागत का लगभग 42–46% खर्च होता है।',
            'फिनिशिंग (टाइल, दरवाजे, खिड़कियाँ, पेंट) में 32–36% लगता है।',
            'प्लंबिंग, इलेक्ट्रिकल और वाटरप्रूफिंग पर 18–22% खर्च आता है।',
          ],
        },
        {
          heading: 'स्टेज-वाइज़ भुगतान से अपना बजट सुरक्षित रखें',
          paragraphs: [
            'साइट पर हुए काम से पहले बड़ी रकम एडवांस न दें। हर किस्त को किसी जाँचे गए माइलस्टोन से जोड़ें, जैसे प्लिंथ बीम, पहली छत की ढलाई या प्रेशर टेस्ट।',
          ],
          callout: 'सुझाव: फिनिशिंग के समय छोटे बदलावों के लिए BOQ के अलावा 5% का अलग रिज़र्व रखें।',
        },
      ],
    },
  },
  {
    slug: '7-site-quality-checks-before-slab-casting',
    category: 'Quality',
    categoryLabel: { en: 'Quality', hi: 'क्वालिटी' },
    title: {
      en: '7 Site Quality Checks Before Casting Your Roof Slab',
      hi: 'छत की ढलाई से पहले साइट पर करने वाले 7 ज़रूरी क्वालिटी चेक',
    },
    excerpt: {
      en: 'A simple phone-friendly checklist every homeowner should verify before the concrete mixer arrives.',
      hi: 'कंक्रीट मिक्सर आने से पहले हर मकान मालिक के लिए फोन-फ्रेंडली जांच सूची।',
    },
    author: 'Ananya Verma',
    authorRole: { en: 'Lead Structural Engineer', hi: 'लीड स्ट्रक्चरल इंजीनियर' },
    readTimeMinutes: 4,
    publishedAt: '2026-10-29',
    accentTheme: 'blueprint',
    sections: {
      en: [
        {
          heading: 'What to photograph and verify on slab day',
          paragraphs: [
            'Once concrete is poured, structural steel and concealed conduits are locked inside forever. Spending 20 minutes walking the shuttering the evening before saves decades of repair costs.',
          ],
          bullets: [
            'Confirm rebar diameter, spacing, and lap lengths match the structural drawing.',
            'Check cover blocks (20 mm slab / 25 mm beam) so steel never sits directly on shuttering.',
            'Verify shuttering props are plumb and braced to prevent sagging or honeycombing.',
            'Test concealed electrical conduits and fan-box positions before the pour starts.',
            'Record cement batch dates and confirm mechanical vibrator availability on site.',
          ],
        },
        {
          heading: 'Do not rush curing after the pour',
          paragraphs: [
            'Ponding water on top of the slab for at least 10 to 14 days is essential for concrete to reach its full design strength. Skipping curing is the #1 cause of hairline roof cracks in North Indian summers.',
          ],
        },
      ],
      hi: [
        {
          heading: 'ढलाई से एक दिन पहले क्या जाँचें और फोटो लें',
          paragraphs: [
            'एक बार कंक्रीट डलने के बाद सरिया और पाइप हमेशा के लिए बंद हो जाते हैं। एक शाम पहले 20 मिनट की जांच भविष्य के बड़े मरम्मत खर्च बचा देती है।',
          ],
          bullets: [
            'सरिये की मोटाई, दूरी और लैप लेंथ स्ट्रक्चरल ड्राइंग के अनुसार जांचें।',
            'कवर ब्लॉक (स्लैब में 20 mm / बीम में 25 mm) लगे हों ताकि सरिया सीधे शटरिंग से न छूए।',
            'शटरिंग प्रॉप्स सीधे और मज़बूत हों ताकि छत झुकने न पाए।',
            'कंसिल्ड इलेक्ट्रिकल पाइप और फैन बॉक्स की सही जगह ढलाई से पहले देख लें।',
            'सीमेंट की बैच तारीख नोट करें और साइट पर वाइब्रेटर मौजूद होना सुनिश्चित करें।',
          ],
        },
        {
          heading: 'ढलाई के बाद तराई (Curing) में जल्दबाज़ी न करें',
          paragraphs: [
            'छत को पूरी मज़बूती देने के लिए कम से कम 10 से 14 दिन तक पानी भरकर तराई ज़रूरी है। तराई कम होने से गर्मियों में छत पर बारीक दरारें आने का खतरा बढ़ जाता है।',
          ],
        },
      ],
    },
  },
  {
    slug: 'waterproofing-mistakes-indian-homes',
    category: 'Materials',
    categoryLabel: { en: 'Materials', hi: 'मटेरियल' },
    title: {
      en: '5 Waterproofing Mistakes That Cause Damp Walls Within a Year',
      hi: 'वाटरप्रूफिंग की 5 गलतियाँ जो एक साल में सीलन ला देती हैं',
    },
    excerpt: {
      en: 'Focus on sunken bathrooms, parapet joints, and terrace slopes — not just a quick coat of white paint.',
      hi: 'सिर्फ पेंट की परत नहीं, बल्कि बाथरूम संकन स्लैब, पैरापेट जोड़ और छत के ढलान पर ध्यान दें।',
    },
    author: 'Vikramaditya Rao',
    authorRole: { en: 'Finishing Specialist', hi: 'फिनिशिंग विशेषज्ञ' },
    readTimeMinutes: 4,
    publishedAt: '2026-10-05',
    accentTheme: 'sage',
    sections: {
      en: [
        {
          heading: 'Where seepage really starts',
          paragraphs: [
            'Ninety percent of dampness complaints trace back to poorly sealed pipe sleeves, flat bathroom corners, and un-grouted terrace expansion joints.',
          ],
          bullets: [
            'Always run a 48-hour ponding test inside sunken bathrooms before laying tiles.',
            'Tool a curved mortar fillet (gola) at the joint between terrace floor and parapet wall.',
            'Slope balconies and terraces at a minimum 1:100 gradient toward rainwater outlets.',
            'Seal UPVC window perimeters with weather-grade silicone, never plain wall putty.',
          ],
          callout: 'Insist on written photographic proof of the 48-hour ponding test inside your milestone handover folder.',
        },
      ],
      hi: [
        {
          heading: 'सीलन असल में कहाँ से शुरू होती है?',
          paragraphs: [
            'नब्बे प्रतिशत सीलन की शिकायतें पाइप के अधूरे जोड़ों, बाथरूम के समतल कोनों और छत के एक्सपैंशन जॉइंट में सही ग्राउटिंग न होने के कारण होती हैं।',
          ],
          bullets: [
            'टाइल लगाने से पहले संकन बाथरूम में हमेशा 48 घंटे का वाटर पॉन्डिंग टेस्ट करें।',
            'छत और पैरापेट दीवार के जोड़ पर गोला (fillet) ज़रूर बनवाएँ।',
            'बालकनी और छत का ढलान पानी की नाली की तरफ कम से कम 1:100 रखें।',
            'UPVC खिड़कियों के किनारों को पुट्टी की जगह वेदर-ग्रेड सिलिकॉन से सील करें।',
          ],
          callout: 'अपने माइलस्टोन हैंडओवर फोल्डर में 48 घंटे के पॉन्डिंग टेस्ट की तारीख़ सहित फोटो जरूर रखें।',
        },
      ],
    },
  },
  {
    slug: 'comparing-contractor-agreements-bilingual-checklist',
    category: 'Planning',
    categoryLabel: { en: 'Planning', hi: 'प्लानिंग' },
    title: {
      en: 'How to Compare Turnkey vs Labour-Rate Contracts Without Surprises',
      hi: 'टर्नकी बनाम लेबर-रेट कॉन्ट्रैक्ट की सही तुलना कैसे करें',
    },
    excerpt: {
      en: 'Choose the right contract model for your free time, material control needs, and risk tolerance.',
      hi: 'अपने समय, मटेरियल कंट्रोल और बजट के अनुसार सही कॉन्ट्रैक्ट मॉडल चुनें।',
    },
    author: 'Priya Nair',
    authorRole: { en: 'Project Delivery Lead', hi: 'प्रोजेक्ट डिलीवरी लीड' },
    readTimeMinutes: 5,
    publishedAt: '2026-09-14',
    accentTheme: 'amber',
    sections: {
      en: [
        {
          heading: 'Two common models, very different workloads',
          paragraphs: [
            'In a labour-rate contract, you buy every bag of cement, steel bundle, and truck of sand yourself. It can save margin if you have daily site time and wholesale contacts.',
            'In a turnkey (material + labour) contract, one accountable team manages procurement, quality, and delivery under a fixed BOQ specification.',
          ],
          bullets: [
            'Pick Labour-Rate only if you can visit the site daily and track wastage receipts.',
            'Pick Turnkey with Brand Specs if you want predictable pricing and written defect liability.',
            'Whichever you choose, include explicit delay clauses, safety norms, and variation approvals.',
          ],
        },
      ],
      hi: [
        {
          heading: 'दो सामान्य मॉडल और उनकी जिम्मेदारियाँ',
          paragraphs: [
            'लेबर-रेट कॉन्ट्रैक्ट में सीमेंट, सरिया और रेत जैसी हर चीज़ आप खुद खरीदते हैं। यदि आपके पास रोज़ साइट पर जाने का समय और अच्छे सप्लायर हैं, तो यह किफायती हो सकता है।',
            'टर्नकी (मटेरियल + लेबर) कॉन्ट्रैक्ट में एक ही ज़िम्मेदार टीम लॉक्ड BOQ के तहत खरीद, क्वालिटी और हैंडओवर संभालती है।',
          ],
          bullets: [
            'लेबर-रेट तभी चुनें जब आप रोज़ाना साइट और बिल चेक कर सकें।',
            'निश्चित बजट और वारंटी चाहिए तो ब्रांडेड स्पेक्स वाला टर्नकी मॉडल चुनें।',
            'दोनों मामलों में देरी के नियम, सुरक्षा मानक और एक्स्ट्रा काम की लिखित मंजूरी ज़रूर रखें।',
          ],
        },
      ],
    },
  },
];
