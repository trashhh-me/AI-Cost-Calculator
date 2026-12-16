/*
 * AI Cost Calculator: explainer text, research figures and references
 * ------------------------------------------------------------------
 * Edit words and figures here without touching the layout code.
 *
 * Citations: write {{ref:some-id}} inside any text. It becomes a small
 * numbered link to that entry in the "References" section. Numbers follow
 * the order of REFERENCES below.
 *
 * Languages: text the visitor reads is written { en, ne }. Reference
 * titles, authors and links stay as published.
 *
 * Verification note for the curator: each figure was checked against
 * published reporting that quotes the primary document. The primary PDFs
 * themselves could not be opened from the build machine. Please spot-check
 * the starred (*) figures in README.md before opening.
 */

/* ---------------- References (shown in the References section) ---------------- */

export const REFERENCE_GROUPS = [
  { key: 'electricity', label: { en: 'Electricity', ne: 'बिजुली' } },
  { key: 'water', label: { en: 'Water', ne: 'पानी' } },
  { key: 'carbon', label: { en: 'Carbon', ne: 'कार्बन' } },
  { key: 'ai', label: { en: 'The AI on this computer', ne: 'यो कम्प्युटरको एआई' } },
  { key: 'scale', label: { en: 'The bigger picture', ne: 'ठूलो तस्बिर' } },
  { key: 'comparisons', label: { en: 'Everyday comparisons', ne: 'दैनिक जीवनसँग तुलना' } },
];

