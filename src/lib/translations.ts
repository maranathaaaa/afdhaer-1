export type Locale = "en" | "am" | "so";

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
  so: {
    about: "Nagu saabsan", products: "Alaabooyinka", production: "Wax-soo-saarka", markets: "Suuqyada iyo Dhoofinta", invest: "Maalgashi", gallery: "Sawirro", contact: "Nala soo xiriir",
    quote: "Codso qiimeyn", heroHeadline: "Cusbo tayo sare leh oo nolol caafimaad leh", heroEyebrow: "Godusbo | Gobolka Soomaalida | Itoobiya",
    heroCopy: "GODCUSBO waa iskaashato ay xubnaheedu leeyihiin oo soo saarta kana ganacsata cusbada. Waxaan macaamiisha Itoobiya u keennaa cusbo cunto oo iodine lagu daray, cusbo warshadeed iyo mid xoolaha, anagoo ka soo saarna kaydka dabiiciga ah ee Godusbo. Waxaan hiigsaneynaa suuqyada Afrika iyo meelo ka baxsan.",
    partner: "La shaqee GODCUSBO", who: "Cidda aan nahay", whoTitle: "Iskaashato ku dhisan cusbo, kalsooni iyo bulsho",
    vision: "Himiladeenna", visionCopy: "Inaan noqono shirkad hormuud u ah soo saarista iyo ganacsiga cusbada Itoobiya, isla markaana aan ganacsigeenna ku fidinno Afrika iyo suuqyada caalamiga ah.",
    story: "Akhri taariikhdeenna", why: "Sababta macaamiisha iyo la-hawlgalayaashu u doortaan GODCUSBO", quality: "Tayo la hubin karo", members: "Xubnaheeda ayaa leh", network: "Shabakad ku baahsan Itoobiya", jobs: "Shaqooyin iyo qoysas dhab ah", giving: "Wax ku biirinta bulshada",
    productTitle: "Saddex nooc oo cusbo ah, hal heer tayo", edible: "Cusbo cunto oo iodine lagu daray", industrial: "Cusbo warshadeed", livestock: "Cusbo xoolaha", productLink: "Daawo alaabta", language: "Luqad",
  },
} as const;

export function translate(locale: Locale, key: keyof typeof translations.en) {
  return translations[locale][key];
}

export const somaliText: Record<string, string> = {
  "Iodized": "Iodine lagu daray", "500 g and 50 kg packs": "Baakado 500 g iyo 50 kg", "9 branch offices": "9 xafiis oo laamood", "4,295 members": "4,295 xubnood",
  "A natural salt reserve": "Kayd cusbo oo dabiici ah", "Our head office sits on the Godusbo reserve, a natural source of salt that lets us produce at the source.": "Xaruntayadu waxay ku taallaa kaydka Godusbo, oo ah il dabiici ah oo noo suuragelisa inaan cusbada ka soo saarno halka ay taal.",
  "Our iodized table salt carries 20-40 mg of iodine per kg and is labelled to CES 70:2017.": "Cusbada cuntada ee iodine-ka leh waxay ka kooban tahay 20–40 mg iodine kiilogiiba, waxaana lagu calaamadeeyaa heerka CES 70:2017.",
  "4,295 cooperative members share in our success, and the cooperative answers to them.": "4,295 xubnood ayaa wadaaga guusha iskaashatada, iskaashataduna iyaga ayay kula xisaabtantaa.",
  "A head office and nine branch and agency offices help us deliver salt to customers in many parts of the country.": "Xarunta dhexe iyo sagaal xafiis oo laamo iyo wakiillo ah ayaa naga caawiya inaan cusbo gaarsiino macaamiisha meelo badan oo dalka ah.",
  "315 permanent professionals and 750 seasonal workers, with about 15,000 families benefiting indirectly.": "315 shaqaale joogto ah iyo 750 shaqaale xilliyeed ah; ku dhowaad 15,000 qoys ayaa si dadban uga faa'iidaysta.",
  "We have helped build a bridge, add classrooms to a secondary school, and support clean water and families in need.": "Waxaan ka qayb qaadannay dhismaha buundo, fasallo dugsi sare, biyo nadiif ah iyo taageerada qoysaska u baahan.",
  "Members": "Xubno", "Permanent staff": "Shaqaale joogto ah", "Seasonal workers": "Shaqaale xilliyeed", "Families benefiting": "Qoysas ka faa'iidaysta", "Standard on packs": "Heerka baakadaha",
  "Everyday table salt, iodized for healthy families. Sold in 500 g retail jars and 50 kg bags.": "Cusbo maalinle ah oo iodine lagu daray si qoysasku u caafimaad qabaan. Waxaa lagu iibiyaa weelal 500 g ah iyo jawaano 50 kg ah.",
  "Pure, dependable salt for manufacturers and processing industries. Specifications on request.": "Cusbo saafi ah oo la isku hallayn karo, kuna habboon warshadaha wax-soo-saarka iyo farsamaynta. Faahfaahinta waa la codsan karaa.",
  "Salt for herders, farms and feed suppliers, packed in practical quantities.": "Cusbo loogu talagalay xoolo-dhaqatada, beeraha iyo alaab-qeybiyeyaasha quudka, laguna baakadeeyo tirooyin ku habboon.",
  "From the Godusbo reserve to your table": "Kaydka Godusbo ilaa miiskaaga", "The reserve": "Kaydka", "Natural salt found at Godusbo, our home and head office.": "Cusbo dabiici ah oo laga helo Godusbo, hoyga iyo xarunta dhexe ee iskaashatada.",
  "Dug with the right equipment": "Qodis qalab ku habboon", "Purified": "La sifeeyay", "Iodized": "Iodine lagu daray", "Packed in the right sizes": "Baakado cabbirro ku habboon", "Delivered through our branches": "Waxaa lagu gaarsiiyaa laamahayaga",
  "Three markets, one ambition": "Saddex suuq, hal himilo", "Ethiopia, our home market": "Itoobiya, suuqeenna gudaha", "Africa, our next horizon": "Afrika, himiladeenna xigta", "International markets": "Suuqyada caalamiga ah",
  "Let's talk business": "Aan ka wada hadalno ganacsiga", "Contact GODCUSBO": "La xiriir GODCUSBO", "Chat on WhatsApp": "WhatsApp nagula sheekayso", "Call us": "Na soo wac",
};

export function translateText(locale: Locale, text: string) {
  return locale === "so" ? (somaliText[text] ?? text) : text;
}
