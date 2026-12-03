export type Locale = "en" | "am";

export const translations = {
  en: {
    about: "About", products: "Products", production: "Production", markets: "Markets and Export", invest: "Invest", gallery: "Gallery", contact: "Contact",
    quote: "Request a Quote", heroHeadline: "High Quality Salt for a Healthy Life", heroEyebrow: "Godusbo | Somali Region | Ethiopia",
    heroCopy: "GODCUSBO is a member-owned salt production and trading cooperative. We bring iodized edible, industrial and livestock salt from the natural Godusbo reserve to customers across Ethiopia, and we are building toward markets across Africa and beyond.",
    partner: "Partner with GODCUSBO", who: "Who we are", whoTitle: "A cooperative built on salt, trust and community",
    vision: "Our vision", visionCopy: "To become a leading salt production and trading company in Ethiopia, and to expand our business across Africa and international markets.",
    story: "Read our story", why: "Why partners and customers choose GODCUSBO", quality: "Quality you can check", members: "Owned by its members", network: "A network across Ethiopia", jobs: "Real jobs, real families", giving: "Giving back",
    productTitle: "Three kinds of salt, one standard of care", edible: "Iodized Edible Salt", industrial: "Industrial Salt", livestock: "Livestock Salt", productLink: "View product", language: "Language",
  },
  am: {
    about: "ስለ እኛ", products: "ምርቶች", production: "ምርት", markets: "ገበያና ወደ ውጭ ላኪ", invest: "ኢንቨስት", gallery: "ማዕከለ-ስዕላት", contact: "ያግኙን",
    quote: "የዋጋ ጥያቄ ይላኩ", heroHeadline: "ለጤናማ ሕይወት ጥራት ያለው ጨው", heroEyebrow: "ጎዱስቦ | ሶማሌ ክልል | ኢትዮጵያ",
    heroCopy: "GODCUSBO በአባላቱ የተያዘ የጨው ማምረቻና ንግድ ህብረት ስራ ማህበር ነው። ከጎዱስቦ የተፈጥሮ የጨው ክምችት የተጣራና አዮዲን የተጨመረበት የምግብ፣ የኢንዱስትሪና የእንስሳት ጨው በመላ ኢትዮጵያ ላሉ ደንበኞች እናቀርባለን።",
    partner: "ከGODCUSBO ጋር አጋር ይሁኑ", who: "ማን ነን", whoTitle: "በጨው፣ በእምነትና በማህበረሰብ ላይ የተመሰረተ ህብረት ስራ ማህበር",
    vision: "ራዕያችን", visionCopy: "በኢትዮጵያ ቀዳሚ የጨው ማምረቻና ንግድ ድርጅት መሆን፣ ንግዳችንንም በአፍሪካና በዓለም አቀፍ ገበያዎች ማስፋፋት።",
    story: "ታሪካችንን ያንብቡ", why: "ደንበኞችና አጋሮች GODCUSBOን የሚመርጡበት ምክንያት", quality: "ጥራቱን ማረጋገጥ ይቻላል", members: "በአባላቱ የተያዘ", network: "በኢትዮጵያ የተዘረጋ አውታረ መረብ", jobs: "የስራ እድልና የቤተሰብ ተጠቃሚነት", giving: "ለማህበረሰቡ ድጋፍ",
    productTitle: "ሶስት የጨው አይነቶች፣ አንድ የጥራት መስፈርት", edible: "አዮዲን የተጨመረበት የምግብ ጨው", industrial: "የኢንዱስትሪ ጨው", livestock: "የእንስሳት ጨው", productLink: "ምርቱን ይመልከቱ", language: "ቋንቋ",
  },
} as const;

export function translate(locale: Locale, key: keyof typeof translations.en) {
  return translations[locale][key];
}