export const REFERENCES = [
  {
    id: 'epoch-2025',
    group: 'electricity',
    short: 'Epoch AI, 2025',
    authors: 'You, J. (Epoch AI)',
    date: 'February 2025',
    title: 'How much energy does ChatGPT use?',
    publisher: 'Epoch AI, Gradient Updates',
    url: 'https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use',
    kind: 'Independent research estimate',
    usedFor: {
      en: 'Central energy estimate and the input/output weighting: about 0.3 Wh for a typical GPT-4o query with ~500 output tokens; about 2.5 Wh with a ~10,000-token input; about 40 Wh at 100,000 input tokens.',
      ne: 'केन्द्रीय ऊर्जा अनुमान र इनपुट/आउटपुट भार: करिब ५०० आउटपुट टोकन भएको GPT-4o को सामान्य प्रश्नमा करिब ०.३ Wh; करिब १०,००० टोकनको इनपुटमा करिब २.५ Wh; १,००,००० इनपुट टोकनमा करिब ४० Wh।',
    },
  },
  {
    id: 'google-2025',
    group: 'electricity',
    short: 'Google, 2025',
    authors: 'Google',
    date: 'August 2025',
    title: 'Measuring the environmental impact of delivering AI at Google Scale',
    publisher: 'Google technical paper (arXiv:2508.15734)',
    url: 'https://services.google.com/fh/files/misc/measuring_the_environmental_impact_of_delivering_ai_at_google_scale.pdf',
    kind: 'Company disclosure, measured in production',
    usedFor: {
      en: 'Median Gemini Apps text prompt: 0.24 Wh (0.10 Wh counting AI chips only), 0.26 mL of water (on-site cooling, 1.15 L/kWh), 0.03 g CO₂e (market-based). Fleet PUE 1.09. Energy per prompt fell 33 times and carbon 44 times between May 2024 and May 2025.',
      ne: 'Gemini Apps को मध्यक पाठ प्रश्न: ०.२४ Wh (एआई चिप मात्र गन्दा ०.१० Wh), ०.२६ mL पानी (डेटा सेन्टरभित्र चिसो पार्न, १.१५ L/kWh), ०.०३ g CO₂e (बजारमा आधारित)। समग्र PUE १.०९। मे २०२४ देखि मे २०२५ बीच प्रति प्रश्न ऊर्जा ३३ गुणा र कार्बन ४४ गुणाले घट्यो।',
    },
  },
  {
    id: 'altman-2025',
    group: 'electricity',
    short: 'OpenAI (Altman), 2025',
    authors: 'Altman, S. (OpenAI)',
    date: 'June 2025',
    title: 'The Gentle Singularity',
    publisher: 'Personal blog of OpenAI’s CEO',
    url: 'https://blog.samaltman.com/the-gentle-singularity',
    kind: 'Company statement, method not published',
    usedFor: {
      en: 'Average ChatGPT query: about 0.34 Wh and 0.000085 US gallons (about 0.32 mL) of water.',
      ne: 'ChatGPT को औसत प्रश्न: करिब ०.३४ Wh र ०.००००८५ अमेरिकी ग्यालन (करिब ०.३२ mL) पानी।',
    },
  },
  {
    id: 'jegham-2025',
    group: 'electricity',
    short: 'Jegham et al., 2025',
    authors: 'Jegham, N., et al.',
    date: 'May 2025, revised November 2025',
    title: 'How Hungry is AI? Benchmarking Energy, Water, and Carbon Footprint of LLM Inference',
    publisher: 'arXiv:2505.09598 (preprint, not yet peer-reviewed)',
    url: 'https://arxiv.org/abs/2505.09598',
    kind: 'Academic preprint',
    usedFor: {
      en: 'High end of the energy range: about 0.42 Wh for a short GPT-4o query. Some reasoning models (o3, DeepSeek-R1) use over 33 Wh for a long prompt.',
      ne: 'ऊर्जा दायराको माथिल्लो छेउ: GPT-4o को छोटो प्रश्नमा करिब ०.४२ Wh। केही तर्क गर्ने मोडेल (o3, DeepSeek-R1) ले लामो प्रश्नमा ३३ Wh भन्दा बढी खपत गर्छन्।',
    },
  },
  {
    id: 'luccioni-2024',
    group: 'electricity',
    short: 'Luccioni et al., 2024',
    authors: 'Luccioni, A. S., Jernite, Y., & Strubell, E.',
    date: 'June 2024',
    title: 'Power Hungry Processing: Watts Driving the Cost of AI Deployment?',
    publisher: 'Proceedings of ACM FAccT 2024, pp. 85–99 (arXiv:2311.16863)',
    url: 'https://arxiv.org/abs/2311.16863',
    kind: 'Peer-reviewed paper',
    usedFor: {
      en: 'Energy differs hugely by task: on average 0.047 kWh per 1,000 text generations versus 2.907 kWh per 1,000 image generations, on the models tested.',
      ne: 'काम अनुसार ऊर्जा धेरै फरक पर्छ: परीक्षण गरिएका मोडेलमा औसतमा प्रति १,००० पाठ उत्पादन ०.०४७ kWh, प्रति १,००० तस्बिर उत्पादन २.९०७ kWh।',
    },
  },
  {
    id: 'li-2023',
    group: 'water',
    short: 'Li et al., 2023',
    authors: 'Li, P., Yang, J., Islam, M. A., & Ren, S.',
    date: '2023; Communications of the ACM, 2025',
    title: 'Making AI Less “Thirsty”: Uncovering and Addressing the Secret Water Footprint of AI Models',
    publisher: 'arXiv:2304.03271; Communications of the ACM',
    url: 'https://arxiv.org/abs/2304.03271',
    kind: 'Peer-reviewed paper',
    usedFor: {
      en: 'Water used by power plants to make electricity: U.S. average 3.142 L per kWh. GPT-3 consumes a 500 mL bottle for roughly 10–50 medium-length responses, depending on where and when it runs. Training GPT-3: about 700,000 L on-site, 5.4 million L in total.',
      ne: 'बिजुली निकाल्न विद्युत् केन्द्रले खर्चिने पानी: अमेरिकी औसत प्रति kWh ३.१४२ L। कहाँ र कहिले चल्छ भन्ने आधारमा GPT-3 ले करिब १०–५० मध्यम लम्बाइका उत्तरमा ५०० mL को एक बोतल पानी खर्चिन्छ। GPT-3 को तालिम: डेटा सेन्टरभित्र करिब ७,००,००० L, जम्मा ५४ लाख L।',
    },
  },
  {
    id: 'mistral-2025',
    group: 'water',
    short: 'Mistral AI, 2025',
    authors: 'Mistral AI, with Carbone 4 and ADEME',
    date: 'July 2025',
    title: 'Our contribution to a global environmental standard for AI',
    publisher: 'Mistral AI (lifecycle analysis, peer-reviewed by Resilio and Hubblo)',
    url: 'https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai',
    kind: 'Company lifecycle analysis',
    usedFor: {
      en: 'A 400-token reply from Mistral Large 2: 1.14 g CO₂e and 45 mL of water across the whole lifecycle, including hardware. Training and 18 months of use (to January 2025): 20.4 kt CO₂e and 281,000 m³ of water.',
      ne: 'Mistral Large 2 को ४०० टोकनको एउटा उत्तर: हार्डवेयरसहित पूरै जीवनचक्रमा १.१४ g CO₂e र ४५ mL पानी। तालिम र १८ महिनाको प्रयोग (जनवरी २०२५ सम्म): २०.४ kt CO₂e र २,८१,००० m³ पानी।',
    },
  },
  {
    id: 'macknick-2012',
    group: 'water',
    short: 'Macknick et al., 2012',
    authors: 'Macknick, J., Newmark, R., Heath, G., & Hallett, K. C. (NREL)',
    date: '2012',
    title: 'Operational water consumption and withdrawal factors for electricity generating technologies: a review of existing literature',
    publisher: 'Environmental Research Letters 7, 045802',
    url: 'https://doi.org/10.1088/1748-9326/7/4/045802',
    kind: 'Peer-reviewed review',
    usedFor: {
      en: 'Water consumed by hydropower, mostly evaporation from reservoirs: median 4,491 gallons per MWh (about 17 L per kWh). Run-of-river plants, without a large reservoir, lose far less.',
      ne: 'जलविद्युत्ले खपत गर्ने पानी, प्रायः जलाशयबाट हुने वाष्पीकरण: मध्यक प्रति MWh ४,४९१ ग्यालन (प्रति kWh करिब १७ L)। ठूलो जलाशय नभएका नदी-प्रवाही आयोजनामा यो धेरै कम हुन्छ।',
    },
  },
  {
    id: 'ipcc-2014',
    group: 'carbon',
    short: 'IPCC, 2014',
    authors: 'Schlömer, S., et al. (IPCC Working Group III)',
    date: '2014',
    title: 'Annex III: Technology-specific cost and performance parameters, in Climate Change 2014: Mitigation of Climate Change (AR5)',
    publisher: 'Cambridge University Press',
    url: 'https://www.ipcc.ch/report/ar5/wg3/',
    kind: 'Intergovernmental assessment',
    usedFor: {
      en: 'Life-cycle emissions of hydropower: median 24 g CO₂e per kWh (building dams, tunnels and lines, and the reservoir). The range is very wide; some tropical reservoirs emit far more.',
      ne: 'जलविद्युत्को जीवनचक्र उत्सर्जन: मध्यक प्रति kWh २४ g CO₂e (बाँध, सुरुङ, लाइन बनाउँदा र जलाशयबाट)। दायरा निकै फराकिलो छ; केही उष्ण जलाशयले धेरै बढी उत्सर्जन गर्छन्।',
    },
  },
  {
    id: 'ember-2026',
    group: 'carbon',
    short: 'Ember, 2026',
    authors: 'Ember',
    date: '2026, data for 2025',
    title: 'Global Electricity Review 2026',
    publisher: 'Ember (energy think tank)',
    url: 'https://ember-energy.org/latest-insights/global-electricity-review-2026/',
    kind: 'Independent energy data',
    usedFor: {
      en: 'Carbon intensity of electricity in 2025: world average 458 g CO₂e per kWh; European Union 210; United States 384; China 525.',
      ne: '२०२५ मा बिजुलीको कार्बन तीव्रता: विश्व औसत प्रति kWh ४५८ g CO₂e; युरोपेली संघ २१०; अमेरिका ३८४; चीन ५२५।',
    },
  },



  {
    id: 'iea-2025',
    group: 'scale',
    short: 'IEA, 2025',
    authors: 'International Energy Agency',
    date: 'April 2025',
    title: 'Energy and AI',
    publisher: 'IEA, Paris',
    url: 'https://www.iea.org/reports/energy-and-ai',
    kind: 'Intergovernmental agency report',
    usedFor: {
      en: 'Data centres used about 415 TWh in 2024, around 1.5% of the world’s electricity; projected to reach about 945 TWh by 2030 and about 1,200 TWh by 2035 (Base Case). AI is the most important driver of the growth.',
      ne: 'डेटा सेन्टरहरूले २०२४ मा करिब ४१५ TWh, अर्थात् विश्वको बिजुलीको करिब १.५%, खपत गरे; २०३० सम्म करिब ९४५ TWh र २०३५ सम्म करिब १,२०० TWh पुग्ने अनुमान (आधार परिदृश्य)। यो वृद्धिको सबैभन्दा ठूलो कारण एआई हो।',
    },
  },
  {
    id: 'lbnl-2024',
    group: 'scale',
    short: 'LBNL, 2024',
    authors: 'Shehabi, A., et al. (Lawrence Berkeley National Laboratory)',
    date: 'December 2024',
    title: '2024 United States Data Center Energy Usage Report',
    publisher: 'Lawrence Berkeley National Laboratory, for the U.S. Department of Energy',
    url: 'https://newscenter.lbl.gov/2025/01/15/berkeley-lab-report-evaluates-increase-in-electricity-demand-from-data-centers/',
    kind: 'National laboratory report',
    usedFor: {
      en: 'U.S. data centres used 176 TWh in 2023 (4.4% of U.S. electricity), projected at 325–580 TWh (6.7–12%) by 2028.',
      ne: 'अमेरिकी डेटा सेन्टरले २०२३ मा १७६ TWh (अमेरिकाको बिजुलीको ४.४%) खपत गरे, जुन २०२८ सम्म ३२५–५८० TWh (६.७–१२%) पुग्ने अनुमान छ।',
    },
  },
  {
    id: 'openai-usage-2025',
    group: 'scale',
    short: 'OpenAI via Axios, 2025',
    authors: 'OpenAI, as reported by Axios and TechCrunch',
    date: 'July 2025',
    title: 'ChatGPT users send 2.5 billion prompts a day',
    publisher: 'TechCrunch, 21 July 2025',
    url: 'https://techcrunch.com/2025/07/21/chatgpt-users-send-2-5-billion-prompts-a-day/',
    kind: 'Company figure, reported by the press',
    usedFor: {
      en: 'ChatGPT receives about 2.5 billion prompts a day, about 330 million of them from the United States.',
      ne: 'ChatGPT ले दिनमा करिब २.५ अर्ब प्रश्न पाउँछ, तीमध्ये करिब ३३ करोड अमेरिकाबाट।',
    },
  },
  {
    id: 'qwen-2024',
    group: 'ai',
    short: 'Qwen Team, 2024',
    authors: 'Qwen Team (Alibaba)',
    date: 'December 2024',
    title: 'Qwen2.5 Technical Report',
    publisher: 'arXiv:2412.15115; models released under the Apache 2.0 licence',
    url: 'https://arxiv.org/abs/2412.15115',
    kind: 'Open-weight model',
    usedFor: {
      en: 'The AI answering here: Qwen 2.5 Instruct, 1.5 billion parameters (or 0.5 billion on computers without WebGPU). It runs inside the browser, on this computer.',
      ne: 'यहाँ उत्तर दिने एआई: Qwen 2.5 Instruct, १.५ अर्ब प्यारामिटर (WebGPU नभएका कम्प्युटरमा ०.५ अर्ब)। यो ब्राउजरभित्र, यही कम्प्युटरमा चल्छ।',
    },
  },
  {
    id: 'transformers-js',
    group: 'ai',
    short: 'Hugging Face, transformers.js',
    authors: 'Hugging Face',
    date: '2025 (version 3)',
    title: 'Transformers.js: state-of-the-art machine learning for the web',
    publisher: 'Hugging Face (Apache 2.0 licence)',
    url: 'https://huggingface.co/docs/transformers.js',
    kind: 'Open-source software',
    usedFor: {
      en: 'Runs the model in the browser and counts its tokens exactly, with its own tokenizer.',
      ne: 'मोडेललाई ब्राउजरमा चलाउँछ, र यसकै टोकनाइजरले टोकन ठ्याक्कै गन्छ।',
    },
  },
  {
    id: 'eea-tree',
    group: 'comparisons',
    short: 'European Environment Agency',
    authors: 'European Environment Agency',
    date: '2012',
    title: 'Trees help tackle climate change',
    publisher: 'EEA',
    url: 'https://www.eea.europa.eu/articles/forests-health-and-climate-change/key-facts/trees-help-tackle-climate-change',
    kind: 'Government agency',
    usedFor: {
      en: 'A mature tree absorbs about 22 kg of CO₂ a year: used to turn carbon into “a tree’s work”.',
      ne: 'एउटा परिपक्व रूखले वर्षमा करिब २२ kg CO₂ सोस्छ: कार्बनलाई “रूखको काम” मा बदल्न प्रयोग गरिएको।',
    },
  },
  {
    id: 'epa-vehicle',
    group: 'comparisons',
    short: 'US EPA',
    authors: 'U.S. Environmental Protection Agency',
    date: 'Accessed 2026',
    title: 'Greenhouse Gas Emissions from a Typical Passenger Vehicle',
    publisher: 'US EPA',
    url: 'https://www.epa.gov/greenvehicles/greenhouse-gas-emissions-typical-passenger-vehicle',
    kind: 'Government agency',
    usedFor: {
      en: 'A typical passenger vehicle emits about 400 g of CO₂ per mile (about 249 g per km).',
      ne: 'सामान्य यात्रु गाडीले प्रति माइल करिब ४०० g CO₂ (प्रति किमी करिब २४९ g) उत्सर्जन गर्छ।',
    },
  },
];

