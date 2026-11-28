export type BlogLocaleCopy = {
  en: string;
  hi: string;
};

export type BlogPost = {
  slug: string;
  title: BlogLocaleCopy;
  excerpt: BlogLocaleCopy;
  description: BlogLocaleCopy;
  image: string;
  imageAlt: BlogLocaleCopy;
  published: string;
  updated: string;
  readMinutes: number;
  keywords: string[];
  sections: Array<{
    heading: BlogLocaleCopy;
    paragraphs: BlogLocaleCopy[];
  }>;
  faqs: Array<{ q: BlogLocaleCopy; a: BlogLocaleCopy }>;
};

/** Helper for bilingual copy: English first, Hindi second. */
const L = (en: string, hi: string): BlogLocaleCopy => ({ en, hi });

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-check-land-details-in-ap",
    title: L("How to Check Land Details in AP: Survey Number, Khata and Owner Name", "AP में भूमि विवरण कैसे जाँचें: सर्वे नंबर, Khata और मालिक के नाम से"),
    excerpt: L(
      "A practical walkthrough for finding land details in Andhra Pradesh using a survey number, khata number or owner name, and for reading what the result actually tells you.",
      "सर्वे नंबर, Khata नंबर या मालिक के नाम से आंध्र प्रदेश में भूमि विवरण खोजने और परिणाम का वास्तविक अर्थ समझने की व्यावहारिक गाइड।"
    ),
    description: L(
      "Learn how to check land details in AP on the Meebhoomi portal: what to keep ready, how to search by survey or khata number, how to read the record and what to do when details look wrong.",
      "Meebhoomi पोर्टल पर AP में भूमि विवरण कैसे जाँचें: क्या तैयार रखें, सर्वे या Khata नंबर से कैसे खोजें, रिकॉर्ड कैसे पढ़ें और विवरण गलत लगे तो क्या करें।"
    ),
    image: "/mee-bhoomi-ap-official-home-page.webp",
    imageAlt: L(
      "Official Meebhoomi AP portal home page showing land record services such as Adangal, 1-B and village maps",
      "आधिकारिक Meebhoomi AP पोर्टल का होम पेज, जिसमें Adangal, 1-B और ग्राम मानचित्र जैसी भूमि रिकॉर्ड सेवाएँ दिख रही हैं"
    ),
    published: "2026-11-05",
    updated: "2026-11-27",
    readMinutes: 8,
    keywords: [
      "how to check land details in ap",
      "ap land records online",
      "meebhoomi land details",
      "survey number search andhra pradesh",
    ],
    sections: [
      {
        heading: L("What \"land details\" means in Andhra Pradesh", "आंध्र प्रदेश में \"भूमि विवरण\" का क्या अर्थ है"),
        paragraphs: [
          L(
            "When people search for land details in AP, they usually want one of three answers: who is recorded as the owner, how much land the survey number covers, and what the land is classified as. Andhra Pradesh keeps these facts in its revenue records, and the state's Meebhoomi (మీ భూమి) portal lets the public read them online without visiting the village office first.",
            "जब लोग AP में भूमि विवरण खोजते हैं, तो वे आमतौर पर तीन में से कोई एक उत्तर चाहते हैं: मालिक के रूप में किसका नाम दर्ज है, सर्वे नंबर में कितनी ज़मीन है, और भूमि का वर्गीकरण क्या है। आंध्र प्रदेश ये तथ्य अपने राजस्व रिकॉर्ड में रखता है, और राज्य का Meebhoomi (మీ భూమి) पोर्टल जनता को इन्हें ऑनलाइन पढ़ने देता है, बिना पहले ग्राम कार्यालय गए।"
          ),
          L(
            "The records are not one single document. The 1-B or Record of Rights lists owner names, extent and land type. The Adangal is a village-level account that shows who cultivates the land and what is grown. The village map or FMB sketch shows the shape and boundaries of a survey number. Knowing which document answers your question saves a lot of wasted searching, and it is the reason this guide on meebhoomi.org starts with the records rather than the buttons.",
            "रिकॉर्ड कोई एक दस्तावेज़ नहीं हैं। 1-B या अधिकार अभिलेख मालिकों के नाम, रकबा और भूमि का प्रकार बताता है। Adangal ग्राम-स्तर का लेखा है जो दिखाता है कि ज़मीन पर खेती कौन करता है और क्या उगाया जाता है। ग्राम मानचित्र या FMB स्केच किसी सर्वे नंबर का आकार और सीमाएँ दिखाता है। यह जानना कि आपके सवाल का जवाब कौन-सा दस्तावेज़ देता है, बहुत सारी बेकार खोज बचाता है, और इसीलिए meebhoomi.org की यह गाइड बटनों से पहले रिकॉर्डों से शुरू होती है।"
          ),
          L(
            "This site is an independent educational guide and is not run by the Government of Andhra Pradesh. Every search described below happens on the official portal at meebhoomi.ap.gov.in, and anything you see there is the authoritative version.",
            "यह साइट एक स्वतंत्र शैक्षिक गाइड है और आंध्र प्रदेश सरकार द्वारा संचालित नहीं है। नीचे बताई गई हर खोज meebhoomi.ap.gov.in के आधिकारिक पोर्टल पर होती है, और वहाँ जो दिखता है वही प्रामाणिक संस्करण है।"
          ),
        ],
      },
      {
        heading: L("What to keep ready before you search", "खोजने से पहले क्या तैयार रखें"),
        paragraphs: [
          L(
            "The portal asks you to drill down from district to mandal to village, so you need to know the administrative location of the land. Many people only know the colloquial village name, which can differ from the revenue village name in the database. If a search returns nothing, check the sale deed, an old passbook or a tax receipt for the exact revenue village and mandal spelling.",
            "पोर्टल आपसे ज़िले से मंडल और फिर गाँव तक चुनने को कहता है, इसलिए आपको ज़मीन का प्रशासनिक स्थान पता होना चाहिए। कई लोग केवल बोलचाल का गाँव का नाम जानते हैं, जो डेटाबेस में दर्ज राजस्व गाँव के नाम से अलग हो सकता है। यदि खोज में कुछ न मिले, तो सही राजस्व गाँव और मंडल की वर्तनी के लिए विक्रय-पत्र, पुरानी पासबुक या कर रसीद देखें।"
          ),
          L(
            "Next, keep at least one identifier ready: the survey number (and sub-division such as 123/2A), the khata or account number, or the owner's name as it appears in the records. The survey number is the most reliable choice because names are often spelt several ways in Telugu and English, while a survey number is a fixed code.",
            "इसके बाद कम से कम एक पहचान-विवरण तैयार रखें: सर्वे नंबर (और 123/2A जैसा उप-विभाजन), Khata या अकाउंट नंबर, या मालिक का नाम जैसा रिकॉर्ड में दर्ज है। सर्वे नंबर सबसे भरोसेमंद विकल्प है, क्योंकि तेलुगु और अंग्रेज़ी में नाम अक्सर कई तरह से लिखे जाते हैं, जबकि सर्वे नंबर एक निश्चित कोड होता है।"
          ),
          L(
            "A phone or laptop with a stable connection is enough. The portal shows a captcha, so avoid opening several tabs at once, and note down the result details instead of relying on a browser history entry.",
            "स्थिर कनेक्शन वाला फ़ोन या लैपटॉप पर्याप्त है। पोर्टल कैप्चा दिखाता है, इसलिए एक साथ कई टैब न खोलें, और ब्राउज़र हिस्ट्री पर निर्भर रहने के बजाय परिणाम का विवरण लिख लें।"
          ),
        ],
      },
      {
        heading: L("Step-by-step: finding a record on the official portal", "चरण-दर-चरण: आधिकारिक पोर्टल पर रिकॉर्ड खोजना"),
        paragraphs: [
          L(
            "Open https://meebhoomi.ap.gov.in/ and choose the service that matches your question. For ownership and extent, pick the 1-B / ROR option; for cultivation and crop entries, choose Adangal. Select the district, mandal and village from the drop-down lists and then pick how you want to search: by survey number, by khata or account number, or by name where the option is offered.",
            "https://meebhoomi.ap.gov.in/ खोलें और वह सेवा चुनें जो आपके सवाल से मेल खाती हो। स्वामित्व और रकबे के लिए 1-B / ROR विकल्प चुनें; खेती और फसल प्रविष्टियों के लिए Adangal चुनें। ड्रॉप-डाउन सूचियों से ज़िला, मंडल और गाँव चुनें और फिर खोज का तरीका चुनें: सर्वे नंबर से, Khata या अकाउंट नंबर से, या जहाँ विकल्प उपलब्ध हो वहाँ नाम से।"
          ),
          L(
            "Enter the value exactly as it appears in your documents, solve the captcha and submit. If you searched by survey number, the portal usually lists the khata entries linked to that survey number, and you can open the one you need. Review the owner names, extent in acres and cents, land classification and any remarks before relying on it.",
            "मान को ठीक वैसे दर्ज करें जैसा आपके दस्तावेज़ों में है, कैप्चा हल करें और सबमिट करें। यदि आपने सर्वे नंबर से खोजा है, तो पोर्टल आमतौर पर उस सर्वे नंबर से जुड़ी Khata प्रविष्टियाँ सूचीबद्ध करता है, और आप अपनी ज़रूरत वाली प्रविष्टि खोल सकते हैं। उस पर भरोसा करने से पहले मालिकों के नाम, एकड़ और सेंट में रकबा, भूमि वर्गीकरण और कोई भी टिप्पणी देख लें।"
          ),
          L(
            "If the portal gives you a printable view, save it as a PDF instead of taking a photo of the screen. A saved copy is easier to share with a bank or a lawyer, though remember that an online view is for information and some offices may ask for a certified copy for formal use.",
            "यदि पोर्टल प्रिंट योग्य दृश्य दे, तो स्क्रीन की फ़ोटो लेने के बजाय उसे PDF के रूप में सेव करें। सेव की गई प्रति बैंक या वकील के साथ साझा करना आसान होता है, पर याद रखें कि ऑनलाइन दृश्य जानकारी के लिए है और औपचारिक उपयोग के लिए कुछ कार्यालय प्रमाणित प्रति माँग सकते हैं।"
          ),
        ],
      },
      {
        heading: L("How to read the result without misreading it", "परिणाम को गलत पढ़े बिना कैसे समझें"),
        paragraphs: [
          L(
            "Compare the extent in the record with the extent in your sale deed or passbook. A small mismatch can come from sub-divisions or from older measurements, but a large gap deserves a closer look at the survey sub-division and the village map. Check the spelling of every owner name, the father's or husband's name and the extent column, because transcription errors are the most common issue.",
            "रिकॉर्ड में दर्ज रकबे की तुलना अपने विक्रय-पत्र या पासबुक के रकबे से करें। छोटा अंतर उप-विभाजनों या पुरानी मापों से आ सकता है, लेकिन बड़े अंतर पर सर्वे उप-विभाजन और ग्राम मानचित्र को ध्यान से देखना चाहिए। हर मालिक के नाम, पिता या पति के नाम और रकबे के कॉलम की वर्तनी जाँचें, क्योंकि लिखने की गलतियाँ सबसे आम समस्या हैं।"
          ),
          L(
            "Land classification matters as much as ownership. A wet, dry or house-site classification can affect loans, conversion and registration, so confirm it matches your documents. If the Adangal shows a different cultivator than the 1-B owner, that is not automatically an error, because tenancy and lease arrangements are recorded separately.",
            "भूमि का वर्गीकरण भी स्वामित्व जितना ही मायने रखता है। सिंचित, असिंचित या गृह-स्थल वर्गीकरण ऋण, रूपांतरण और पंजीकरण को प्रभावित कर सकता है, इसलिए पुष्टि करें कि वह आपके दस्तावेज़ों से मेल खाता है। यदि Adangal में 1-B के मालिक से अलग काश्तकार दिखे, तो यह अपने आप में त्रुटि नहीं है, क्योंकि किरायेदारी और पट्टे की व्यवस्थाएँ अलग से दर्ज होती हैं।"
          ),
          L(
            "The online record reflects what the revenue department has entered. It does not prove title by itself, and it does not replace a registered document or an encumbrance certificate from the Registration department. Treat it as a strong first check, then verify the chain of documents.",
            "ऑनलाइन रिकॉर्ड वही दिखाता है जो राजस्व विभाग ने दर्ज किया है। यह अपने आप में स्वामित्व साबित नहीं करता, और पंजीकृत दस्तावेज़ या पंजीकरण विभाग के भार-मुक्ति प्रमाणपत्र की जगह नहीं लेता। इसे एक मज़बूत पहली जाँच मानें, फिर दस्तावेज़ों की पूरी श्रृंखला का सत्यापन करें।"
          ),
        ],
      },
      {
        heading: L("If the details look wrong or are missing", "यदि विवरण गलत हैं या गायब हैं"),
        paragraphs: [
          L(
            "Corrections to land records are not made through Meebhoomi's public search pages. Changes such as name spelling, extent or mutation are processed by revenue officials, generally through the Webland system after an application at the MeeSeva centre or the village or mandal revenue office. Keep copies of your registered document, the old passbook and your Aadhaar ready when you apply.",
            "भूमि रिकॉर्ड में सुधार Meebhoomi के सार्वजनिक खोज पन्नों के माध्यम से नहीं किए जाते। नाम की वर्तनी, रकबा या म्यूटेशन जैसे बदलाव राजस्व अधिकारी संसाधित करते हैं, आमतौर पर MeeSeva केंद्र या ग्राम अथवा मंडल राजस्व कार्यालय में आवेदन के बाद Webland प्रणाली के माध्यम से। आवेदन करते समय अपना पंजीकृत दस्तावेज़, पुरानी पासबुक और Aadhaar की प्रतियाँ तैयार रखें।"
          ),
          L(
            "If a village or survey number does not appear at all, try the alternative spelling, search by khata number, or ask the Village Revenue Officer whether the village was re-organised. Recent mandal or village changes can temporarily confuse the lists.",
            "यदि कोई गाँव या सर्वे नंबर बिल्कुल न दिखे, तो वैकल्पिक वर्तनी आज़माएँ, Khata नंबर से खोजें, या ग्राम राजस्व अधिकारी से पूछें कि कहीं गाँव का पुनर्गठन तो नहीं हुआ। हाल के मंडल या गाँव के बदलाव सूचियों को अस्थायी रूप से उलझा सकते हैं।"
          ),
          L(
            "For a deeper look at each record type, our guides to the 1-B / ROR, the Adangal and the official app cover the details one by one, and our email support@meebhoomi.org is open for questions about this guide, though we cannot edit government records.",
            "हर रिकॉर्ड प्रकार को गहराई से समझने के लिए 1-B / ROR, Adangal और आधिकारिक ऐप पर हमारी गाइड एक-एक करके विवरण देती हैं, और इस गाइड से जुड़े प्रश्नों के लिए हमारा ईमेल support@meebhoomi.org खुला है, हालाँकि हम सरकारी रिकॉर्ड संपादित नहीं कर सकते।"
          ),
        ],
      },
    ],
    faqs: [
      {
        q: L("Is checking land details in AP free?", "क्या AP में भूमि विवरण जाँचना निःशुल्क है?"),
        a: L(
          "Viewing records on the official Meebhoomi portal is free. Be careful with third-party sites that charge a fee for the same information; certified copies from government offices may carry a nominal official fee.",
          "आधिकारिक Meebhoomi पोर्टल पर रिकॉर्ड देखना निःशुल्क है। उन थर्ड-पार्टी साइटों से सावधान रहें जो वही जानकारी देने के लिए शुल्क लेती हैं; सरकारी कार्यालयों से प्रमाणित प्रतियों पर मामूली आधिकारिक शुल्क लग सकता है।"
        ),
      },
      {
        q: L("Can I check land details with only the owner's name?", "क्या मैं केवल मालिक के नाम से भूमि विवरण जाँच सकता हूँ?"),
        a: L(
          "Where the portal offers a name search you can try it, but results can be crowded and names are spelt in different ways. A survey number or khata number gives much more reliable results.",
          "जहाँ पोर्टल नाम से खोज देता है वहाँ आप कोशिश कर सकते हैं, पर परिणाम भरे हुए हो सकते हैं और नाम अलग-अलग तरह से लिखे जाते हैं। सर्वे नंबर या Khata नंबर कहीं अधिक भरोसेमंद परिणाम देता है।"
        ),
      },
      {
        q: L("Does an online record prove I own the land?", "क्या ऑनलाइन रिकॉर्ड साबित करता है कि ज़मीन मेरी है?"),
        a: L(
          "No. It is a revenue record that supports ownership but is not a title document. Always verify the registered deed, encumbrance history and mutation entries before a purchase.",
          "नहीं। यह एक राजस्व रिकॉर्ड है जो स्वामित्व का समर्थन करता है, पर स्वामित्व-पत्र नहीं है। खरीद से पहले हमेशा पंजीकृत डीड, भार-मुक्ति इतिहास और म्यूटेशन प्रविष्टियों की जाँच करें।"
        ),
      },
      {
        q: L("Who can fix a wrong name or extent?", "गलत नाम या रकबा कौन ठीक कर सकता है?"),
        a: L(
          "Revenue officials fix it through the Webland system after an application, usually filed through MeeSeva or the mandal revenue office. This website cannot change any record.",
          "राजस्व अधिकारी आवेदन के बाद Webland प्रणाली के माध्यम से इसे ठीक करते हैं, जो आमतौर पर MeeSeva या मंडल राजस्व कार्यालय के ज़रिए दायर होता है। यह वेबसाइट किसी भी रिकॉर्ड में बदलाव नहीं कर सकती।"
        ),
      },
    ],
  },
  {
    slug: "meebhoomi-ap-login-portal-guide",
    title: L("Meebhoomi AP Gov In Login: Do You Need One and How the Portal Works", "Meebhoomi AP Gov In लॉगिन: क्या आपको इसकी ज़रूरत है और पोर्टल कैसे काम करता है"),
    excerpt: L(
      "Confused about Meebhoomi AP login? Here is what the public portal lets you do without signing in, what is restricted to officials, and how to avoid fake login pages.",
      "Meebhoomi AP लॉगिन को लेकर उलझन में हैं? जानें कि सार्वजनिक पोर्टल बिना साइन-इन के आपको क्या करने देता है, क्या केवल अधिकारियों के लिए है, और नकली लॉगिन पेजों से कैसे बचें।"
    ),
    description: L(
      "Meebhoomi AP gov in login explained: which services need no login, which are meant for officials, how to reach the real portal at meebhoomi.ap.gov.in and how to spot imitation sites.",
      "Meebhoomi AP gov in लॉगिन समझाया गया: किन सेवाओं में लॉगिन नहीं चाहिए, कौन-सी अधिकारियों के लिए हैं, meebhoomi.ap.gov.in पर असली पोर्टल तक कैसे पहुँचें और नकली साइटों को कैसे पहचानें।"
    ),
    image: "/meebhoomi-home-page.webp",
    imageAlt: L(
      "Meebhoomi portal landing page with menu options for land records and citizen services",
      "Meebhoomi पोर्टल का लैंडिंग पेज, जिसमें भूमि रिकॉर्ड और नागरिक सेवाओं के मेनू विकल्प दिख रहे हैं"
    ),
    published: "2026-11-08",
    updated: "2026-11-26",
    readMinutes: 7,
    keywords: [
      "meebhoomi ap gov in login",
      "meebhoomi portal",
      "meebhoomi ap login",
      "mee bhoomi login",
    ],
    sections: [
      {
        heading: L("Why so many people search for a Meebhoomi login", "इतने लोग Meebhoomi लॉगिन क्यों खोजते हैं"),
        paragraphs: [
          L(
            "The phrase \"meebhoomi ap gov in login\" is searched thousands of times because most websites ask for a username before showing anything useful. Meebhoomi (మీ భూమి) is different in a way that surprises many first-time visitors: the main public land record searches are designed to be opened without creating an account.",
            "\"meebhoomi ap gov in login\" वाक्यांश हज़ारों बार खोजा जाता है क्योंकि अधिकतर वेबसाइटें कुछ उपयोगी दिखाने से पहले यूज़रनेम माँगती हैं। Meebhoomi एक ऐसे तरीके से अलग है जो पहली बार आने वाले कई लोगों को चौंकाता है: मुख्य सार्वजनिक भूमि रिकॉर्ड खोजें बिना खाता बनाए खोलने के लिए बनाई गई हैं।"
          ),
          L(
            "That does not mean the portal has no sign-in at all. Some modules are meant for government staff such as Village Revenue Officers, Mandal Revenue Officers and operators who maintain the records, and these use official credentials that are issued internally. As a citizen you will not receive one, and you do not need one to read your land record.",
            "इसका मतलब यह नहीं कि पोर्टल में कोई साइन-इन है ही नहीं। कुछ मॉड्यूल ग्राम राजस्व अधिकारी, मंडल राजस्व अधिकारी और रिकॉर्ड का रखरखाव करने वाले ऑपरेटरों जैसे सरकारी कर्मचारियों के लिए हैं, और ये आंतरिक रूप से जारी आधिकारिक क्रेडेंशियल का उपयोग करते हैं। नागरिक के रूप में आपको ऐसा कोई क्रेडेंशियल नहीं मिलेगा, और अपना भूमि रिकॉर्ड पढ़ने के लिए आपको उसकी ज़रूरत भी नहीं है।"
          ),
          L(
            "Understanding this distinction prevents two common problems: wasting time hunting for a registration form that does not exist, and entering personal details into a copycat site that pretends to offer one.",
            "इस अंतर को समझने से दो आम समस्याओं से बचाव होता है: ऐसे पंजीकरण फ़ॉर्म को ढूँढने में समय बर्बाद करना जो मौजूद ही नहीं है, और ऐसी नकली साइट में व्यक्तिगत विवरण दर्ज करना जो एक होने का दिखावा करती है।"
          ),
        ],
      },
      {
        heading: L("What you can do on the portal without signing in", "बिना साइन-इन के आप पोर्टल पर क्या कर सकते हैं"),
        paragraphs: [
          L(
            "From the home page at https://meebhoomi.ap.gov.in/ you can open the services for viewing the Adangal, the 1-B or Record of Rights, village maps and other land information. You choose a district, mandal and village, enter a survey or khata number, complete the captcha and the record opens in your browser.",
            "https://meebhoomi.ap.gov.in/ के होम पेज से आप Adangal, 1-B या अधिकार अभिलेख, ग्राम मानचित्र और अन्य भूमि जानकारी देखने की सेवाएँ खोल सकते हैं। आप ज़िला, मंडल और गाँव चुनते हैं, सर्वे या Khata नंबर दर्ज करते हैं, कैप्चा भरते हैं और रिकॉर्ड आपके ब्राउज़र में खुल जाता है।"
          ),
          L(
            "Other citizen-facing options, such as checking Aadhaar seeding status, looking at e-passbook details or browsing information on forest rights and disputed lands, follow the same pattern: select the location, supply an identifier and read the result. The exact menu names and layout are updated by the government from time to time, so the labels may differ slightly from older screenshots.",
            "अन्य नागरिक-सुविधा विकल्प, जैसे Aadhaar सीडिंग स्थिति जाँचना, E-Passbook का विवरण देखना या वन अधिकारों और विवादित भूमि की जानकारी देखना, इसी पैटर्न पर चलते हैं: स्थान चुनें, पहचान-विवरण दें और परिणाम पढ़ें। सरकार समय-समय पर मेनू के नाम और लेआउट अपडेट करती है, इसलिए लेबल पुराने स्क्रीनशॉट से थोड़े अलग हो सकते हैं।"
          ),
          L(
            "Because there is no account, there is also no password to forget or reset. If a page asks you to enter an OTP or a password in order to simply view a record, stop and confirm that the address bar shows the official domain.",
            "क्योंकि कोई खाता नहीं है, इसलिए भूलने या रीसेट करने के लिए कोई पासवर्ड भी नहीं है। यदि कोई पेज केवल रिकॉर्ड देखने के लिए OTP या पासवर्ड दर्ज करने को कहे, तो रुक जाएँ और पुष्टि करें कि एड्रेस बार में आधिकारिक डोमेन दिख रहा है।"
          ),
        ],
      },
      {
        heading: L("Where a login actually appears", "लॉगिन वास्तव में कहाँ दिखता है"),
        paragraphs: [
          L(
            "Record corrections, mutations and updates are processed in the back-office land administration system known as Webland. Officials sign in there to approve changes, and citizens trigger these changes by applying through MeeSeva centres or the mandal revenue office. So when someone asks how to \"log in and correct my name\", the honest answer is that the correction starts with an application, not with a login.",
            "रिकॉर्ड सुधार, म्यूटेशन और अपडेट Webland नामक बैक-ऑफ़िस भूमि प्रशासन प्रणाली में संसाधित होते हैं। अधिकारी वहाँ बदलावों को मंज़ूर करने के लिए साइन-इन करते हैं, और नागरिक MeeSeva केंद्रों या मंडल राजस्व कार्यालय के माध्यम से आवेदन करके इन बदलावों की शुरुआत करते हैं। इसलिए जब कोई पूछे कि \"लॉगिन करके मेरा नाम कैसे ठीक करूँ\", तो ईमानदार उत्तर यह है कि सुधार आवेदन से शुरू होता है, लॉगिन से नहीं।"
          ),
          L(
            "Other government services, such as registration or certificates, have their own portals and accounts that are separate from Meebhoomi. Using the same password across these services is not recommended, and Meebhoomi does not need a password from you at all.",
            "पंजीकरण या प्रमाणपत्र जैसी अन्य सरकारी सेवाओं के अपने पोर्टल और खाते हैं जो Meebhoomi से अलग हैं। इन सेवाओं में एक ही पासवर्ड इस्तेमाल करने की सलाह नहीं दी जाती, और Meebhoomi को आपसे कोई पासवर्ड चाहिए ही नहीं।"
          ),
        ],
      },
      {
        heading: L("How to reach the real portal and avoid fake pages", "असली पोर्टल तक कैसे पहुँचें और नकली पेजों से कैसे बचें"),
        paragraphs: [
          L(
            "Type the address meebhoomi.ap.gov.in yourself or tap the official link from a source you trust. Check that the domain ends in .gov.in, because look-alike sites often use names such as meebhoomi-ap, meebhumi or mana-bhoomi with different endings. Search engines also show advertisements above real results, so do not assume the first result is official.",
            "पता meebhoomi.ap.gov.in खुद टाइप करें या किसी भरोसेमंद स्रोत से आधिकारिक लिंक पर टैप करें। जाँचें कि डोमेन .gov.in पर समाप्त होता है, क्योंकि नकली साइटें अक्सर अलग अंत के साथ meebhoomi-ap, meebhumi या mana-bhoomi जैसे नाम इस्तेमाल करती हैं। सर्च इंजन असली परिणामों के ऊपर विज्ञापन भी दिखाते हैं, इसलिए यह न मानें कि पहला परिणाम आधिकारिक है।"
          ),
          L(
            "meebhoomi.org is an educational guide site and not the government portal. We explain the steps and link to the official services, but we never ask for your Aadhaar number, OTP or payment, and you should not share those with any website claiming to unlock records.",
            "meebhoomi.org एक शैक्षिक गाइड साइट है, सरकारी पोर्टल नहीं। हम चरण समझाते हैं और आधिकारिक सेवाओं से लिंक करते हैं, लेकिन हम कभी आपका Aadhaar नंबर, OTP या भुगतान नहीं माँगते, और रिकॉर्ड \"अनलॉक\" करने का दावा करने वाली किसी भी वेबसाइट के साथ आपको ये साझा नहीं करने चाहिए।"
          ),
          L(
            "If the site is slow or unavailable, try again at a quieter time such as early morning, clear your browser cache, or use another browser. Maintenance windows are common on government portals and usually pass within a few hours.",
            "यदि साइट धीमी या अनुपलब्ध हो, तो सुबह जल्दी जैसे कम भीड़ के समय फिर कोशिश करें, अपना ब्राउज़र कैश साफ़ करें, या दूसरा ब्राउज़र इस्तेमाल करें। सरकारी पोर्टलों पर रखरखाव की अवधि आम है और आमतौर पर कुछ घंटों में बीत जाती है।"
          ),
        ],
      },
      {
        heading: L("Tips for using the portal smoothly", "पोर्टल को आसानी से इस्तेमाल करने के सुझाव"),
        paragraphs: [
          L(
            "Keep the revenue village name and survey number written down before you start so you can search quickly. Use a desktop or laptop for printing, because the mobile view can cut off wide tables. Save results as PDFs and note the date, since records change after mutations.",
            "शुरू करने से पहले राजस्व गाँव का नाम और सर्वे नंबर लिख लें ताकि जल्दी खोज सकें। प्रिंट के लिए डेस्कटॉप या लैपटॉप इस्तेमाल करें, क्योंकि मोबाइल दृश्य चौड़ी तालिकाओं को काट सकता है। परिणाम PDF के रूप में सेव करें और तारीख नोट करें, क्योंकि म्यूटेशन के बाद रिकॉर्ड बदलते हैं।"
          ),
          L(
            "If you want a phone-friendly route, our App guide explains the official mobile options, while the 1-B and Adangal pages explain what each record means. Questions about this guide can be sent to support@meebhoomi.org.",
            "यदि आप फ़ोन के अनुकूल रास्ता चाहते हैं, तो हमारी ऐप गाइड आधिकारिक मोबाइल विकल्प समझाती है, जबकि 1-B और Adangal पन्ने बताते हैं कि हर रिकॉर्ड का क्या मतलब है। इस गाइड से जुड़े प्रश्न support@meebhoomi.org पर भेजे जा सकते हैं।"
          ),
        ],
      },
    ],
    faqs: [
      {
        q: L("Is there a Meebhoomi login for citizens?", "क्या नागरिकों के लिए Meebhoomi लॉगिन है?"),
        a: L(
          "The public land record searches do not require a citizen login. Accounts exist for authorised officials who manage records, and they are not issued to the general public.",
          "सार्वजनिक भूमि रिकॉर्ड खोजों के लिए नागरिक लॉगिन की आवश्यकता नहीं होती। खाते उन अधिकृत अधिकारियों के लिए हैं जो रिकॉर्ड का प्रबंधन करते हैं, और ये आम जनता को जारी नहीं किए जाते।"
        ),
      },
      {
        q: L("What is the official Meebhoomi AP website?", "Meebhoomi AP की आधिकारिक वेबसाइट कौन-सी है?"),
        a: L(
          "The official portal is https://meebhoomi.ap.gov.in/. Always check the .gov.in ending in the address bar before entering any detail.",
          "आधिकारिक पोर्टल https://meebhoomi.ap.gov.in/ है। कोई भी विवरण दर्ज करने से पहले एड्रेस बार में .gov.in अंत ज़रूर जाँचें।"
        ),
      },
      {
        q: L("Why does the portal sometimes not open?", "पोर्टल कभी-कभी क्यों नहीं खुलता?"),
        a: L(
          "Government portals can slow down during heavy traffic or maintenance. Retry later, switch browsers or clear the cache. Do not use unofficial mirrors.",
          "भारी ट्रैफ़िक या रखरखाव के दौरान सरकारी पोर्टल धीमे हो सकते हैं। बाद में फिर कोशिश करें, ब्राउज़र बदलें या कैश साफ़ करें। अनधिकृत मिरर साइटों का उपयोग न करें।"
        ),
      },
      {
        q: L("Is meebhoomi.org the official portal?", "क्या meebhoomi.org आधिकारिक पोर्टल है?"),
        a: L(
          "No. meebhoomi.org is an independent guide with no government affiliation. Use it to learn the steps, then open the official portal to view records.",
          "नहीं। meebhoomi.org एक स्वतंत्र गाइड है जिसका सरकार से कोई संबंध नहीं। चरण सीखने के लिए इसका उपयोग करें, फिर रिकॉर्ड देखने के लिए आधिकारिक पोर्टल खोलें।"
        ),
      },
    ],
  },
  {
    slug: "meebhoomi-aadhaar-linking-epassbook",
    title: L("Meebhoomi Aadhaar Linking and e-Passbook: What They Do and How to Check Status", "Meebhoomi Aadhaar लिंकिंग और E-Passbook: ये क्या करते हैं और स्थिति कैसे जाँचें"),
    excerpt: L(
      "Understand why land records in Andhra Pradesh are linked with Aadhaar, how to check seeding status and what the e-passbook (digital pattadar passbook) is meant for.",
      "जानें कि आंध्र प्रदेश में भूमि रिकॉर्ड Aadhaar से क्यों जोड़े जाते हैं, सीडिंग स्थिति कैसे जाँचें और E-Passbook (डिजिटल पट्टादार पासबुक) किसलिए है।"
    ),
    description: L(
      "A clear guide to Meebhoomi Aadhaar linking and e-passbook: why linking matters, how to check your Aadhaar seeding status, what to do if it is missing and how the digital passbook relates to your 1-B.",
      "Meebhoomi Aadhaar लिंकिंग और E-Passbook की स्पष्ट गाइड: लिंकिंग क्यों मायने रखती है, अपनी Aadhaar सीडिंग स्थिति कैसे जाँचें, गायब होने पर क्या करें और डिजिटल पासबुक आपके 1-B से कैसे जुड़ी है।"
    ),
    image: "/adhaar-linking-status-check.webp",
    imageAlt: L(
      "Meebhoomi Aadhaar linking status check page where users select district, mandal and village",
      "Meebhoomi Aadhaar लिंकिंग स्थिति जाँच का पेज, जहाँ उपयोगकर्ता ज़िला, मंडल और गाँव चुनते हैं"
    ),
    published: "2026-11-11",
    updated: "2026-11-25",
    readMinutes: 8,
    keywords: [
      "meebhoomi aadhaar link",
      "meebhoomi e passbook",
      "aadhaar seeding status andhra pradesh",
      "ap land aadhaar linking",
    ],
    sections: [
      {
        heading: L("Why land records are linked with Aadhaar", "भूमि रिकॉर्ड Aadhaar से क्यों जोड़े जाते हैं"),
        paragraphs: [
          L(
            "Land records in Andhra Pradesh historically carried owner names that were typed in different spellings, with common names repeated across a village. Linking each landholder's record with an Aadhaar number gives the revenue department a unique identifier, which helps reduce duplicate entries and makes it easier to match a person to the correct khata.",
            "आंध्र प्रदेश में भूमि रिकॉर्ड में ऐतिहासिक रूप से मालिकों के नाम अलग-अलग वर्तनी में दर्ज होते थे, और एक ही गाँव में आम नाम दोहराए जाते थे। हर भूमिधारक के रिकॉर्ड को Aadhaar नंबर से जोड़ने से राजस्व विभाग को एक विशिष्ट पहचानकर्ता मिलता है, जो दोहरी प्रविष्टियाँ घटाने और किसी व्यक्ति को सही Khata से मिलाने में मदद करता है।"
          ),
          L(
            "For landowners the practical benefits show up in other places: agriculture schemes, crop insurance, farmer support payments and bank loans are easier to process when the land record and the identity record agree. Linking also helps you notice quickly if an entry belongs to the wrong person.",
            "भूस्वामियों के लिए व्यावहारिक लाभ दूसरी जगहों पर दिखते हैं: जब भूमि रिकॉर्ड और पहचान रिकॉर्ड मेल खाते हैं, तब कृषि योजनाएँ, फसल बीमा, किसान सहायता भुगतान और बैंक ऋण संसाधित करना आसान होता है। लिंकिंग से यह जल्दी पता चलने में भी मदद मिलती है कि कोई प्रविष्टि गलत व्यक्ति की है।"
          ),
          L(
            "The Aadhaar number is sensitive, and the portal's status page is built to show whether a record is linked rather than to display the number openly. Never share your full Aadhaar or OTP with a website that promises to link it for you.",
            "Aadhaar नंबर संवेदनशील है, और पोर्टल का स्थिति पेज यह दिखाने के लिए बनाया गया है कि रिकॉर्ड जुड़ा है या नहीं, न कि नंबर को खुले में दिखाने के लिए। इसे आपके लिए लिंक करने का वादा करने वाली किसी वेबसाइट के साथ कभी अपना पूरा Aadhaar या OTP साझा न करें।"
          ),
        ],
      },
      {
        heading: L("How to check Aadhaar linking status", "Aadhaar लिंकिंग स्थिति कैसे जाँचें"),
        paragraphs: [
          L(
            "Start on the official portal at https://meebhoomi.ap.gov.in/ and look for the Aadhaar linking or seeding status option in the services menu. The page asks for the district, mandal and village, and then lets you search using details such as survey number or khata number, depending on what the screen offers at that time.",
            "https://meebhoomi.ap.gov.in/ पर आधिकारिक पोर्टल से शुरू करें और सेवा मेनू में Aadhaar लिंकिंग या सीडिंग स्थिति का विकल्प ढूँढें। पेज ज़िला, मंडल और गाँव पूछता है, और फिर उस समय स्क्रीन जो देती है उसके अनुसार सर्वे नंबर या Khata नंबर जैसे विवरण से खोजने देता है।"
          ),
          L(
            "The result tells you whether the Aadhaar entry has been seeded against the khata. If you see a status that indicates it has been linked, you do not need to take further action. If it shows as not seeded, make a note of the khata and survey number so that you can raise it with the village revenue staff.",
            "परिणाम बताता है कि Aadhaar प्रविष्टि Khata के विरुद्ध सीड की गई है या नहीं। यदि ऐसी स्थिति दिखे जो बताए कि यह जुड़ चुकी है, तो आगे कुछ करने की ज़रूरत नहीं। यदि यह सीड नहीं दिखे, तो Khata और सर्वे नंबर नोट कर लें ताकि आप इसे ग्राम राजस्व कर्मचारियों के पास उठा सकें।"
          ),
          L(
            "You can also print or save the page to keep proof of what the status was on a given date. This is useful if a scheme application is rejected and you need to explain what you checked.",
            "आप पेज को प्रिंट या सेव भी कर सकते हैं ताकि किसी तारीख को स्थिति क्या थी, इसका प्रमाण रहे। यदि योजना का आवेदन अस्वीकृत हो जाए और आपको समझाना पड़े कि आपने क्या जाँचा था, तो यह उपयोगी होता है।"
          ),
        ],
      },
      {
        heading: L("What to do if Aadhaar is not linked or is wrong", "यदि Aadhaar जुड़ा नहीं है या गलत है तो क्या करें"),
        paragraphs: [
          L(
            "The public status page does not let you edit records. Linking or correcting an Aadhaar entry is handled by revenue officials, usually through the Village Revenue Officer or the mandal office, sometimes via a MeeSeva application. Carry your Aadhaar card, the passbook or 1-B copy and a recent land tax receipt.",
            "सार्वजनिक स्थिति पेज आपको रिकॉर्ड संपादित नहीं करने देता। Aadhaar प्रविष्टि को जोड़ना या सुधारना राजस्व अधिकारी करते हैं, आमतौर पर ग्राम राजस्व अधिकारी या मंडल कार्यालय के माध्यम से, कभी-कभी MeeSeva आवेदन के ज़रिए। अपना Aadhaar कार्ड, पासबुक या 1-B की प्रति और हाल की भूमि कर रसीद साथ रखें।"
          ),
          L(
            "Make sure the name on your Aadhaar matches the name in the land record as closely as possible. When spellings differ, officials may ask for a supporting document or may update the record first. Be patient, keep the acknowledgement number and follow up after the period given.",
            "सुनिश्चित करें कि आपके Aadhaar पर नाम भूमि रिकॉर्ड के नाम से यथासंभव मेल खाता हो। जब वर्तनी अलग हो, तो अधिकारी सहायक दस्तावेज़ माँग सकते हैं या पहले रिकॉर्ड अपडेट कर सकते हैं। धैर्य रखें, पावती संख्या सँभालकर रखें और बताई गई अवधि के बाद फ़ॉलो-अप करें।"
          ),
          L(
            "Beware of agents who charge to \"fast-track\" linking. The official process is a routine administrative step, and you should pay only the standard fee, if any, shown by the government office.",
            "उन एजेंटों से सावधान रहें जो लिंकिंग को \"जल्दी करवाने\" के लिए पैसे लेते हैं। आधिकारिक प्रक्रिया एक सामान्य प्रशासनिक चरण है, और आपको केवल सरकारी कार्यालय द्वारा बताया गया मानक शुल्क, यदि कोई हो, ही देना चाहिए।"
          ),
        ],
      },
      {
        heading: L("What the e-passbook is and how it fits in", "E-Passbook क्या है और यह कहाँ फ़िट बैठता है"),
        paragraphs: [
          L(
            "The e-passbook is the digital version of the pattadar passbook, the booklet that has traditionally summarised a landholder's survey numbers and extent. It is generated from the same land record database used by the 1-B, which means the digital entry should agree with the Record of Rights.",
            "E-Passbook पट्टादार पासबुक का डिजिटल संस्करण है, वह पुस्तिका जो परंपरागत रूप से भूमिधारक के सर्वे नंबरों और रकबे का सार रखती आई है। यह उसी भूमि रिकॉर्ड डेटाबेस से बनता है जो 1-B में उपयोग होता है, इसलिए डिजिटल प्रविष्टि अधिकार अभिलेख से मेल खानी चाहिए।"
          ),
          L(
            "Having a digital copy is handy when you need to share land details for a loan or scheme without carrying the original booklet. It also makes it easier to spot mismatches early, because you can compare the passbook, the 1-B and the Adangal in minutes.",
            "जब आपको मूल पुस्तिका साथ रखे बिना ऋण या योजना के लिए भूमि विवरण साझा करना हो, तो डिजिटल प्रति काम आती है। इससे गड़बड़ियाँ जल्दी पकड़ना भी आसान होता है, क्योंकि आप पासबुक, 1-B और Adangal का मिनटों में मिलान कर सकते हैं।"
          ),
          L(
            "The e-passbook is a convenience document and does not replace the registered title deed. If you are buying or selling, still check the registered documents and the encumbrance history through the Registration department.",
            "E-Passbook एक सुविधा-दस्तावेज़ है और पंजीकृत स्वामित्व-पत्र की जगह नहीं लेता। यदि आप खरीद या बिक्री कर रहे हैं, तब भी पंजीकरण विभाग के माध्यम से पंजीकृत दस्तावेज़ों और भार-मुक्ति इतिहास की जाँच करें।"
          ),
        ],
      },
      {
        heading: L("A simple routine for landowners", "भूस्वामियों के लिए एक सरल दिनचर्या"),
        paragraphs: [
          L(
            "Once a year, usually before the crop season, open the 1-B and Adangal for your survey numbers, confirm the Aadhaar status and compare your passbook. If anything differs, raise it early because corrections move faster when there is a single, simple discrepancy and the paperwork is fresh.",
            "साल में एक बार, आमतौर पर फसल के मौसम से पहले, अपने सर्वे नंबरों के लिए 1-B और Adangal खोलें, Aadhaar स्थिति की पुष्टि करें और अपनी पासबुक से मिलान करें। यदि कुछ अलग हो, तो जल्दी उठाएँ, क्योंकि जब एक ही सरल विसंगति हो और कागज़ात ताज़ा हों तो सुधार तेज़ी से आगे बढ़ते हैं।"
          ),
          L(
            "Our 1-B and Adangal guides on meebhoomi.org explain how to read those two records, and you can write to support@meebhoomi.org with questions about the guide. We are not affiliated with the Andhra Pradesh Government and cannot access or change your record.",
            "meebhoomi.org पर हमारी 1-B और Adangal गाइड इन दोनों रिकॉर्डों को पढ़ना समझाती हैं, और आप गाइड के बारे में प्रश्नों के साथ support@meebhoomi.org पर लिख सकते हैं। हमारा आंध्र प्रदेश सरकार से कोई संबंध नहीं है और हम आपका रिकॉर्ड न देख सकते हैं न बदल सकते हैं।"
          ),
        ],
      },
    ],
    faqs: [
      {
        q: L("Is Aadhaar linking with land records mandatory?", "क्या भूमि रिकॉर्ड के साथ Aadhaar लिंकिंग अनिवार्य है?"),
        a: L(
          "Rules and deadlines can change by scheme and by department, so check the current instruction at your village or mandal revenue office. Linking is widely used to verify identity for land-related schemes.",
          "नियम और समय-सीमाएँ योजना और विभाग के अनुसार बदल सकती हैं, इसलिए अपने ग्राम या मंडल राजस्व कार्यालय में वर्तमान निर्देश जाँचें। भूमि-संबंधी योजनाओं के लिए पहचान सत्यापित करने में लिंकिंग का व्यापक रूप से उपयोग होता है।"
        ),
      },
      {
        q: L("Can I link Aadhaar myself on the portal?", "क्या मैं पोर्टल पर खुद Aadhaar लिंक कर सकता हूँ?"),
        a: L(
          "The public pages are mainly for checking status. Linking or correction is performed by revenue officials after you submit the required documents.",
          "सार्वजनिक पन्ने मुख्यतः स्थिति जाँचने के लिए हैं। आवश्यक दस्तावेज़ जमा करने के बाद लिंकिंग या सुधार राजस्व अधिकारी करते हैं।"
        ),
      },
      {
        q: L("Is the e-passbook the same as the 1-B?", "क्या E-Passbook और 1-B एक ही हैं?"),
        a: L(
          "They come from the same land record data but serve different purposes. The 1-B is the Record of Rights, while the passbook is a holder-wise summary of land owned.",
          "ये एक ही भूमि रिकॉर्ड डेटा से आते हैं पर इनके उद्देश्य अलग हैं। 1-B अधिकार अभिलेख है, जबकि पासबुक स्वामित्व वाली भूमि का धारक-वार सार है।"
        ),
      },
      {
        q: L("Is it safe to share my Aadhaar number to check status?", "क्या स्थिति जाँचने के लिए अपना Aadhaar नंबर साझा करना सुरक्षित है?"),
        a: L(
          "Use only the official portal and offices. Do not give your Aadhaar number, OTP or biometric details to unofficial websites or to agents you do not know.",
          "केवल आधिकारिक पोर्टल और कार्यालयों का उपयोग करें। अपना Aadhaar नंबर, OTP या बायोमेट्रिक विवरण अनधिकृत वेबसाइटों या अनजान एजेंटों को न दें।"
        ),
      },
    ],
  },
  {
    slug: "meebhoomi-rofr-land-dispute",
    title: L("Meebhoomi ROFR and Land Dispute Check: Reading Forest Rights and Village Flags", "Meebhoomi ROFR और भूमि विवाद जाँच: वन अधिकार और ग्राम चिह्न पढ़ना"),
    excerpt: L(
      "What ROFR (Record of Forest Rights) means on Meebhoomi, how the village land dispute information works and what steps to take if your survey number is flagged.",
      "Meebhoomi पर ROFR (वन अधिकार अभिलेख) का क्या अर्थ है, ग्राम भूमि विवाद की जानकारी कैसे काम करती है और आपका सर्वे नंबर चिह्नित हो तो कौन-से कदम उठाएँ।"
    ),
    description: L(
      "Understand Meebhoomi ROFR and the land dispute check in Andhra Pradesh: what each tool shows, how to use village maps with it, what a flag means and where to go for resolution.",
      "आंध्र प्रदेश में Meebhoomi ROFR और भूमि विवाद जाँच को समझें: हर उपकरण क्या दिखाता है, इसके साथ ग्राम मानचित्र कैसे इस्तेमाल करें, चिह्न का क्या अर्थ है और समाधान के लिए कहाँ जाएँ।"
    ),
    image: "/Village-Maps-View.webp",
    imageAlt: L(
      "Village map view on the Meebhoomi portal showing survey number boundaries used when checking land disputes",
      "Meebhoomi पोर्टल पर ग्राम मानचित्र दृश्य, जिसमें भूमि विवाद जाँचते समय उपयोग होने वाली सर्वे नंबर की सीमाएँ दिख रही हैं"
    ),
    published: "2026-11-14",
    updated: "2026-11-28",
    readMinutes: 9,
    keywords: [
      "meebhoomi rofr",
      "meebhoomi land dispute",
      "ap land dispute check online",
      "record of forest rights andhra pradesh",
    ],
    sections: [
      {
        heading: L("What ROFR means and who needs it", "ROFR का क्या अर्थ है और इसकी किसे ज़रूरत है"),
        paragraphs: [
          L(
            "ROFR stands for Record of Forest Rights. It is connected to rights recognised under the Forest Rights Act, which covers individuals and communities who have lived in and depended on forest land, especially in tribal and forest-fringe areas of Andhra Pradesh. Where such rights are recognised, the details are recorded so that the holder has an official reference.",
            "ROFR का अर्थ है वन अधिकार अभिलेख (Record of Forest Rights)। यह वन अधिकार अधिनियम के तहत मान्य अधिकारों से जुड़ा है, जो उन व्यक्तियों और समुदायों को कवर करता है जो वन भूमि में रहे हैं और उस पर निर्भर रहे हैं, खासकर आंध्र प्रदेश के आदिवासी और वन-सीमांत क्षेत्रों में। जहाँ ऐसे अधिकार मान्य किए जाते हैं, वहाँ विवरण दर्ज किए जाते हैं ताकि धारक के पास एक आधिकारिक संदर्भ रहे।"
          ),
          L(
            "If your family farms land that was recognised under forest rights, your documents may not look like an ordinary 1-B entry. The Meebhoomi portal includes a ROFR service so that people can look up these entries by location rather than visiting the office first, which is especially helpful for residents of remote villages.",
            "यदि आपका परिवार ऐसी भूमि पर खेती करता है जो वन अधिकारों के तहत मान्य की गई थी, तो आपके दस्तावेज़ सामान्य 1-B प्रविष्टि जैसे नहीं दिख सकते। Meebhoomi पोर्टल में ROFR सेवा शामिल है ताकि लोग पहले कार्यालय जाए बिना स्थान के आधार पर ये प्रविष्टियाँ देख सकें, जो दूरदराज़ के गाँवों के निवासियों के लिए विशेष रूप से मददगार है।"
          ),
          L(
            "If your land is a normal revenue patta land, ROFR is not relevant to you and the 1-B and Adangal are the records to read. This distinction avoids confusion when someone sees a ROFR menu item and wonders whether it applies to them.",
            "यदि आपकी भूमि सामान्य राजस्व पट्टा भूमि है, तो ROFR आपके लिए प्रासंगिक नहीं है और पढ़ने के लिए रिकॉर्ड 1-B और Adangal हैं। यह अंतर तब भ्रम से बचाता है जब कोई ROFR मेनू आइटम देखकर सोचता है कि क्या यह उस पर लागू होता है।"
          ),
        ],
      },
      {
        heading: L("How to look up ROFR details", "ROFR का विवरण कैसे खोजें"),
        paragraphs: [
          L(
            "Open the official portal at https://meebhoomi.ap.gov.in/ and find the ROFR option in the services list. As with other searches, you select the district, mandal and village and then follow the search choices shown on screen, which can include the holder's details or a survey reference.",
            "https://meebhoomi.ap.gov.in/ पर आधिकारिक पोर्टल खोलें और सेवा सूची में ROFR विकल्प ढूँढें। अन्य खोजों की तरह, आप ज़िला, मंडल और गाँव चुनते हैं और फिर स्क्रीन पर दिखाए खोज विकल्पों का पालन करते हैं, जिनमें धारक का विवरण या सर्वे संदर्भ शामिल हो सकता है।"
          ),
          L(
            "Read the result carefully for the holder's name, the recognised extent and any reference numbers. Save a copy because these details may be asked for when applying for benefits connected to the land. If the entry cannot be found, do not assume the right does not exist; ask the mandal tribal welfare or revenue office whether the record has been digitised yet.",
            "परिणाम में धारक का नाम, मान्य रकबा और कोई भी संदर्भ संख्या ध्यान से पढ़ें। एक प्रति सेव करें क्योंकि भूमि से जुड़े लाभों के लिए आवेदन करते समय ये विवरण माँगे जा सकते हैं। यदि प्रविष्टि न मिले, तो यह न मान लें कि अधिकार मौजूद नहीं है; मंडल आदिवासी कल्याण या राजस्व कार्यालय से पूछें कि क्या रिकॉर्ड अभी डिजिटल हुआ है।"
          ),
        ],
      },
      {
        heading: L("What the land dispute information shows", "भूमि विवाद की जानकारी क्या दिखाती है"),
        paragraphs: [
          L(
            "Land disputes are conflicts about ownership, boundary, possession or inheritance. Meebhoomi provides a way to view survey numbers that have been marked as disputed in the revenue records, so that buyers, bankers and neighbours can learn that a plot carries a caution before making decisions.",
            "भूमि विवाद स्वामित्व, सीमा, कब्ज़े या उत्तराधिकार को लेकर टकराव होते हैं। Meebhoomi राजस्व रिकॉर्ड में विवादित चिह्नित सर्वे नंबर देखने का तरीका देता है, ताकि खरीदार, बैंकर और पड़ोसी निर्णय लेने से पहले जान सकें कि भूखंड पर सावधानी का चिह्न है।"
          ),
          L(
            "A flag is an administrative note. It does not say who is right, and it is not a court judgment. Some flags are added because a case is pending, others because an application is under inquiry by the tahsildar. The absence of a flag also does not guarantee a plot is free of conflict, since disputes may be pending in a civil court without an entry in the village records.",
            "चिह्न एक प्रशासनिक टिप्पणी है। यह नहीं बताता कि कौन सही है, और यह अदालती फ़ैसला नहीं है। कुछ चिह्न इसलिए जोड़े जाते हैं कि कोई मामला लंबित है, कुछ इसलिए कि तहसीलदार के पास कोई आवेदन जाँच में है। चिह्न का न होना भी यह गारंटी नहीं देता कि भूखंड विवाद-मुक्त है, क्योंकि ग्राम रिकॉर्ड में प्रविष्टि के बिना भी दीवानी अदालत में विवाद लंबित हो सकते हैं।"
          ),
          L(
            "Because the information is only as current as the data entered, treat it as an early warning and follow up with the mandal office when something looks relevant to a land transaction.",
            "क्योंकि जानकारी उतनी ही ताज़ा है जितना दर्ज किया गया डेटा, इसे शुरुआती चेतावनी मानें और जब कुछ भूमि लेन-देन के लिए प्रासंगिक लगे तो मंडल कार्यालय से संपर्क करें।"
          ),
        ],
      },
      {
        heading: L("Using village maps together with the dispute check", "विवाद जाँच के साथ ग्राम मानचित्रों का उपयोग"),
        paragraphs: [
          L(
            "Many boundary disputes come from the difference between what a person thinks the boundary is and what the survey sketch shows. The village map and the FMB sketch on Meebhoomi show the survey number outlines and neighbouring numbers, so you can compare them against what is on the ground.",
            "कई सीमा विवाद इस अंतर से आते हैं कि व्यक्ति सीमा को क्या समझता है और सर्वे स्केच क्या दिखाता है। Meebhoomi पर ग्राम मानचित्र और FMB स्केच सर्वे नंबरों की रूपरेखा और पड़ोसी नंबर दिखाते हैं, ताकि आप उनकी तुलना ज़मीन पर जो है उससे कर सकें।"
          ),
          L(
            "Open the village map for your village, locate the survey number and note the adjacent survey numbers. If a neighbour's survey number is flagged or the shapes differ from what you expect, a joint measurement by the mandal surveyor can settle the question. A paper trail of such measurements is far stronger than verbal agreement.",
            "अपने गाँव का ग्राम मानचित्र खोलें, सर्वे नंबर ढूँढें और आसपास के सर्वे नंबर नोट करें। यदि किसी पड़ोसी का सर्वे नंबर चिह्नित हो या आकार आपकी अपेक्षा से अलग हों, तो मंडल सर्वेयर द्वारा संयुक्त माप प्रश्न का निपटारा कर सकती है। ऐसी मापों का लिखित रिकॉर्ड मौखिक सहमति से कहीं अधिक मज़बूत होता है।"
          ),
          L(
            "The maps are reference views and not legal survey documents by themselves; use them to prepare for a formal measurement, not to replace it.",
            "मानचित्र संदर्भ दृश्य हैं, अपने आप में कानूनी सर्वे दस्तावेज़ नहीं; इनका उपयोग औपचारिक माप की तैयारी के लिए करें, उसकी जगह लेने के लिए नहीं।"
          ),
        ],
      },
      {
        heading: L("If your survey number is flagged", "यदि आपका सर्वे नंबर चिह्नित है"),
        paragraphs: [
          L(
            "First read the record to learn which survey number and which entry is affected. Collect your registered deed, the 1-B, the Adangal and any receipts, then ask the Village Revenue Officer or mandal revenue office what the flag relates to. Ask for written acknowledgements of anything you submit.",
            "पहले रिकॉर्ड पढ़कर जानें कि कौन-सा सर्वे नंबर और कौन-सी प्रविष्टि प्रभावित है। अपना पंजीकृत डीड, 1-B, Adangal और कोई भी रसीदें इकट्ठा करें, फिर ग्राम राजस्व अधिकारी या मंडल राजस्व कार्यालय से पूछें कि चिह्न किससे संबंधित है। आप जो कुछ भी जमा करें उसकी लिखित पावती माँगें।"
          ),
          L(
            "Revenue disputes are generally handled through the tahsildar and higher revenue authorities, while questions of title can be decided by a civil court. An experienced local lawyer can tell you which route fits your case. Avoid paying intermediaries who promise to remove a flag without a proper order.",
            "राजस्व विवाद आमतौर पर तहसीलदार और उच्च राजस्व प्राधिकारियों द्वारा निपटाए जाते हैं, जबकि स्वामित्व के प्रश्न का फ़ैसला दीवानी अदालत कर सकती है। एक अनुभवी स्थानीय वकील बता सकता है कि आपके मामले में कौन-सा रास्ता उपयुक्त है। उन बिचौलियों को भुगतान करने से बचें जो उचित आदेश के बिना चिह्न हटाने का वादा करते हैं।"
          ),
          L(
            "Meebhoomi.org explains how the portal works but does not provide legal advice or resolve disputes. Questions about the guide can go to support@meebhoomi.org, and for the records themselves always rely on the official portal and offices.",
            "Meebhoomi.org समझाता है कि पोर्टल कैसे काम करता है, पर कानूनी सलाह नहीं देता और विवाद नहीं सुलझाता। गाइड के प्रश्न support@meebhoomi.org पर भेजे जा सकते हैं, और रिकॉर्ड के लिए हमेशा आधिकारिक पोर्टल और कार्यालयों पर भरोसा करें।"
          ),
        ],
      },
    ],
    faqs: [
      {
        q: L("What does ROFR stand for on Meebhoomi?", "Meebhoomi पर ROFR का क्या अर्थ है?"),
        a: L(
          "ROFR means Record of Forest Rights. It lists rights recognised under the Forest Rights Act for eligible individuals and communities.",
          "ROFR का अर्थ है वन अधिकार अभिलेख। यह पात्र व्यक्तियों और समुदायों के लिए वन अधिकार अधिनियम के तहत मान्य अधिकारों को सूचीबद्ध करता है।"
        ),
      },
      {
        q: L("Does a dispute flag mean I cannot sell or buy land?", "क्या विवाद चिह्न का मतलब है कि मैं ज़मीन बेच या खरीद नहीं सकता?"),
        a: L(
          "A flag is a caution, not a legal ban. Registration and transfer depend on the facts and on any court or revenue orders, so get professional advice before proceeding.",
          "चिह्न एक सावधानी है, कानूनी प्रतिबंध नहीं। पंजीकरण और हस्तांतरण तथ्यों और किसी भी अदालती या राजस्व आदेश पर निर्भर करते हैं, इसलिए आगे बढ़ने से पहले पेशेवर सलाह लें।"
        ),
      },
      {
        q: L("Can I remove a dispute flag myself?", "क्या मैं विवाद चिह्न खुद हटा सकता हूँ?"),
        a: L(
          "No. Flags are entered and cleared by authorised revenue officials after an inquiry or an order. Apply through the mandal revenue office with supporting documents.",
          "नहीं। चिह्न अधिकृत राजस्व अधिकारी जाँच या आदेश के बाद दर्ज और हटाते हैं। सहायक दस्तावेज़ों के साथ मंडल राजस्व कार्यालय के माध्यम से आवेदन करें।"
        ),
      },
      {
        q: L("Is the village map enough to settle a boundary issue?", "क्या सीमा के मुद्दे को सुलझाने के लिए ग्राम मानचित्र पर्याप्त है?"),
        a: L(
          "It is a helpful reference but not a final survey. A measurement by the mandal surveyor, recorded in writing, is what settles boundary questions.",
          "यह एक उपयोगी संदर्भ है पर अंतिम सर्वे नहीं। सीमा के प्रश्न मंडल सर्वेयर द्वारा की गई और लिखित में दर्ज माप से ही सुलझते हैं।"
        ),
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** Return Hindi copy for `hi*` locales, otherwise English. */
export function blogCopy<T extends BlogLocaleCopy>(
  copy: T,
  locale?: string
): string {
  return locale?.startsWith('hi') ? copy.hi : copy.en;
}
