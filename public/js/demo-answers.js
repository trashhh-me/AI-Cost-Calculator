/*
 * AI Cost Calculator: suggestion buttons and pre-written sample answers
 * ------------------------------------------------------------------
 * The suggestions follow the themes of Jal, Jungle, Jameen: Common Futures
 * Forum 2026. Sample answers are shown only when the AI cannot run in this
 * browser (no internet for the first download, or an old browser). They are
 * different lengths so visitors can still compare how cost grows with the
 * length of the answer. Token counts for samples are labelled as such.
 */

// Template prompts, one set per language. A Nepali prompt gets a Nepali
// sample answer.
export const PRESETS = [
  {
    kind: { en: 'Short answer', ne: 'छोटो उत्तर' },
    prompt: {
      en: 'What is a run-of-river hydropower plant?',
      ne: 'नदी-प्रवाही जलविद्युत् आयोजना भनेको के हो?',
    },
  },
  {
    kind: { en: 'Explain', ne: 'बुझाऊ' },
    prompt: {
      en: 'What is food sovereignty? Give three examples from Nepal.',
      ne: 'खाद्य सम्प्रभुता भनेको के हो? नेपालका तीन उदाहरण देऊ।',
    },
  },
  {
    kind: { en: 'Short poem', ne: 'छोटो कविता' },
    prompt: { en: 'Write a short poem about a river in Nepal.', ne: 'नेपालको एउटा नदीबारे छोटो कविता लेख।' },
  },
  {
    kind: { en: 'Long answer', ne: 'लामो उत्तर' },
    prompt: {
      en: 'Why do data centres need so much electricity and water? Explain in detail.',
      ne: 'डेटा सेन्टरलाई किन यति धेरै बिजुली र पानी चाहिन्छ? विस्तारमा बुझाऊ।',
    },
  },
];

const RIVER = `A **run-of-river** plant takes part of a river's flow through a pipe or tunnel, spins turbines with it, and returns the water to the river further down. It has little or no reservoir, so it makes more power in the monsoon and less in the dry season.

Most of Nepal's hydropower plants work this way. They flood less land than big storage dams, but they can still leave a stretch of river nearly dry.`;

const FOOD = `**Food sovereignty** means that people, not markets or distant companies, decide how their food is grown, shared and eaten, and keep control of their seeds, land and water.

Three examples from Nepal:

1. **Seed keeping:** farmers saving and swapping local seeds of rice, millet and beans instead of buying new seed each year.
2. **Community seed banks:** villages keeping local varieties together, so they are not lost after a bad harvest.
3. **Local grains:** bringing back millet, buckwheat and barley, which grow well in the hills and need fewer bought inputs.

Nepal's constitution names the right to food sovereignty as a fundamental right.`;

const POEM = `**Kali Gandaki**

Snow lets go of the mountain,
and the river learns to run,
cutting the deepest gorge on earth
between two giants and the sun.

It carries salt, it carries stories,
fossils curled like sleeping stone,
and asks of every wall we build:
whose river is it, to own?`;

const DATA = `## Why data centres are hungry and thirsty

A **data centre** is a large building full of computers, called servers, that run websites, apps and AI. They work day and night.

### Electricity

Every calculation a chip makes uses electricity. AI chips are especially hungry: answering one question means billions of small calculations, and big AI services answer billions of questions a day. On top of the chips, the building needs power for cooling, lighting and backup systems.

### Heat

Almost all of that electricity becomes heat. Packed together in racks, the chips would overheat in minutes without cooling.

### Water

Many data centres cool their chips with water. Some let water evaporate in cooling towers, which is cheap in electricity but uses a lot of water. Others use closed loops or air, which use less water but more electricity. Water is also used at the power plants that make the electricity.

### Why it matters

As AI grows, so do data centres. They need land, a strong grid and lots of water, often in places where people and farms need the same water. Where a data centre is built, and who agrees to it, is a choice about land, rivers and power.`;

const GENERIC = `The AI could not load on this computer, so this is a **sample answer**.

Try one of the suggestions to see how the cost grows with the length of the answer.`;

const RIVER_NE = `**नदी-प्रवाही** आयोजनाले नदीको बहावको एक भाग पाइप वा सुरुङबाट लगेर टर्बाइन घुमाउँछ, र पानीलाई तल फेरि नदीमै फर्काउँछ। यसमा जलाशय हुँदैन वा धेरै सानो हुन्छ, त्यसैले बर्खामा धेरै र सुक्खा याममा कम बिजुली निकाल्छ।

नेपालका धेरैजसो जलविद्युत् आयोजना यस्तै हुन्। ठूला जलाशय बाँधभन्दा यिनले कम जमिन डुबाउँछन्, तर नदीको केही भाग लगभग सुक्खा पार्न सक्छन्।`;