/* ---------------- How we estimate: one section per reading ----------------
 * Each section explains in plain words how the number is worked out; the
 * worked calculation with the visitor's own tokens is added by explainer.js
 * from the coefficients in config.js. The research sits behind
 * "What research says".
 */

export const STEPS = [
  {
    key: 'electricity',
    name: { en: 'Electricity', ne: 'बिजुली' },
    headline: { en: 'Bijuli: where the electricity comes from', ne: 'बिजुली: कहाँबाट आउँछ' },
    body: {
      en: 'Your answer was worked out right here, on this laptop’s chips. The AI timed how long it worked, and we multiply that by the power a laptop draws while working hard. In Nepal almost all electricity is hydropower: rivers turned into dams, tunnels and power lines, built on someone’s land.',
      ne: 'तपाईंको उत्तर यहीँ, यो ल्यापटपका चिपमा तयार भयो। एआईले आफूले काम गरेको समय नाप्यो, र हामी त्यसलाई मिहिनेत गर्दा ल्यापटपले खाने बिजुलीले गुणा गर्छौं। नेपालमा लगभग सबै बिजुली जलविद्युत् हो: नदीलाई बाँध, सुरुङ र बिजुलीका लाइनमा बदलिन्छ, कसै न कसैको जमिनमा।',
    },
    source: {
      en: 'The working time is measured by the AI itself. 30 W is our assumption for a laptop working hard; a light laptop draws about 15 W and a powerful one 60 W, which sets the range. For comparison, a big data-centre AI uses about 0.0006 Wh per token it writes and 0.00022 Wh per token it reads. {{ref:epoch-2025}}',
      ne: 'काम गरेको समय एआई आफैँले नाप्छ। मिहिनेत गरिरहेको ल्यापटपका लागि ३० W हाम्रो अनुमान हो; हलुका ल्यापटपले करिब १५ W र शक्तिशालीले ६० W खान्छ, दायरा यसैबाट हो। तुलनाका लागि, ठूलो डेटा-सेन्टर एआईले लेख्ने प्रति टोकन करिब ०.०००६ Wh र पढ्ने प्रति टोकन ०.०००२२ Wh खर्च गर्छ। {{ref:epoch-2025}}',
    },
    research: {
      en: [
        'A big data-centre AI, typical query: about <b>0.3 Wh</b> (an estimate). {{ref:epoch-2025}}',
        'Median Gemini prompt: <b>0.24 Wh</b>, measured by Google. {{ref:google-2025}}',
        'Data centres used <b>415 TWh</b> in 2024, about 1.5% of the world’s electricity, heading for 945 TWh by 2030. {{ref:iea-2025}}',
      ],
      ne: [
        'ठूलो डेटा-सेन्टर एआईको सामान्य प्रश्न: करिब <b>०.३ Wh</b> (अनुमान)। {{ref:epoch-2025}}',
        'Gemini को मध्यक प्रश्न: <b>०.२४ Wh</b>, Google ले नापेको। {{ref:google-2025}}',
        'डेटा सेन्टरहरूले २०२४ मा <b>४१५ TWh</b>, विश्वको बिजुलीको करिब १.५%, खपत गरे; २०३० सम्म ९४५ TWh पुग्ने अनुमान। {{ref:iea-2025}}',
      ],
    },
    disagree: {
      en: 'Per answer, a big data centre can be as efficient as a laptop, or more. The difference is scale: billions of questions a day, and where the rivers, land and power lines come from.',
      ne: 'एउटा उत्तरमा ठूलो डेटा सेन्टर ल्यापटपजत्तिकै, वा त्योभन्दा बढी, कुशल हुन सक्छ। फरक मात्रामा छ: दिनमा अर्बौँ प्रश्न, र नदी, जमिन र बिजुलीका लाइन कहाँबाट आउँछन् भन्नेमा।',
    },
  },
  {
    key: 'heat',
    name: { en: 'Heat', ne: 'ताप' },
    headline: { en: 'Every watt ends up as heat', ne: 'सबै बिजुली अन्ततः ताप बन्छ' },
    body: {
      en: 'Almost all the electricity a chip uses ends up as heat, which the building then has to cool away.',
      ne: 'चिपले खपत गर्ने लगभग सबै बिजुली अन्ततः तापमा बदलिन्छ, र भवनले त्यो ताप चिसो पारेर हटाउनुपर्छ।',
    },
    source: {
      en: 'Physics, not an estimate: 1 watt-hour is 3,600 joules, and the chips turn almost all the electricity they use into heat.',
      ne: 'यो अनुमान होइन, भौतिकी हो: १ वाट-घण्टा बराबर ३,६०० जुल, र चिपले खपत गर्ने लगभग सबै बिजुली ताप बन्छ।',
    },
    research: {
      en: [
        'Electricity used by chips ends up as heat: basic physics (conservation of energy).',
        'Cooling and other overhead add about <b>9%</b> at Google’s data centers (PUE 1.09). {{ref:google-2025}}',
      ],
      ne: [
        'चिपले खपत गरेको बिजुली अन्ततः ताप बन्छ: ऊर्जा संरक्षणको आधारभूत भौतिकी।',
        'Google का डेटा सेन्टरमा चिसो पार्ने र अन्य अतिरिक्त खपतले करिब <b>९%</b> थप्छ (PUE १.०९)। {{ref:google-2025}}',
      ],
    },
    disagree: { en: '', ne: '' },
  },
  {
    key: 'water',
    name: { en: 'Water', ne: 'पानी' },
    headline: { en: 'Jal: water at the river', ne: 'जल: नदीको पानी' },
    body: {
      en: 'This laptop needs no cooling water; the water is at the power plant. Most of Nepal’s hydropower is run-of-river: the river passes through the turbines and flows on. Reservoirs lose some to the sky as evaporation. So we show a range, from nothing up to a reservoir’s share. Big data centres also drink water to cool their chips.',
      ne: 'यो ल्यापटपलाई चिसो पार्न पानी चाहिँदैन; पानी विद्युत् केन्द्रमा हुन्छ। नेपालका धेरैजसो जलविद्युत् नदी-प्रवाही हुन्: नदी टर्बाइन भएर बगेर अघि जान्छ। जलाशयबाट भने केही पानी वाष्प भएर उड्छ। त्यसैले हामी शून्यदेखि जलाशयको हिस्सासम्मको दायरा देखाउँछौं। ठूला डेटा सेन्टरले चिप चिसो पार्न पनि पानी पिउँछन्।',
    },
    source: {
      en: '0 mL per Wh for run-of-river plants; up to 17 mL per Wh, the median for hydropower worldwide, mostly evaporation from reservoirs. {{ref:macknick-2012}} For the data centre: 1.15 mL per Wh for cooling {{ref:google-2025}} plus 3.142 mL per Wh at US power plants. {{ref:li-2023}}',
      ne: 'नदी-प्रवाही आयोजनामा प्रति Wh ० mL; बढीमा प्रति Wh १७ mL, विश्वभरका जलविद्युत्को मध्यक, प्रायः जलाशयको वाष्पीकरण। {{ref:macknick-2012}} डेटा सेन्टरका लागि: चिसो पार्न प्रति Wh १.१५ mL {{ref:google-2025}} र अमेरिकी विद्युत् केन्द्रमा प्रति Wh ३.१४२ mL। {{ref:li-2023}}',
    },
    research: {
      en: [
        'Median Gemini prompt: <b>0.26 mL</b>, on-site cooling only. {{ref:google-2025}}',
        'Power plants add <b>3.1 L per kWh</b> on the U.S. grid. On that basis GPT-3 used a 500 mL bottle per 10–50 answers. {{ref:li-2023}}',
        'Including making the hardware: <b>45 mL</b> per 400-token reply (Mistral Large 2). {{ref:mistral-2025}}',
      ],
      ne: [
        'Gemini को मध्यक प्रश्न: <b>०.२६ mL</b>, डेटा सेन्टरभित्र चिसो पार्ने पानी मात्र। {{ref:google-2025}}',
        'अमेरिकी ग्रिडमा विद्युत् केन्द्रहरूले प्रति kWh <b>३.१ L</b> थप्छन्। यही आधारमा GPT-3 ले हरेक १०–५० उत्तरमा ५०० mL को एक बोतल पानी खर्च गर्‍यो। {{ref:li-2023}}',
        'हार्डवेयर बनाउँदाको खपत समेत: ४०० टोकनको एउटा उत्तरमा <b>४५ mL</b> (Mistral Large 2)। {{ref:mistral-2025}}',
      ],
    },
    disagree: {
      en: 'A litre is not a river. These numbers cannot show a river that no longer reaches its village.',
      ne: 'एक लिटर भनेको नदी होइन। गाउँसम्म नपुग्ने भएको नदी यी अङ्कले देखाउन सक्दैनन्।',
    },
  },
  {
    key: 'carbon',
    name: { en: 'Carbon', ne: 'कार्बन' },
    headline: { en: 'Jungle: carbon, in a tree’s time', ne: 'जङ्गल: कार्बन, रूखको समयमा' },
    body: {
      en: 'Hydropower burns no fuel, but building dams, tunnels and power lines takes cement and steel, and clears forest. Spread over a plant’s life, that is about 24 g of CO₂ for every kWh. We turn your carbon into time: how long one tree would take to absorb it again.',
      ne: 'जलविद्युत्ले इन्धन बाल्दैन, तर बाँध, सुरुङ र बिजुलीका लाइन बनाउन सिमेन्ट र फलाम लाग्छ, र जङ्गल फँडानी हुन्छ। आयोजनाको पूरै आयुमा बाँड्दा प्रति kWh करिब २४ g CO₂ हुन्छ। हामी तपाईंको कार्बनलाई समयमा बदल्छौं: एउटा रूखले त्यसलाई फेरि सोस्न कति समय लगाउँछ।',
    },
    source: {
      en: '24 g CO₂e per kWh is the median life-cycle figure for hydropower. {{ref:ipcc-2014}} A mature tree absorbs about 22 kg of CO₂ a year. {{ref:eea-tree}} For the data centre: the world-average grid, 458 g per kWh. {{ref:ember-2026}}',
      ne: 'प्रति kWh २४ g CO₂e जलविद्युत्को जीवनचक्र मध्यक हो। {{ref:ipcc-2014}} एउटा परिपक्व रूखले वर्षमा करिब २२ kg CO₂ सोस्छ। {{ref:eea-tree}} डेटा सेन्टरका लागि: विश्वको औसत ग्रिड, प्रति kWh ४५८ g। {{ref:ember-2026}}',
    },
    research: {
      en: [
        'Grid average in 2025: world <b>458 g</b> CO₂e per kWh; EU 210; U.S. 384; China 525. {{ref:ember-2026}}',
        'Hydropower’s life cycle: median <b>24 g</b> per kWh, but some reservoirs emit far more. {{ref:ipcc-2014}}',
        'Including making the hardware: <b>1.14 g</b> per 400-token reply (Mistral Large 2). {{ref:mistral-2025}}',
      ],
      ne: [
        '२०२५ को ग्रिड औसत: विश्व प्रति kWh <b>४५८ g</b> CO₂e; युरोपेली संघ २१०; अमेरिका ३८४; चीन ५२५। {{ref:ember-2026}}',
        'जलविद्युत्को जीवनचक्र: मध्यक प्रति kWh <b>२४ g</b>, तर केही जलाशयले धेरै बढी उत्सर्जन गर्छन्। {{ref:ipcc-2014}}',
        'हार्डवेयर बनाउँदाको उत्सर्जन समेत: ४०० टोकनको एउटा उत्तरमा <b>१.१४ g</b> (Mistral Large 2)। {{ref:mistral-2025}}',
      ],
    },
    disagree: {
      en: 'A tree’s time is not a forest. The number cannot hold the plants, animals and people who lived in it.',
      ne: 'रूखको समय भनेको जङ्गल होइन। त्यहाँ बस्ने बोटबिरुवा, जनावर र मानिस यो अङ्कमा अटाउँदैनन्।',
    },
  },
  {
    key: 'money',
    name: { en: 'Money', ne: 'पैसा' },
    headline: { en: 'The one exact number', ne: 'ठ्याक्कै हुने एउटै अङ्क' },
    body: {
      en: 'This one is not an estimate. The provider bills every token, and writing costs more than reading. Each follow-up re-sends the whole conversation.',
      ne: 'यो अनुमान होइन। कम्पनीले हरेक टोकनको पैसा लिन्छ, र लेख्नु पढ्नुभन्दा महँगो छ। हरेक थप प्रश्नसँग पूरै कुराकानी फेरि पठाइन्छ।',
    },
    source: {
      en: '',
      ne: '',
    }, // filled in from the configured model's price list (explainer.js)
    research: { en: [], ne: [] }, // filled in from the configured model's prices (see explainer.js)
    disagree: { en: '', ne: '' },
  },
  {
    key: 'scale',
    name: { en: 'At scale', ne: 'ठूलो मात्रामा' },
    headline: { en: 'What if everyone asked?', ne: 'सबैले सोधे के हुन्छ?' },
    body: {
      en: 'One prompt is tiny. ChatGPT alone gets about 2.5 billion a day.',
      ne: 'एउटा प्रश्न सानो हो। तर ChatGPT ले मात्र दिनमा करिब २.५ अर्ब प्रश्न पाउँछ।',
    },
    source: {
      en: '2.5 billion prompts a day is the figure OpenAI gave for ChatGPT in July 2025. Other AI services come on top of that. {{ref:openai-usage-2025}}',
      ne: 'दिनमा २.५ अर्ब प्रश्न भन्ने अङ्क OpenAI ले जुलाई २०२५ मा ChatGPT का लागि दिएको हो। अरू एआई सेवाहरू यसमा थपिन्छन्। {{ref:openai-usage-2025}}',
    },
    research: {
      en: [
        'ChatGPT: about <b>2.5 billion</b> prompts a day. {{ref:openai-usage-2025}}',
        'Data centers used <b>415 TWh</b> in 2024 (1.5% of world electricity), heading for 945 TWh by 2030. {{ref:iea-2025}}',
        'U.S. data centers: <b>4.4%</b> of U.S. electricity in 2023, up to 12% by 2028. {{ref:lbnl-2024}}',
        'Not counted per prompt: training. Mistral Large 2, trained and used for 18 months: <b>20.4 kt</b> CO₂e. {{ref:mistral-2025}}',
        'An image uses about <b>60×</b> the energy of text (2.907 vs 0.047 kWh per 1,000). {{ref:luccioni-2024}}',
      ],
      ne: [
        'ChatGPT: दिनमा करिब <b>२.५ अर्ब</b> प्रश्न। {{ref:openai-usage-2025}}',
        'डेटा सेन्टरहरूले २०२४ मा <b>४१५ TWh</b> खपत गरे (विश्वको बिजुलीको १.५%), २०३० सम्म ९४५ TWh पुग्ने अनुमान। {{ref:iea-2025}}',
        'अमेरिकी डेटा सेन्टर: २०२३ मा अमेरिकाको बिजुलीको <b>४.४%</b>, २०२८ सम्म १२% सम्म। {{ref:lbnl-2024}}',
        'प्रति प्रश्नमा नगनिएको: मोडेलको तालिम। Mistral Large 2 को तालिम र १८ महिनाको प्रयोग: <b>२०.४ kt</b> CO₂e। {{ref:mistral-2025}}',
        'एउटा तस्बिर बनाउन पाठभन्दा करिब <b>६० गुणा</b> ऊर्जा लाग्छ (प्रति १,००० मा २.९०७ र ०.०४७ kWh)। {{ref:luccioni-2024}}',
      ],
    },
    disagree: { en: '', ne: '' },
  },
];

