// SAMPLE products — replace titles, descriptions and prices with your real ones.
// price = full price, sale = special price (USD). kind: preset | lut | audio | asset
export const PRODUCTS = [
  {
    id: 'lr-warm-cambodia',
    kind: 'preset',
    cover: ['kol', 0],
    title: { en: 'Warm Cambodia — Lightroom Presets', km: 'Warm Cambodia — Lightroom Presets' },
    note: { en: 'Mobile + desktop · instant download', km: 'ទូរស័ព្ទ + កុំព្យូទ័រ · ទាញយកភ្លាម' },
    desc: {
      en: '10 presets for warm skin tones and golden light. Works on Lightroom Mobile and Desktop (DNG + XMP). Includes a short install guide.',
      km: 'Presets ចំនួន ១០ សម្រាប់ពណ៌ស្បែកកក់ក្តៅ និងពន្លឺមាស។ ប្រើបានលើ Lightroom Mobile និង Desktop (DNG + XMP) រួមទាំងមគ្គុទេសក៍តម្លើងខ្លី។',
    },
    price: 29,
    sale: 15,
  },
  {
    id: 'portrait-pack',
    kind: 'preset',
    cover: ['portrait', 2],
    title: { en: 'Clean Portrait — Preset Pack', km: 'Clean Portrait — Preset Pack' },
    note: { en: 'Skin-friendly · 8 presets', km: 'សមស្របស្បែក · ៨ presets' },
    desc: {
      en: 'Soft contrast, natural skin and a calm color palette for portraits indoors and outdoors.',
      km: 'កុងត្រាសទន់ ស្បែកធម្មជាតិ និងពណ៌ស្ងប់ស្ងាត់ សម្រាប់រូបបុគ្គលក្នុង និងក្រៅអាគារ។',
    },
    price: 25,
    sale: 12,
  },
  {
    id: 'wedding-pack',
    kind: 'preset',
    cover: ['prewedding', 0],
    title: { en: 'Prewedding Film Look', km: 'Prewedding Film Look' },
    note: { en: 'Best seller · 12 presets', km: 'លក់ដាច់បំផុត · ១២ presets' },
    desc: {
      en: 'A soft film look for prewedding and couple sessions: lifted blacks, gentle grain and warm highlights.',
      km: 'រូបរាងហ្វីលទន់ៗ សម្រាប់ថតមុនអាពាហ៍ពិពាហ៍ និងគូស្នេហ៍៖ ខ្មៅស្រាល គ្រាប់ហ្វីលស្រាល និងពន្លឺកក់ក្តៅ។',
    },
    price: 45,
    sale: 25,
  },
  {
    id: 'cine-lut',
    kind: 'lut',
    cover: ['outdoor', 1],
    title: { en: 'Cinematic LUT Pack', km: 'Cinematic LUT Pack' },
    note: { en: '.cube · Premiere, DaVinci, CapCut', km: '.cube · Premiere, DaVinci, CapCut' },
    desc: {
      en: '12 video LUTs for cinematic color grading. Works with Premiere Pro, DaVinci Resolve, Final Cut and CapCut.',
      km: 'LUTs វីដេអូ ១២ សម្រាប់ color grading បែបភាពយន្ត។ ប្រើបានជាមួយ Premiere Pro, DaVinci Resolve, Final Cut និង CapCut។',
    },
    price: 29,
    sale: 15,
  },
  {
    id: 'voice-chain',
    kind: 'audio',
    cover: ['event', 2],
    title: { en: 'Clean Voice — Audio Preset', km: 'Clean Voice — Audio Preset' },
    note: { en: 'One-click voice cleanup', km: 'សម្អាតសំឡេងមួយចុច' },
    desc: {
      en: 'A ready-made audio chain for clearer voice-overs and talking videos: noise reduction, EQ and compression.',
      km: 'ខ្សែសង្វាក់សំឡេងរួចរាល់ សម្រាប់សំឡេងនិយាយច្បាស់ជាងមុន៖ កាត់សំឡេងរំខាន EQ និង compression។',
    },
    price: 19,
    sale: 9,
  },
  {
    id: 'social-templates',
    kind: 'asset',
    cover: ['graduation', 3],
    title: { en: 'Social Media Templates', km: 'ទម្រង់បណ្តាញសង្គម' },
    note: { en: 'Editable · Canva + PSD', km: 'កែបាន · Canva + PSD' },
    desc: {
      en: 'Instagram and Facebook carousel and story templates for photographers and creators.',
      km: 'ទម្រង់ carousel និង story សម្រាប់ Instagram និង Facebook សម្រាប់ជាងថតរូប និងអ្នកបង្កើតមាតិកា។',
    },
    price: 15,
    sale: 8,
  },
]