const FOOD_NE = `**खाद्य सम्प्रभुता** भनेको खाना कसरी उब्जाउने, बाँड्ने र खाने भन्ने निर्णय बजार वा टाढाका कम्पनीले होइन, मानिस आफैँले गर्नु, र आफ्नो बीउ, जमिन र पानीमाथि नियन्त्रण राख्नु हो।

नेपालका तीन उदाहरण:

1. **बीउ जोगाउने:** हरेक वर्ष नयाँ बीउ किन्नुको सट्टा किसानले धान, कोदो र सिमीका स्थानीय बीउ साँचेर साटासाट गर्ने।
2. **सामुदायिक बीउ बैङ्क:** खराब बाली भए पनि स्थानीय जात नहराऊन् भनेर गाउँले मिलेर बीउ जोगाउने।
3. **स्थानीय अन्न:** पहाडमा राम्रो फल्ने र कम किनेका मल-बीउ चाहिने कोदो, फापर र जौ फेरि लगाउने।

नेपालको संविधानले खाद्य सम्प्रभुताको हकलाई मौलिक हकका रूपमा राखेको छ।`;

const POEM_NE = `**कालीगण्डकी**

हिमालले हिउँ छोड्छ,
नदीले दौडिन सिक्छ,
दुई विशाल हिमालबीच
संसारकै गहिरो खोंच कोर्छ।

नुन बोक्छ, कथा बोक्छ,
ढुङ्गामा सुतेका शालिग्राम,
अनि हरेक पर्खालसँग सोध्छ:
यो नदी कसको हो, कसको नाम?`;

const DATA_NE = `## डेटा सेन्टरलाई किन धेरै भोक र तिर्खा लाग्छ

**डेटा सेन्टर** भनेको सर्भर भनिने कम्प्युटरले भरिएको ठूलो भवन हो, जसले वेबसाइट, एप र एआई चलाउँछ। यी दिनरात चलिरहन्छन्।

### बिजुली

चिपले गर्ने हरेक हिसाबमा बिजुली लाग्छ। एआईका चिपलाई झन् धेरै चाहिन्छ: एउटा प्रश्नको उत्तर दिन अर्बौँ साना हिसाब गर्नुपर्छ, र ठूला एआई सेवाले दिनमा अर्बौँ प्रश्नको उत्तर दिन्छन्। चिपबाहेक भवनलाई चिसो पार्न, बत्ती बाल्न र जगेडा प्रणालीका लागि पनि बिजुली चाहिन्छ।

### ताप

त्यो लगभग सबै बिजुली ताप बन्छ। र्‍याकमा खाँदिएका चिप चिसो नपारे केही मिनेटमै धेरै तात्छन्।

### पानी

धेरै डेटा सेन्टरले चिप चिसो पार्न पानी प्रयोग गर्छन्। कतिपयले कुलिङ टावरमा पानी वाष्प बनाएर उडाउँछन्, जसमा बिजुली कम तर पानी धेरै लाग्छ। अरूले बन्द पाइप वा हावा प्रयोग गर्छन्, जसमा पानी कम तर बिजुली बढी लाग्छ। बिजुली निकाल्ने विद्युत् केन्द्रमा पनि पानी लाग्छ।

### किन महत्त्वपूर्ण

एआई बढ्दै जाँदा डेटा सेन्टर पनि बढ्छन्। तिनलाई जमिन, बलियो ग्रिड र धेरै पानी चाहिन्छ, प्रायः त्यहीँ जहाँ मानिस र खेतलाई पनि त्यही पानी चाहिन्छ। डेटा सेन्टर कहाँ बनाउने, र कसको सहमतिमा, भन्ने कुरा जमिन, नदी र शक्तिबारेको छनोट हो।`;

const GENERIC_NE = `यो कम्प्युटरमा एआई लोड हुन सकेन, त्यसैले यो **नमुना उत्तर** हो।

उत्तरको लम्बाइसँग लागत कसरी बढ्छ हेर्न सुझावमध्ये एउटा छानेर हेर्नुहोस्।`;

const ANSWERS = [
  [RIVER, RIVER_NE],
  [FOOD, FOOD_NE],
  [POEM, POEM_NE],
  [DATA, DATA_NE],
];

export const SAMPLE_ANSWERS = Object.fromEntries(
  PRESETS.flatMap((p, i) => [
    [p.prompt.en, ANSWERS[i][0]],
    [p.prompt.ne, ANSWERS[i][1]],
  ]),
);

/** The sample answer for a prompt: the matching template, or a general
 *  note in the prompt's language (Devanagari → Nepali). */
export function sampleAnswerFor(prompt) {
  const text = (prompt || '').trim();
  return SAMPLE_ANSWERS[text] || (/[ऀ-ॿ]/.test(text) ? GENERIC_NE : GENERIC);
}