/* From one prompt to a data centre: after the readings. Figures from
 * different studies, shown as rough sizes. */
export const SCALE = {
  intro: {
    en: 'One prompt is tiny. But AI runs in data centres that answer billions of prompts, day and night. Here is your prompt scaled up, then what different studies have measured.',
    ne: 'एउटा प्रश्न सानो हो। तर एआई दिनरात अर्बौँ प्रश्नको उत्तर दिने डेटा सेन्टरमा चल्छ। यहाँ तपाईंको प्रश्नलाई ठूलो मात्रामा हेरिएको छ, त्यसपछि विभिन्न अध्ययनले नापेका कुरा।',
  },
  studies: [
    {
      figure: { en: '415 TWh', ne: '४१५ TWh' },
      text: {
        en: 'used by the world’s data centres in 2024, about 1.5% of all electricity. Expected to reach about 945 TWh by 2030, with AI the main driver. {{ref:iea-2025}}',
        ne: 'विश्वका डेटा सेन्टरले २०२४ मा खपत गरेको, सबै बिजुलीको करिब १.५%। २०३० सम्म करिब ९४५ TWh पुग्ने अनुमान, जसको मुख्य कारण एआई हो। {{ref:iea-2025}}',
      },
    },
    {
      figure: { en: '4.4%', ne: '४.४%' },
      text: {
        en: 'of all US electricity went to data centres in 2023 (176 TWh). Between 6.7% and 12% is expected by 2028. {{ref:lbnl-2024}}',
        ne: 'अमेरिकाको सबै बिजुलीको यति भाग २०२३ मा डेटा सेन्टरमा गयो (१७६ TWh)। २०२८ सम्म ६.७% देखि १२% सम्म पुग्ने अनुमान छ। {{ref:lbnl-2024}}',
      },
    },
    {
      figure: { en: '281,000 m³', ne: '२,८१,००० m³' },
      text: {
        en: 'of water, and 20,400 tonnes of CO₂e: training one large model (Mistral Large 2) and 18 months of use, including the hardware. {{ref:mistral-2025}}',
        ne: 'पानी, र २०,४०० टन CO₂e: एउटा ठूलो मोडेल (Mistral Large 2) लाई तालिम दिन र १८ महिना प्रयोग गर्न, हार्डवेयर समेत। {{ref:mistral-2025}}',
      },
    },
    {
      figure: { en: '5.4 million L', ne: '५४ लाख L' },
      text: {
        en: 'of water to train GPT-3, counting the power plants; about 700,000 L in the data centre itself. {{ref:li-2023}}',
        ne: 'पानी GPT-3 को तालिममा, विद्युत् केन्द्र समेत गनेर; डेटा सेन्टरभित्र मात्र करिब ७,००,००० L। {{ref:li-2023}}',
      },
    },
    {
      figure: { en: '33×', ne: '३३ गुणा' },
      text: {
        en: 'less energy per prompt at Google within one year (May 2024 to May 2025). Each prompt gets cheaper, but the number of prompts keeps growing. {{ref:google-2025}}',
        ne: 'कम ऊर्जा प्रति प्रश्न Google मा एक वर्षभित्र (मे २०२४ देखि मे २०२५)। हरेक प्रश्न सस्तो हुँदैछ, तर प्रश्नको सङ्ख्या बढ्दै छ। {{ref:google-2025}}',
      },
    },
  ],
  note: {
    en: 'Tentative: these studies use different methods, years and boundaries, so read them as rough sizes. Training a model and making its chips are not in your per-prompt numbers above.',
    ne: 'अनुमानित: यी अध्ययनका विधि, वर्ष र सीमा फरक छन्, त्यसैले यिनलाई मोटामोटी आकार मात्र ठान्नुहोस्। माथिका तपाईंका प्रति-प्रश्न अङ्कमा मोडेलको तालिम र चिप बनाउने काम समावेश छैन।',
  },
};

/* The closing thought, after the last reading. */
export const CLOSING = {
  en: 'Use it on purpose: ask for what you need, and pick a smaller model when it will do.',
  ne: 'सोचेर प्रयोग गर्नुहोस्: चाहिएको मात्र सोध्नुहोस्, र सानो मोडेलले पुग्छ भने त्यही रोज्नुहोस्।',
};

/* ---------------- Token texts ---------------- */

export const TOKEN_EXAMPLES = { en: 'Water, forest and land.', ne: 'जल, जङ्गल र जमिन।' };

export const TEXT = {
  splitExact: {
    en: 'Cut by this AI’s own tokenizer (Qwen 2.5). Counts are exact.',
    ne: 'यही एआईको आफ्नै टोकनाइजर (Qwen 2.5) ले टुक्र्याएको। सङ्ख्या ठ्याक्कै हो।',
  },
  splitApprox: {
    en: 'Approximate split (OpenAI’s tokenizer, because this AI’s own could not load).',
    ne: 'अनुमानित टुक्रा (यो एआईको आफ्नै टोकनाइजर लोड नभएकाले OpenAI को टोकनाइजर)।',
  },
  splitSample: { en: 'Sample answer: counted on this computer.', ne: 'नमुना उत्तर: यही कम्प्युटरमा गनिएको।' },
};
