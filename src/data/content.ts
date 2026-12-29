import type {
  AshramItem,
  BiographyChapter,
  LeelaItem,
  LiteratureItem,
  TeachingItem,
} from '../types';

export const FACEBOOK_PAGE_URL = 'https://www.facebook.com/share/1EtJ8Dwup8/';

export const MEDIA = {
  heroKainchi: '/src/assets/images/hero_kainchi_valley_1798560596614.jpg',
  narmadaTapasya: '/src/assets/images/chapter_narmada_tapasya_1798560597459.jpg',
  vintageTrain: '/src/assets/images/chapter_vintage_train_1798560597927.jpg',
  vrindavanCourtyard: '/src/assets/images/chapter_vrindavan_courtyard_1798560597038.jpg',
  sacredBlanket: '/src/assets/images/leela_sacred_blanket_1798560596985.jpg',
} as const;

export const UI_COPY = {
  brand: 'DevotionGod',
  nav: {
    biography: { en: 'Biography', hi: 'जीवन चरित्र' },
    teachings: { en: 'Teachings', hi: 'उपदेश' },
    leelas: { en: 'Leelas', hi: 'दिव्य लीलाएँ' },
    ashrams: { en: 'Ashrams', hi: 'आश्रम' },
    literature: { en: 'Literature', hi: 'साहित्य' },
    followPage: { en: 'Follow Page', hi: 'पेज से जुड़ें' },
  },
  hero: {
    kicker: {
      en: 'Sacred Biography & Lineage · DevotionGod Archive',
      hi: 'पावन जीवन चरित्र एवं परंपरा · DevotionGod अभिलेखागार',
    },
    title: {
      en: 'Param Pujya Shri Neem Karoli Baba',
      hi: 'परम पूज्य श्री नीम करोली बाबा महाराज जी',
    },
    subtitle: {
      en: 'Love everyone, serve everyone, feed everyone, remember God. Sab Ek — All is One.',
      hi: 'सबसे प्रेम करो, सबकी सेवा करो, सबको भोजन कराओ, भगवान को याद रखो। सब एक हैं।',
    },
    intro: {
      en: 'An independent bilingual archive chronicling the life, intense tapasya, quiet simplicity, eyewitness leelas, and enduring sanctuaries of Maharaj-ji — lovingly gathered for seekers around the world.',
      hi: 'महाराज जी के पावन जीवन, कठिन तपस्या, अद्भुत सरलता, प्रत्यक्ष लीलाओं और दिव्य आश्रमों का एक स्वतंत्र द्विभाषी संग्रह — विश्व भर के जिज्ञासुओं एवं भक्तों के लिए।',
    },
    readBio: { en: 'Read the Biography', hi: 'जीवन चरित्र पढ़ें' },
    exploreTeachings: { en: 'Core Teachings', hi: 'मुख्य उपदेश' },
    heroCaption: {
      en: 'Fig. 1 — Morning mist rising above a quiet Himalayan valley shrine inspired by Kainchi Dham, Uttarakhand.',
      hi: 'चित्र १ — कैंची धाम, उत्तराखंड की शांत हिमालयी घाटी में प्रातःकालीन कोहरे और मंदिर का दृश्य।',
    },
    ribbon: [
      { label: { en: 'Lineage', hi: 'कालखंड' }, value: { en: 'c. 1900 – 1973', hi: 'लगभग १९०० – १९७३' } },
      { label: { en: 'Birthplace', hi: 'जन्मभूमि' }, value: { en: 'Akbarpur, Uttar Pradesh', hi: 'अकबरपुर, उत्तर प्रदेश' } },
      { label: { en: 'Main Sanctuary', hi: 'प्रमुख धाम' }, value: { en: 'Kainchi Dham, Nainital', hi: 'कैंची धाम, नैनीताल' } },
      { label: { en: 'Mahasamadhi', hi: 'महासमाधि' }, value: { en: 'Vrindavan · Sep 11, 1973', hi: 'वृंदावन · ११ सितंबर १९७३' } },
    ],
  },
  chaptersHeader: {
    kicker: { en: 'Sacred Chronicle · Seven Chapters', hi: 'पावन जीवन गाथा · सात अध्याय' },
    title: { en: 'The Life Journey of Maharaj-ji', hi: 'महाराज जी की जीवन यात्रा' },
    saved: { en: 'Bookmarked', hi: 'सहेजा गया' },
    bookmark: { en: 'Bookmark', hi: 'सहेजें' },
    textSize: { en: 'Reading Size', hi: 'अक्षर आकार' },
  },
  pillars: {
    kicker: { en: 'Four Eternal Foundations', hi: 'चार शाश्वत आधार' },
    title: { en: 'The Simple Path of Bhakti', hi: 'भक्ति का सरल मार्ग' },
    items: [
      {
        num: '01',
        title: { en: 'Love Everyone', hi: 'सबसे प्रेम करो' },
        body: {
          en: 'Unconditional love sees no distinction between saint and sinner, rich and poor, familiar and stranger.',
          hi: 'निःस्वार्थ प्रेम संत और साधारण, धनी और निर्धन, अपने और पराये में कोई भेद नहीं देखता।',
        },
      },
      {
        num: '02',
        title: { en: 'Serve Everyone', hi: 'सबकी सेवा करो' },
        body: {
          en: 'Selfless service melts the ego quietly, transforming ordinary daily duties into living prayer.',
          hi: 'निष्काम सेवा अहंकार को शांत रूप से मिटाकर दैनिक कार्यों को जीवंत प्रार्थना में बदल देती है।',
        },
      },
      {
        num: '03',
        title: { en: 'Feed Everyone', hi: 'सबको भोजन कराओ' },
        body: {
          en: 'Maharaj-ji called food prasad — to nourish another body with warmth is to worship the Divine directly.',
          hi: 'महाराज जी भोजन को प्रसाद मानते थे — किसी भूखे को प्रेमपूर्वक भोजन कराना साक्षात ईश्वर की पूजा है।',
        },
      },
      {
        num: '04',
        title: { en: 'Remember God', hi: 'भगवान को याद रखो' },
        body: {
          en: 'Keep the Name gently in the heart amidst work, travel, joy, and sorrow. Remembrance is the steady anchor.',
          hi: 'कर्म, यात्रा, सुख और दुःख के मध्य हृदय में निरंतर प्रभु का नाम स्मरण ही सबसे सुदृढ़ आधार है।',
        },
      },
    ],
  },
  teachingsSection: {
    kicker: { en: 'Selected Words & Counsel', hi: 'अमृत वचन एवं मार्गदर्शन' },
    title: { en: 'Reflections on Love & Remembrance', hi: 'प्रेम और स्मरण पर चिंतन' },
    copy: { en: 'Copy quote', hi: 'कॉपी करें' },
    copied: { en: 'Copied', hi: 'कॉपी हुआ' },
    save: { en: 'Save', hi: 'सहेजें' },
    saved: { en: 'Saved', hi: 'सहेजा गया' },
    prev: { en: 'Previous', hi: 'पिछला' },
    next: { en: 'Next', hi: 'अगला' },
  },
  leelasSection: {
    kicker: { en: 'Eyewitness Chronicles', hi: 'प्रत्यक्षदर्शी विवरण' },
    title: { en: 'Divine Leelas & Stories of Grace', hi: 'दिव्य लीलाएँ और कृपा कथाएँ' },
    subtitle: {
      en: 'Recounted in memoirs by devotees, scholars, and villagers who walked beside Maharaj-ji across northern India.',
      hi: 'उन भक्तों, विद्वानों और ग्रामवासियों द्वारा संकलित संस्मरण जो उत्तर भारत में महाराज जी के सानिध्य में रहे।',
    },
    readFull: { en: 'Read full account', hi: 'पूर्ण कथा पढ़ें' },
  },
  ashramsSection: {
    kicker: { en: 'Pilgrimage Index', hi: 'तीर्थ एवं आश्रम निर्देशिका' },
    title: { en: 'Sacred Sanctuaries & Ashrams', hi: 'पावन धाम एवं आश्रम' },
    subtitle: {
      en: 'Simple stone courtyards, mountain river valleys, and roadside shrines kept alive by daily Ram Nam and bhandara.',
      hi: 'शांत पाषाण प्रांगण, पर्वतीय घाटियाँ और पावन मंदिर जो प्रतिदिन राम नाम और भंडारे से जीवंत हैं।',
    },
    viewGuide: { en: 'Visitor guide', hi: 'दर्शन मार्गदर्शिका' },
  },
  literatureSection: {
    kicker: { en: 'Archival Bibliography', hi: 'संदर्भ साहित्य सूची' },
    title: { en: 'Sacred Literature & Memoirs', hi: 'पावन साहित्य एवं संस्मरण' },
    subtitle: {
      en: 'Classic primary biographies and firsthand accounts preserved by longtime devotees in Hindi and English.',
      hi: 'हिंदी और अंग्रेज़ी में वरिष्ठ भक्तों द्वारा रचित प्रामाणिक जीवनियाँ और प्रत्यक्ष संस्मरण।',
    },
  },
  communitySection: {
    kicker: { en: 'DevotionGod Community', hi: 'DevotionGod समुदाय' },
    title: { en: 'Continue the Reflection With Us', hi: 'हमारे साथ भक्ति यात्रा जारी रखें' },
    body: {
      en: 'DevotionGod shares daily devotional stories, quiet teachings, and archival reflections on Facebook. Join our community page to read, share, and walk in remembrance together.',
      hi: 'DevotionGod फेसबुक पर प्रतिदिन भक्ति कथाएँ, अनमोल वचन और आध्यात्मिक चिंतन साझा करता है। हमारे समुदाय पेज से जुड़ें और मिलकर प्रभु स्मरण में आगे बढ़ें।',
    },
    cta: { en: 'Visit DevotionGod on Facebook', hi: 'फेसबुक पर DevotionGod देखें' },
    journalTitle: { en: 'Personal Prayer & Reflection Notebook', hi: 'व्यक्तिगत प्रार्थना एवं चिंतन डायरी' },
    journalDesc: {
      en: 'Write a quiet intention, gratitude note, or thought from today’s reading. Entries are stored privately on your own device only.',
      hi: 'आज के पठन से जुड़ा कोई भाव, कृतज्ञता या प्रार्थना लिखें। आपके नोट्स केवल आपके अपने डिवाइस पर सुरक्षित रहते हैं।',
    },
    journalPlaceholder: {
      en: 'Write a reflection or remembrance…',
      hi: 'अपना चिंतन या प्रार्थना यहाँ लिखें…',
    },
    saveNote: { en: 'Save note', hi: 'नोट सहेजें' },
    emptyNotes: {
      en: 'Your private notebook is quiet. Add your first reflection above.',
      hi: 'आपकी निजी डायरी अभी खाली है। ऊपर अपना पहला भाव लिखें।',
    },
    clearNote: { en: 'Delete', hi: 'हटाएँ' },
  },
  footer: {
    disclaimer: {
      en: 'DevotionGod is an independent, devotee-led spiritual archive dedicated to preserving and sharing sacred biographies and teachings free of charge. This site is not affiliated with any official ashram trust and does not solicit or accept donations.',
      hi: 'DevotionGod एक स्वतंत्र, भक्त-संचालित आध्यात्मिक अभिलेखागार है जो पावन जीवन चरित्र एवं उपदेश निःशुल्क साझा करता है। यह वेबसाइट किसी आधिकारिक आश्रम ट्रस्ट से संबद्ध नहीं है और न ही किसी प्रकार का दान स्वीकार करती है।',
    },
    rights: {
      en: 'DevotionGod · Sab Ek — All is One',
      hi: 'DevotionGod · सब एक हैं',
    },
  },
};

export const BIOGRAPHY_CHAPTERS: BiographyChapter[] = [
  {
    id: 'akbarpur',
    number: '01',
    period: { en: 'c. 1900 – 1911', hi: 'लगभग १९०० – १९११' },
    title: { en: 'Early Life in Akbarpur', hi: 'अकबरपुर में प्रारंभिक जीवन' },
    subtitle: {
      en: 'Born Lakshmi Narayan Sharma in a devout household on the plains of Uttar Pradesh',
      hi: 'उत्तर प्रदेश के अकबरपुर ग्राम में एक धार्मिक परिवार में लक्ष्मी नारायण शर्मा के रूप में जन्म',
    },
    location: { en: 'Akbarpur, Firozabad District, UP', hi: 'अकबरपुर, फिरोज़ाबाद, उत्तर प्रदेश' },
    paragraphs: {
      en: [
        'In the quiet village of Akbarpur near Tundla in Uttar Pradesh, a boy named Lakshmi Narayan Sharma was born around the turn of the twentieth century into a prosperous, respected Brahmin family led by Pandit Durga Prasad Sharma. From his earliest childhood, neighbors remembered a child of luminous stillness and uncommon warmth — quick to smile, untouched by vanity, and drawn naturally toward temple bells and wandering sadhus.',
        'Even as a young boy, Lakshmi Narayan showed little interest in worldly display. He often wandered off to sit silently beneath village trees, sharing whatever sweets or coins were placed in his hands with poorer children before returning home without a word. Elders sensed that his spirit did not belong solely to ordinary household ambition.',
        'Following the customs of the era, his family arranged his marriage when he was still a child. Yet shortly after the ceremony, a deeper calling tugged unmistakably at his heart. Quietly, without bitterness or dramatic farewell, he resolved to leave the comforts of home and surrender his life wholly to God.',
      ],
      hi: [
        'उत्तर प्रदेश में टूंडला के समीप शांत ग्राम अकबरपुर में बीसवीं शताब्दी के प्रारंभ के आसपास एक प्रतिष्ठित एवं धर्मनिष्ठ ब्राह्मण परिवार में पंडित दुर्गा प्रसाद शर्मा के घर बालक लक्ष्मी नारायण शर्मा का जन्म हुआ। बचपन से ही ग्रामवासी उनमें एक अद्भुत शांति और सहज करुणा का अनुभव करते थे — वे सदैव प्रसन्न रहते, किसी भी अहंकार से दूर थे और स्वतः ही मंदिरों व साधु-संतों की ओर आकर्षित होते थे।',
        'किशोरावस्था में प्रवेश से पूर्व ही उन्हें सांसारिक आडंबरों में कोई रुचि नहीं थी। वे अक्सर गाँव के वृक्षों के नीचे चुपचाप बैठ जाते और घर से मिली मिठाई या धन को गरीब बच्चों में बाँटकर शांत लौट आते। बड़े-बुजुर्गों को आभास होने लगा था कि यह बालक साधारण गृहस्थ जीवन की सीमाओं से कहीं ऊपर है।',
        'तत्कालीन परंपरा के अनुसार बाल्यकाल में ही उनका विवाह तय कर दिया गया। किंतु विवाह के कुछ ही समय बाद उनके हृदय में परमात्मा की ओर एक तीव्र पुकार उठी। किसी कटुता या आडंबर के बिना, वे चुपचाप घर का ऐश्वर्य त्यागकर संपूर्ण जीवन ईश्वर को समर्पित करने निकल पड़े।',
      ],
    },
    pullQuote: {
      text: {
        en: 'He left home not to flee the world, but to find the One who resides inside every living heart.',
        hi: 'वे संसार से भागने के लिए घर छोड़कर नहीं गए थे, बल्कि उस परमात्मा को खोजने गए थे जो प्रत्येक हृदय में विराजमान है।',
      },
      source: {
        en: 'Traditional Akbarpur oral account',
        hi: 'अकबरपुर की परंपरागत स्मृति कथा',
      },
    },
    facts: [
      { label: { en: 'Given Name', hi: 'पूर्वाश्रम नाम' }, value: { en: 'Lakshmi Narayan Sharma', hi: 'लक्ष्मी नारायण शर्मा' } },
      { label: { en: 'Father', hi: 'पिता' }, value: { en: 'Pt. Durga Prasad Sharma', hi: 'पं. दुर्गा प्रसाद शर्मा' } },
      { label: { en: 'Region', hi: 'क्षेत्र' }, value: { en: 'Near Tundla, Uttar Pradesh', hi: 'टूंडला के समीप, उत्तर प्रदेश' } },
    ],
    footnote: {
      en: 'Exact birth year is not recorded in colonial village registries; scholars and devotees place it around 1900 based on early twentieth-century recollections.',
      hi: 'सटीक जन्म वर्ष किसी आधिकारिक अभिलेख में दर्ज नहीं है; विद्वान व भक्त इसे लगभग १९०० मानते हैं।',
    },
  },
  {
    id: 'tapasya',
    number: '02',
    period: { en: 'c. 1911 – 1928', hi: 'लगभग १९११ – १९२८' },
    title: { en: 'Renunciation & Tapasya', hi: 'गृहत्याग एवं कठोर तपस्या' },
    subtitle: {
      en: 'Wandering barefoot as Lakshman Das along the banks of the Narmada and across Gujarat',
      hi: 'लक्ष्मण दास के रूप में नर्मदा तट और गुजरात के अरण्यों में नंगे पाँव कठिन साधना',
    },
    location: { en: 'Gujarat & Narmada River Valley', hi: 'गुजरात एवं नर्मदा घाटी' },
    paragraphs: {
      en: [
        'For more than a decade, the young renunciate walked barefoot across the dust and river valleys of Gujarat and central India, known simply as Lakshman Das — and later as Handiya Baba or Talaiyya Baba by villagers who saw him meditating waist-deep in remote village ponds through winter nights.',
        'His discipline was fierce yet entirely hidden from public praise. In the village of Vavania near Morbi, he studied the scriptures under the guidance of a devout Vaishnava household while spending unbroken hours immersed in the Name of Hanuman and Lord Ram. Whenever villagers began offering him honors or elaborate gifts, he would quietly move on before dawn.',
        'Years of silent tapasya reshaped nothing of his natural humor or humility. Rather, those solitary winters along the rivers stripped away every boundary between self and world. When at last he returned northward toward the Gangetic plains, those who met him felt as though they were standing beside an open sky — vast, warm, and unburdened.',
      ],
      hi: [
        'एक दशक से अधिक समय तक वह युवा साधक गुजरात और मध्य भारत के वनों व नदी घाटियों में नंगे पाँव विचरण करते रहे। लोग उन्हें लक्ष्मण दास के नाम से जानते थे — और कभी हंडिया बाबा या तलैया बाबा भी कहते थे, क्योंकि वे ठंडी रातों में भी शांत तालाबों के जल में उतरकर घंटों ध्यानमग्न रहते थे।',
        'उनकी साधना अत्यंत कठोर थी, परंतु प्रशंसा से कोसों दूर। मोरबी के समीप वावनिया ग्राम में उन्होंने एक धर्मनिष्ठ वैष्णव परिवार के यहाँ निवास किया और शास्त्रों का अध्ययन किया, जबकि उनका मुख्य समय श्री राम और हनुमान जी के ध्यान में व्यतीत होता। जहाँ भी लोग उन्हें सम्मान या भेंट देने लगते, वे भोर से पूर्व ही चुपचाप आगे बढ़ जाते।',
        'नदी तटों की उस मौन तपस्या ने उनके सहज हास्य और विनम्रता को और भी निखार दिया। बल्कि उन एकांत वर्षों ने उनके भीतर स्वयं और संसार के बीच की हर दीवार मिटा दी। जब वे अंततः उत्तर भारत की ओर लौटे, तो उनसे मिलने वाले हर व्यक्ति को ऐसा प्रतीत होता मानो वह किसी असीम, निर्मल और शांत आकाश के सानिध्य में खड़ा हो।',
      ],
    },
    facts: [
      { label: { en: 'Known Names', hi: 'प्रचलित नाम' }, value: { en: 'Lakshman Das · Talaiyya Baba', hi: 'लक्ष्मण दास · तलैया बाबा' } },
      { label: { en: 'Region of Sadhana', hi: 'तपस्या क्षेत्र' }, value: { en: 'Vavania, Gujarat & Narmada Banks', hi: 'वावनिया, गुजरात एवं नर्मदा तट' } },
      { label: { en: 'Devotional Center', hi: 'इष्ट देव' }, value: { en: 'Shri Hanuman & Bhagwan Ram', hi: 'श्री हनुमान एवं भगवान राम' } },
    ],
    footnote: {
      en: 'Recollections of Baba’s years in Vavania are preserved in Dada Mukerjee’s memoir "By His Grace" and regional Gujarati accounts.',
      hi: 'वावनिया में बिताए गए वर्षों की स्मृतियाँ दादा मुखर्जी की पुस्तक "बाय हिज़ ग्रेस" और स्थानीय विवरणों में सुरक्षित हैं।',
    },
    plate: {
      src: MEDIA.narmadaTapasya,
      alt: {
        en: 'Ancient stone ghat steps descending into a calm misty river at sunrise beneath a banyan tree',
        hi: 'प्रातःकाल के कोहरे में वट वृक्ष के नीचे शांत नदी की ओर जाती प्राचीन पाषाण सीढ़ियाँ',
      },
      figureNumber: 'Fig. 2',
      caption: {
        en: 'Dawn along the silent river ghats of central India, evocative of the solitary years of tapasya.',
        hi: 'मध्य भारत के शांत नदी घाटों पर सूर्योदय, जहाँ मौन साधना के वर्ष व्यतीत हुए।',
      },
      cropEdge: true,
    },
  },
  {
    id: 'train-leela',
    number: '03',
    period: { en: 'c. 1928 – 1932', hi: 'लगभग १९२८ – १९३२' },
    title: { en: 'The Neeb Karori Train Leela', hi: 'नीब करोरी रेल लीला' },
    subtitle: {
      en: 'How a ticketless passenger halted a locomotive and gave the village its immortal name',
      hi: 'किस प्रकार एक बिना टिकट यात्री ने रेलगाड़ी को रोक दिया और एक छोटे स्टेशन को अमर कर दिया',
    },
    location: { en: 'Neeb Karori Village, Farrukhabad, UP', hi: 'नीब करोरी ग्राम, फर्रुखाबाद, उत्तर प्रदेश' },
    paragraphs: {
      en: [
        'One evening, the wandering sadhu boarded a first-class carriage on a passenger train near Farrukhabad without a ticket. When the conductor discovered him, he insisted sternly that the mendicant step off immediately. At the very next small rural stop — a humble halt beside the village of Neeb Karori — the train slowed, the sadhu stepped calmly onto the earthen platform, and laid down his folded cloth beside a neem tree.',
        'Moments later, the guard waved the green flag and blew the whistle. The engine hissed, the fireman shoveled coal, and the engineer pulled the throttle — yet the locomotive refused to budge an inch. Steam poured across the dusk platform while mechanics checked every coupling and piston without finding a single fault.',
        'Finally, an elder traveler quietly told the officials that the sadhu they had just put off was no ordinary passenger. Ashamed, the railway staff hurried to him beneath the neem tree and pleaded for his pardon. Smiling gently, Baba agreed to board again — on two conditions: that the railway build a permanent station at Neeb Karori village, and that staff always treat wandering saints with courtesy. The moment he took his seat inside, the train glided smoothly forward. From that evening onward, people everywhere called him Neem Karoli Baba.',
      ],
      hi: [
        'एक संध्या वे फर्रुखाबाद के समीप एक यात्री रेलगाड़ी के प्रथम श्रेणी डिब्बे में बिना टिकट चढ़ गए। जब टिकट निरीक्षक ने उन्हें देखा, तो उसने कठोरतापूर्वक उन्हें तुरंत उतरने को कहा। अगले छोटे से ग्रामीण ठहराव — नीब करोरी ग्राम के पास — गाड़ी रुकी, तो बाबा शांत भाव से कच्चे प्लेटफॉर्म पर उतर गए और एक नीम के वृक्ष के नीचे अपना आसन जमा लिया।',
        'कुछ ही क्षण बाद गार्ड ने हरी झंडी दिखाई और सीटी बजाई। इंजन से भाप उठी, कोयला झोंका गया और चालक ने पूरा ज़ोर लगाया — किंतु रेलगाड़ी एक इंच भी आगे नहीं बढ़ी। गोधूलि बेला में इंजीनियरों और कर्मचारियों ने हर पुर्ज़ा जाँच लिया, पर कोई तकनीकी खराबी नहीं मिली।',
        'अंततः एक बुजुर्ग यात्री ने अधिकारियों से धीमे स्वर में कहा कि जिस साधु को उन्होंने नीचे उतारा है, वे कोई साधारण व्यक्ति नहीं हैं। लज्जित होकर रेल कर्मचारी नीम के वृक्ष के नीचे पहुँचे और उनसे क्षमा याचना की। मुस्कुराते हुए बाबा ने पुनः बैठने की स्वीकृति दी, किंतु दो शर्तों के साथ — नीब करोरी ग्राम में स्थायी स्टेशन बनाया जाए और रेल कर्मचारी भविष्य में साधु-संतों का सदैव सम्मान करें। उनके डिब्बे में बैठते ही गाड़ी सहजता से चल पड़ी। उसी संध्या से वे सर्वत्र "नीम करोली बाबा" कहलाए।',
      ],
    },
    pullQuote: {
      text: {
        en: 'Before that night he had no fixed title; afterward, the very village where he was turned away became his eternal name.',
        hi: 'उस रात से पूर्व उनका कोई स्थायी नाम नहीं था; तत्पश्चात जिस ग्राम में उन्हें उतारा गया, वही उनकी शाश्वत पहचान बन गया।',
      },
      source: {
        en: 'Recorded across early North Indian testimonies',
        hi: 'उत्तर भारत के प्रारंभिक प्रत्यक्षदर्शी विवरणों से',
      },
    },
    facts: [
      { label: { en: 'Station', hi: 'स्टेशन' }, value: { en: 'Neeb Karori (Farrukhabad line)', hi: 'नीब करोरी (फर्रुखाबाद मार्ग)' } },
      { label: { en: 'Outcome', hi: 'परिणाम' }, value: { en: 'Permanent village halt established', hi: 'ग्राम में स्थायी स्टेशन बना' } },
      { label: { en: 'Name Bestowed', hi: 'प्रसिद्ध नाम' }, value: { en: 'Neeb / Neem Karoli Baba', hi: 'नीब / नीम करोली बाबा' } },
    ],
    footnote: {
      en: 'A small railway station continues to operate at Neeb Karori village, alongside a temple built by devotees commemorating the event.',
      hi: 'नीब करोरी ग्राम में आज भी वह छोटा रेलवे स्टेशन स्थित है, जिसके समीप भक्तों द्वारा निर्मित पावन मंदिर है।',
    },
    plate: {
      src: MEDIA.vintageTrain,
      alt: {
        en: 'Quiet vintage Indian rural railway platform at twilight lit by a brass oil lantern',
        hi: 'गोधूलि बेला में पीतल की लालटेन से प्रकाशित एक शांत ग्रामीण भारतीय रेलवे स्टेशन',
      },
      figureNumber: 'Fig. 3',
      caption: {
        en: 'A quiet rural railway halt at dusk on the northern plains, reminiscent of Neeb Karori station.',
        hi: 'उत्तर भारत के मैदानों में गोधूलि बेला का एक शांत ग्रामीण स्टेशन, जो नीब करोरी की स्मृति दिलाता है।',
      },
    },
  },
  {
    id: 'simplicity',
    number: '04',
    period: { en: 'c. 1935 – 1960', hi: 'लगभग १९३५ – १९६०' },
    title: { en: 'Simplicity & Daily Life', hi: 'अद्भुत सरलता एवं दैनिक जीवन' },
    subtitle: {
      en: 'A wooden takht, a woven plaid blanket, and boundless laughter beneath the open sky',
      hi: 'एक साधारण लकड़ी का तख्त, ऊनी कंबल और खुले आकाश तले निश्छल हँसी',
    },
    location: { en: 'Across Uttarakhand, Lucknow & Allahabad', hi: 'उत्तराखंड, लखनऊ एवं प्रयागराज' },
    paragraphs: {
      en: [
        'Throughout his public decades, Maharaj-ji owned nothing that could be counted as wealth. He wore a simple white dhoti and draped himself in a rough woolen plaid blanket regardless of season. Sitting cross-legged on a plain wooden takht (platform bench) in the open courtyard, he greeted cabinet ministers, university professors, village mothers, and barefoot children with identical tenderness.',
        'He disliked grand speeches and philosophical jargon. Whenever someone asked a convoluted question about karma or metaphysics, Baba might burst into laughter, toss them an apple or a banana, ask if they had eaten lunch, and quietly repeat: “Sub Ek — All is One.” For him, feeding a hungry traveler carried more spiritual weight than ten volumes of commentary.',
        'He possessed an uncanny habit of leaving a room before praise could gather. One moment he sat drinking tea in Lucknow; the next afternoon he appeared unannounced in the Nainital hills. Yet wherever he stayed, small rooms overflowed with the rhythm of Ram Nam and the warmth of a kitchen that never turned a single soul away.',
      ],
      hi: [
        'अपने संपूर्ण सार्वजनिक जीवन में महाराज जी ने कभी कोई सांसारिक संपत्ति नहीं रखी। वे एक साधारण श्वेत धोती पहनते और प्रत्येक ऋतु में एक मोटा ऊनी कंबल ओढ़े रहते थे। खुले आँगन में एक सादे लकड़ी के तख्त पर बैठकर वे मंत्रियों, विश्वविद्यालय के प्राध्यापकों, गाँव की माताओं और छोटे बच्चों — सभी से समान आत्मीयता और प्रेम से मिलते थे।',
        'उन्हें लंबे व्याख्यानों और कठिन दार्शनिक शब्दावली से कोई लगाव नहीं था। जब भी कोई व्यक्ति कर्म या तत्वज्ञान पर जटिल प्रश्न पूछता, तो बाबा खिलखिलाकर हँस पड़ते, उसे एक फल या केला देते, पूछते कि क्या उसने भोजन किया है, और धीरे से कह देते — "सब एक है।" उनके अनुसार किसी भूखे को भोजन कराना दस ग्रंथों के पाठ से अधिक श्रेष्ठ था।',
        'प्रशंसा एकत्र होने से पूर्व ही वे स्थान बदल देने में निपुण थे। एक क्षण वे लखनऊ में चाय पीते दिखते, तो अगली दोपहर नैनीताल की पहाड़ियों में अचानक प्रकट हो जाते। किंतु वे जहाँ भी ठहरते, वहाँ राम नाम की मधुर ध्वनि और ऐसे भंडारे का प्रवाह शुरू हो जाता था जहाँ से कोई खाली हाथ नहीं लौटता था।',
      ],
    },
    facts: [
      { label: { en: 'Attire', hi: 'वेशभूषा' }, value: { en: 'Simple dhoti & wool plaid blanket', hi: 'सादी धोती एवं ऊनी कंबल' } },
      { label: { en: 'Seat', hi: 'आसन' }, value: { en: 'Open-air wooden takht', hi: 'खुले प्रांगण में लकड़ी का तख्त' } },
      { label: { en: 'Core Habit', hi: 'दैनिक सेवा' }, value: { en: 'Endless prasad & bhandara', hi: 'निरंतर प्रसाद एवं भंडारा' } },
    ],
    footnote: {
      en: 'Devotees repeatedly noted that Baba never accepted money for himself; funds offered to temples were directed strictly toward construction and feeding programs.',
      hi: 'भक्तों के अनुसार बाबा ने स्वयं के लिए कभी धन स्वीकार नहीं किया; मंदिर में अर्पित धन केवल निर्माण और भंडारे में ही व्यय होता था।',
    },
    plate: {
      src: MEDIA.sacredBlanket,
      alt: {
        en: 'Folded woven wool blanket beside a brass water vessel and marigold garland on an aged wooden bench',
        hi: 'पुराने लकड़ी के तख्त पर तह किया हुआ ऊनी कंबल, पीतल का जल पात्र और गेंदे की माला',
      },
      figureNumber: 'Fig. 4',
      caption: {
        en: 'The quiet emblems of Maharaj-ji’s daily life: a handwoven blanket, a brass vessel, and simple marigold offerings.',
        hi: 'महाराज जी के दैनिक जीवन के सरल प्रतीक: ऊनी कंबल, पीतल का पात्र और गेंदे के पुष्प।',
      },
    },
  },
  {
    id: 'kainchi-dham',
    number: '05',
    period: { en: '1962 – 1964', hi: '१९६२ – १९६४' },
    title: { en: 'Founding Kainchi Dham', hi: 'कैंची धाम की स्थापना' },
    subtitle: {
      en: 'A sacred valley sanctuary beside the Kshipra stream in the Kumaon foothills',
      hi: 'कुमाऊँ की पहाड़ियों में शिप्रा नदी के तट पर स्थापित पावन आश्रम',
    },
    location: { en: 'Kainchi, Bhowali–Almora Road, Uttarakhand', hi: 'कैंची, भवाली–अल्मोड़ा मार्ग, उत्तराखंड' },
    paragraphs: {
      en: [
        'In the forested valley between two steep hills shaped like an open pair of scissors — kainchi — along the Bhowali–Almora road, Maharaj-ji discovered an ancient quiet clearing beside the Kshipra river stream. He remembered that the place had once been sanctified by Sombari Maharaj and other quiet yogis of the Kumaon hills.',
        'In 1962, with his blessings and the devoted labor of local followers including Purnanand Tewari and Ma, construction began on a humble platform and shrine dedicated to Lord Hanuman. Every June 15 thereafter, thousands gathered in the misty valley for the annual Pratishtha Diwas bhandara — a grand open feast of puri, sabzi, and malpua prepared over glowing woodfires.',
        'Consecrated on June 15, 1964, Kainchi Dham grew gently into one of northern India’s most beloved spiritual sanctuaries. Yet its true power never rested in marble ornament: visitors still speak of the sudden quiet that settles over the heart the moment they cross the footbridge and hear the stream mixing with soft chants of Jai Shri Ram.',
      ],
      hi: [
        'भवाली–अल्मोड़ा मार्ग पर कैंची की तरह मिलती दो ऊँची पहाड़ियों के मध्य, शिप्रा नदी की कल-कल धारा के किनारे महाराज जी ने एक शांत और पावन स्थान चुना। उन्होंने बताया कि यह भूमि पूर्व में सोमबारी महाराज तथा कुमाऊँ के अनेक सिद्ध संतों की तपोभूमि रही थी।',
        '१९६२ में उनके आशीर्वाद तथा पूर्णानंद तिवारी एवं माँ जैसे समर्पित भक्तों के परिश्रम से श्री हनुमान जी के एक विनम्र मंदिर की नींव रखी गई। इसके पश्चात प्रत्येक वर्ष १५ जून को स्थापना दिवस के अवसर पर हजारों श्रद्धालु इस हरी-भरी घाटी में भंडारे और दर्शन हेतु एकत्रित होने लगे।',
        '१५ जून १९६४ को प्रतिष्ठित कैंची धाम धीरे-धीरे उत्तर भारत के सर्वाधिक प्रिय आध्यात्मिक केंद्रों में गिना जाने लगा। परंतु इसका वास्तविक सौंदर्य संगमरमर की भव्यता में नहीं है — आज भी श्रद्धालु अनुभव करते हैं कि जैसे ही वे पुल पार करके प्रांगण में प्रवेश करते हैं, नदी की ध्वनि और राम नाम के संकीर्तन के साथ मन में एक अलौकिक शांति उतर आती है।',
      ],
    },
    facts: [
      { label: { en: 'Consecrated', hi: 'प्राण प्रतिष्ठा' }, value: { en: 'June 15, 1964', hi: '१५ जून १९६४' } },
      { label: { en: 'Elevation', hi: 'ऊँचाई' }, value: { en: 'c. 1,400 m (4,600 ft)', hi: 'लगभग १,४०० मीटर' } },
      { label: { en: 'Annual Bhandara', hi: 'वार्षिक भंडारा' }, value: { en: '15 June each year', hi: 'प्रतिवर्ष १५ जून' } },
    ],
    footnote: {
      en: 'Kainchi Dham sits approximately 17 km from Nainital and 9 km from Bhowali along the Kumaon highway.',
      hi: 'कैंची धाम नैनीताल से लगभग १७ किमी और भवाली से ९ किमी की दूरी पर स्थित है।',
    },
  },
  {
    id: 'western-awakening',
    number: '06',
    period: { en: '1967 – 1973', hi: '१९६७ – १९७३' },
    title: { en: 'The Western Awakening', hi: 'पाश्चात्य साधकों का आगमन' },
    subtitle: {
      en: 'Seekers from across the oceans encounter unconditional love beneath the blanket',
      hi: 'सात समंदर पार से आए जिज्ञासुओं को कंबल ओढ़े इस संत में मिला निःस्वार्थ प्रेम',
    },
    location: { en: 'Kainchi Dham & Vrindavan', hi: 'कैंची धाम एवं वृंदावन' },
    paragraphs: {
      en: [
        'In the late 1960s, a stream of young seekers from North America and Europe arrived at Kainchi Dham — among them Harvard professor Richard Alpert (later named Ram Dass), Bhagavan Das, Krishna Das, Jai Uttal, Larry Brilliant, and many others searching for meaning beyond the restless pace of modern life.',
        'Rather than teaching elaborate foreign rituals, Maharaj-ji met them with startling directness and disarming laughter. When Ram Dass first sat before him in 1967, stunned as the Baba gently spoke private details of his mother’s passing and his own wandering heart, the intellect surrendered instantly into tears of relief. To every Westerner who arrived burdened by guilt or doubt, Maharaj-ji offered the simplest medicine imaginable: love everyone, feed everyone, tell the truth, remember God.',
        'Through books like "Be Here Now" and "Miracle of Love", as well as decades of sacred kirtan and humanitarian public health work (including Dr. Larry Brilliant’s role in the global eradication of smallpox), Maharaj-ji’s quiet Himalayan courtyard touched millions around the globe who never once saw him in person.',
      ],
      hi: [
        '१९६० के दशक के उत्तरार्ध में अमेरिका और यूरोप से अनेक युवा जिज्ञासु कैंची धाम पहुँचे — जिनमें हार्वर्ड के प्राध्यापक रिचर्ड अल्पर्ट (जिन्हें आगे राम दास नाम मिला), भगवान दास, कृष्ण दास, जय उत्तल और डॉ. लैरी ब्रिलियंट सहित अनेक साधक शामिल थे जो आधुनिक जीवन की भागदौड़ से परे सच्ची शांति खोज रहे थे।',
        'महाराज जी ने उन्हें कोई जटिल अनुष्ठान नहीं सिखाए, बल्कि निश्छल हँसी और अद्भुत सहजता से हृदय को छू लिया। जब १९६७ में राम दास पहली बार उनके समक्ष बैठे, तो बाबा ने सहज ही उनकी माँ के निधन और उनके अंतर्मन की पीड़ा की बात कह दी — उसी क्षण तर्क शांत हो गया और आँखों से कृतज्ञता के आँसू बह निकले। हर संदेह से भरे साधक को बाबा ने एक ही सरल औषधि दी: सबसे प्रेम करो, सबको भोजन कराओ, सत्य बोलो और भगवान को याद रखो।',
        '"बी हियर नाउ" और "मिरेकल ऑफ लव" जैसी पुस्तकों, भक्ति कीर्तन और वैश्विक सेवा कार्यों (जैसे चेचक उन्मूलन में डॉ. लैरी ब्रिलियंट का योगदान) के माध्यम से हिमालय की उस शांत कुटिया का प्रकाश दुनिया भर के करोड़ों हृदयों तक पहुँचा।',
      ],
    },
    facts: [
      { label: { en: 'Key Year', hi: 'प्रमुख वर्ष' }, value: { en: '1967 (First Western wave)', hi: '१९६७ (प्रथम पाश्चात्य आगमन)' } },
      { label: { en: 'Notable Disciples', hi: 'प्रमुख शिष्य' }, value: { en: 'Ram Dass · Krishna Das · Larry Brilliant', hi: 'राम दास · कृष्ण दास · लैरी ब्रिलियंट' } },
      { label: { en: 'Global Legacy', hi: 'वैश्विक प्रभाव' }, value: { en: 'Seva, Kirtan & Compassion', hi: 'सेवा, कीर्तन एवं करुणा' } },
    ],
    footnote: {
      en: 'Detailed firsthand chronicles of this period are collected in "Miracle of Love" (1979) and "Walking Each Other Home".',
      hi: 'इस कालखंड के प्रत्यक्ष विवरण "मिरेकल ऑफ लव" (१९७९) और अनेक संस्मरणों में संकलित हैं।',
    },
  },
  {
    id: 'mahasamadhi',
    number: '07',
    period: { en: 'September 11, 1973', hi: '११ सितंबर १९७३' },
    title: { en: 'Vrindavan Mahasamadhi', hi: 'वृंदावन महासमाधि' },
    subtitle: {
      en: 'Leaving the physical body gently in the holy town of Krishna with the name of Ram upon his lips',
      hi: 'श्री कृष्ण की पावन नगरी वृंदावन में राम नाम के साथ नश्वर देह का शांत त्याग',
    },
    location: { en: 'Vrindavan, Mathura District, UP', hi: 'वृंदावन, मथुरा, उत्तर प्रदेश' },
    paragraphs: {
      en: [
        'In early September 1973, Maharaj-ji spent his final days in the serene courtyard of his Vrindavan ashram — surrounded by autumn quiet, chanting devotees, and the scent of jasmine. On the morning of September 10, he asked to travel to Agra for a checkup, remarking calmly to attendants that his body’s work was nearly complete.',
        'In the early hours of September 11, 1973 — Anant Chaturdashi — he slipped gently into Mahasamadhi while whispering the divine Name: “Jaya Jagadish Hare.” Later that day his mortal form was brought back to the sacred dust of Vrindavan, where thousands gathered in silence and weeping kirtan to bid farewell to their beloved Baba.',
        'Yet Maharaj-ji himself had promised devotees long before that physical departure changes nothing. “I will never leave you,” he had told them simply. Today, his Samadhi Mandir in Vrindavan and the riverside shrine at Kainchi Dham remain places of living stillness — welcoming every seeker who arrives in search of grace, comfort, or simply a quiet place to remember God.',
      ],
      hi: [
        'सितंबर १९७३ के प्रारंभिक दिनों में महाराज जी ने अपने वृंदावन आश्रम के शांत प्रांगण में अंतिम समय व्यतीत किया — चारों ओर शरद ऋतु की शांति, भक्तों का संकीर्तन और चमेली की सुगंध थी। १० सितंबर की प्रातः उन्होंने सेवकों से शांत स्वर में कहा कि अब इस शरीर का कार्य पूर्ण हो चला है और आगरा जाने की इच्छा जताई।',
        '११ सितंबर १९७३ (अनंत चतुर्दशी) के ब्रह्ममुहूर्त में, मुख से "जय जगदीश हरे" के मधुर स्मरण के साथ वे शांत भाव से महासमाधि में लीन हो गए। उसी दिन उनका पावन पार्थिव शरीर वृंदावन की पवित्र रज में लाया गया, जहाँ हजारों श्रद्धालुओं ने मौन और भावपूर्ण कीर्तन के मध्य अपने प्रिय बाबा को विदाई दी।',
        'किंतु महाराज जी ने वर्षों पूर्व ही अपने भक्तों को आश्वस्त कर दिया था कि शरीर छूटने से प्रेम का बंधन कभी नहीं टूटता। उन्होंने सरल शब्दों में कहा था — "मैं तुम्हें कभी नहीं छोड़ूँगा।" आज भी वृंदावन का समाधि मंदिर और कैंची धाम का पावन प्रांगण उसी जीवंत शांति का केंद्र हैं।',
      ],
    },
    pullQuote: {
      text: {
        en: 'Do not think I am gone because this old body sleeps. Love is stronger than time, and I am always right inside your heart.',
        hi: 'यह मत समझो कि शरीर शांत होने से मैं चला गया हूँ। प्रेम समय से अधिक शक्तिशाली है, और मैं सदैव तुम्हारे हृदय में हूँ।',
      },
      source: {
        en: 'Remembered by Vrindavan ashram devotees',
        hi: 'वृंदावन आश्रम के भक्तों की स्मृति से',
      },
    },
    facts: [
      { label: { en: 'Date', hi: 'तिथि' }, value: { en: 'September 11, 1973 (Anant Chaturdashi)', hi: '११ सितंबर १९७३ (अनंत चतुर्दशी)' } },
      { label: { en: 'Samadhi Site', hi: 'समाधि स्थल' }, value: { en: 'Parikrama Marg, Vrindavan', hi: 'परिक्रमा मार्ग, वृंदावन' } },
      { label: { en: 'Final Words', hi: 'अंतिम शब्द' }, value: { en: '“Jaya Jagadish Hare”', hi: '“जय जगदीश हरे”' } },
    ],
    footnote: {
      en: 'Anant Chaturdashi is observed annually at Vrindavan Ashram and Kainchi Dham with continuous Akhand Ramayan recitation and bhandara.',
      hi: 'प्रतिवर्ष अनंत चतुर्दशी पर वृंदावन आश्रम एवं कैंची धाम में अखंड रामायण पाठ और भंडारे का आयोजन होता है।',
    },
    plate: {
      src: MEDIA.vrindavanCourtyard,
      alt: {
        en: 'Traditional carved sandstone ashram courtyard in Vrindavan glowing with a brass oil diya and marigold petals',
        hi: 'वृंदावन आश्रम का शांत बलुआ पत्थर प्रांगण, जहाँ पीतल का दीपक और गेंदे की पंखुड़ियाँ सुशोभित हैं',
      },
      figureNumber: 'Fig. 5',
      caption: {
        en: 'Late-afternoon light resting across a sandstone courtyard in Vrindavan with an oil diya and marigold offerings.',
        hi: 'वृंदावन के एक शांत बलुआ पत्थर प्रांगण में संध्याकाल की सुनहरी धूप, दीपक और गेंदे के पुष्प।',
      },
    },
  },
];

export const TEACHINGS: TeachingItem[] = [
  {
    id: 't1',
    theme: 'love',
    quote: {
      en: 'Love everyone and tell the truth. That is the whole teaching.',
      hi: 'सबसे प्रेम करो और सत्य बोलो। यही संपूर्ण उपदेश है।',
    },
    context: {
      en: 'Spoken repeatedly to both Indian householders and Western students seeking complex meditation formulas.',
      hi: 'कठिन साधना विधियाँ पूछने वाले भारतीय गृहस्थों और पाश्चात्य शिष्यों से बार-बार कहा गया।',
    },
    source: { en: 'Miracle of Love · Ram Dass', hi: 'मिरेकल ऑफ लव · राम दास' },
  },
  {
    id: 't2',
    theme: 'service',
    quote: {
      en: 'The best way to remember God is to serve the poor and feed those who are hungry.',
      hi: 'भगवान को याद रखने का सबसे श्रेष्ठ मार्ग दीन-दुःखियों की सेवा और भूखों को भोजन कराना है।',
    },
    context: {
      en: 'Why every shrine Maharaj-ji blessed placed its kitchen and bhandara at the heart of daily life.',
      hi: 'इसी भाव से महाराज जी द्वारा स्थापित प्रत्येक धाम में भंडारे को सर्वोच्च स्थान दिया गया।',
    },
    source: { en: 'By His Grace · Dada Mukerjee', hi: 'बाय हिज़ ग्रेस · दादा मुखर्जी' },
  },
  {
    id: 't3',
    theme: 'love',
    quote: {
      en: 'Never throw anyone out of your heart.',
      hi: 'कभी किसी को अपने हृदय से बाहर मत निकालो।',
    },
    context: {
      en: 'Offered gently to a disciple struggling with anger and disappointment toward another person.',
      hi: 'किसी व्यक्ति से क्रोधित और निराश शिष्य को दिया गया करुणामय उपदेश।',
    },
    source: { en: 'Miracle of Love · Oral Tradition', hi: 'मिरेकल ऑफ लव · परंपरा' },
  },
  {
    id: 't4',
    theme: 'faith',
    quote: {
      en: 'What is the use of worrying? Everything happens strictly according to God’s will.',
      hi: 'चिंता करने से क्या लाभ? सब कुछ केवल भगवान की इच्छा से ही होता है।',
    },
    context: {
      en: 'Maharaj-ji encouraged steady effort paired with calm trust in the Divine unfolding of life.',
      hi: 'महाराज जी ने शांत प्रयास के साथ ईश्वर पर पूर्ण विश्वास रखने का संदेश दिया।',
    },
    source: { en: 'The Near and the Dear · Dada Mukerjee', hi: 'द नियर एंड द डियर · दादा मुखर्जी' },
  },
  {
    id: 't5',
    theme: 'surrender',
    quote: {
      en: 'All religions are like rivers flowing into the same boundless ocean. Sab Ek — All is One.',
      hi: 'सभी धर्म एक ही असीम सागर की ओर बहने वाली नदियाँ हैं। सब एक हैं।',
    },
    context: {
      en: 'Spoken warmly in response to questions comparing Eastern and Western spiritual paths.',
      hi: 'विभिन्न आध्यात्मिक परंपराओं की तुलना से जुड़े प्रश्नों पर महाराज जी का उत्तर।',
    },
    source: { en: 'Kainchi Dham Satsang Archive', hi: 'कैंची धाम सत्संग स्मृति' },
  },
  {
    id: 't6',
    theme: 'faith',
    quote: {
      en: 'When you take the Name of Ram with love, even the hardest mountain turns gentle.',
      hi: 'जब प्रेमपूर्वक राम नाम लिया जाता है, तो कठिनतम पर्वत भी कोमल हो जाता है।',
    },
    context: {
      en: 'Maharaj-ji frequently asked visitors simply to repeat Ram Nam softly during everyday chores.',
      hi: 'महाराज जी आगंतुकों से दैनिक कार्यों के बीच सहज राम नाम जपने का आग्रह करते थे।',
    },
    source: { en: 'Sri Neem Karoli Baba · Rajida', hi: 'श्री नीम करोली बाबा · रजीदा' },
  },
  {
    id: 't7',
    theme: 'service',
    quote: {
      en: 'See God in every face you meet today. Then your work becomes your prayer.',
      hi: 'आज मिलने वाले प्रत्येक चेहरे में भगवान को देखो। तब तुम्हारा कर्म ही तुम्हारी प्रार्थना बन जाएगा।',
    },
    context: {
      en: 'Counsel given to doctors, teachers, and mothers balancing family duty with spiritual longing.',
      hi: 'चिकित्सकों, शिक्षकों और गृहस्थ माताओं को दिया गया सरल मार्गदर्शन।',
    },
    source: { en: 'Barefoot in the Heart · Keshav Das', hi: 'बेयरफुट इन द हार्ट · केशव दास' },
  },
  {
    id: 't8',
    theme: 'surrender',
    quote: {
      en: 'It is better to see God in everyone than to claim to know God inside a book.',
      hi: 'पुस्तकों में ईश्वर को जानने का दावा करने से कहीं अच्छा है प्रत्येक प्राणी में ईश्वर को देखना।',
    },
    context: {
      en: 'Reminding scholars that humility and kindness are the truest proof of wisdom.',
      hi: 'विद्वानों को स्मरण कराते हुए कि विनम्रता और दया ही वास्तविक ज्ञान का प्रमाण हैं।',
    },
    source: { en: 'DevotionGod Curated Archive', hi: 'DevotionGod संकलित संग्रह' },
  },
];

export const LEELAS: LeelaItem[] = [
  {
    id: 'ghee-to-water',
    category: 'kainchi',
    featured: true,
    title: {
      en: 'The Ghee Turned to Water at Kainchi Dham',
      hi: 'कैंची धाम में जल का घी बन जाना',
    },
    location: { en: 'Kainchi Dham Kitchen', hi: 'कैंची धाम भोजनालय' },
    era: { en: '1960s', hi: '१९६० का दशक' },
    summary: {
      en: 'During the crowded June 15 bhandara, cooks ran completely out of clarified butter while hundreds still waited to eat.',
      hi: '१५ जून के विशाल भंडारे में घी समाप्त हो गया और सैकड़ों श्रद्धालु अभी भोजन की प्रतीक्षा में थे।',
    },
    story: {
      en: [
        'One June 15 anniversary feast at Kainchi Dham drew far more pilgrims than expected. By midday, the enormous brass cauldrons kept simmering, but the ashram manager hurried anxiously to Maharaj-ji to report that every tin of ghee for frying puris had run dry — and the nearest market in Bhowali was miles away.',
        'Maharaj-ji smiled calmly without a trace of worry. “Why fret?” he asked gently. “Bring two tins of water from the Kshipra stream right outside and pour it into the kadhai. Keep frying — tell them I gave it as ghee.”',
        'Trembling yet obedient, the cooks filled empty tins with clear mountain water and poured it into the roaring iron cauldron. To the astonishment of everyone watching, the water began sizzling golden like pure fragrant ghee, allowing the volunteers to serve fresh, hot prasad to every single pilgrim until dusk. Weeks later, when fresh tins arrived from town, Maharaj-ji insisted that the exact quantity be poured back into the river stream: “We only borrowed from Mother Kshipra; return her loan.”',
      ],
      hi: [
        'कैंची धाम के एक १५ जून के स्थापना दिवस भंडारे में अनुमान से कहीं अधिक श्रद्धालु पहुँच गए। दोपहर होते-होते भंडारे के प्रबन्धक घबराते हुए महाराज जी के पास आए और बोले कि पूड़ियाँ तलने के लिए रखा सारा घी समाप्त हो चुका है और बाज़ार कई मील दूर है।',
        'महाराज जी बिना किसी चिंता के शांत भाव से मुस्कुराए। वे बोले — "चिंता क्यों करते हो? बाहर बहती शिप्रा नदी से दो कनस्तर जल भर लाओ और कड़ाही में डाल दो। निश्चिंत होकर पूड़ियाँ बनाओ।"',
        'भयभीत परंतु आज्ञाकारी रसोइयों ने खाली कनस्तरों में नदी का निर्मल जल भरा और जलती कड़ाही में उड़ेल दिया। देखते ही देखते वह जल शुद्ध सुगंधित घी की तरह सुनहरा उबलने लगा। सायंकाल तक प्रत्येक श्रद्धालु ने गरमागरम प्रसाद ग्रहण किया। कुछ सप्ताह बाद जब बाज़ार से घी के नए कनस्तर आए, तो बाबा ने उतनी ही मात्रा पुनः नदी में अर्पित करवाते हुए कहा — "हमने शिप्रा माँ से उधार लिया था, अब उसे लौटा दो।"',
      ],
    },
    source: { en: 'Kainchi Dham archival testimony', hi: 'कैंची धाम अभिलेखागार संस्मरण' },
    image: {
      src: MEDIA.heroKainchi,
      alt: {
        en: 'Himalayan valley shrine beside the rocky river stream at golden sunrise',
        hi: 'सुनहरे सूर्योदय में पर्वतीय नदी के किनारे स्थित पावन मंदिर प्रांगण',
      },
      caption: {
        en: 'The Kshipra valley setting where countless bhandaras nourished pilgrims over decades.',
        hi: 'शिप्रा घाटी का शांत दृश्य, जहाँ दशकों से अनगिनत भंडारे होते आए हैं।',
      },
    },
  },
  {
    id: 'bulletproof-blanket',
    category: 'protection',
    title: {
      en: 'The Shield Beneath the Blanket',
      hi: 'कंबल में सिमटा रक्षण',
    },
    location: { en: 'Nainital Hills', hi: 'नैनीताल की पहाड़ियाँ' },
    era: { en: '1965', hi: '१९६५' },
    summary: {
      en: 'A devoted soldier serving on the frontier miraculously escaped harm while Maharaj-ji wrapped himself tightly in a blanket miles away.',
      hi: 'सीमा पर तैनात एक सैनिक चमत्कारिक रूप से बच गया, जब उसी रात मीलों दूर महाराज जी के कंबल में गोलियों के चिह्न उभरे।',
    },
    story: {
      en: [
        'During the conflict of 1965, an elderly devotee couple lived in constant fear for their only son serving at the border. Maharaj-ji reassured them gently: “Do not worry. Take Ram Nam and leave him to Hanuman.”',
        'One midnight, attendants staying near Baba noticed him shivering and tossing silently beneath his woolen blanket as though enduring fierce blows. By morning, he sat calmly again, asking for tea and remarking only that the night had been very busy.',
        'Weeks later, the soldier returned home unharmed. He recounted being pinned down in a sudden night ambush where every man around him fell — yet somehow bullets passed cleanly around him like wind. His grateful parents immediately understood who had shielded him in the dark.',
      ],
      hi: [
        '१९६५ के युद्ध के दौरान एक वृद्ध भक्त दंपति सीमा पर तैनात अपने इकलौते पुत्र की सुरक्षा के लिए अत्यंत चिंतित रहते थे। महाराज जी ने उन्हें सहज आश्वासन दिया — "चिंता मत करो। राम नाम लो और सब हनुमान जी पर छोड़ दो।"',
        'एक आधी रात आश्रम के सेवकों ने देखा कि बाबा अपने ऊनी कंबल के भीतर अचानक बेचैन हो रहे हैं मानो कोई तीव्र प्रहार सह रहे हों। सुबह होने पर वे पुनः शांत बैठ गए और चाय माँगकर केवल इतना कहा कि रात बड़ी व्यस्त बीती।',
        'कुछ सप्ताह बाद वह सैनिक सुरक्षित घर लौट आया। उसने बताया कि एक रात अचानक हुए भारी हमले में उसके आसपास सब आहत हो गए, परंतु गोलियाँ हवा की तरह उसके पास से गुज़रती रहीं। कृतज्ञ माता-पिता तुरंत समझ गए कि उस अंधकार में किसने उसकी रक्षा की थी।',
      ],
    },
    source: { en: 'By His Grace · Devotee memoir', hi: 'बाय हिज़ ग्रेस · भक्त संस्मरण' },
  },
  {
    id: 'two-coins',
    category: 'devotion',
    title: {
      en: 'The Widow’s Two Humble Coins',
      hi: 'एक निर्धन माता के दो छोटे सिक्के',
    },
    location: { en: 'Lucknow Ashram', hi: 'लखनऊ आश्रम' },
    era: { en: '1950s', hi: '१९५० का दशक' },
    summary: {
      en: 'Refusing grand silver trays, Maharaj-ji treasured two worn coins tied in the corner of an elderly mother’s sari.',
      hi: 'सम्पन्न भेंटों के बीच महाराज जी ने एक गरीब माता की साड़ी के पल्लू से बंधे दो घिसे सिक्कों को हृदय से लगा लिया।',
    },
    story: {
      en: [
        'One afternoon in Lucknow, wealthy merchants arrived carrying brass platters heaped with sweets, costly silk shawls, and envelopes of money. Maharaj-ji barely glanced at them and immediately asked attendants to distribute every sweet among children in the street.',
        'At the very back of the courtyard stood an elderly village woman nervously clutching the corner of her faded cotton sari. Quietly she stepped forward, untied two worn paisa coins, and placed them timidly near the edge of the takht.',
        'Maharaj-ji’s face lit up like the morning sun. Picking up the two tiny coins carefully, he pressed them to his forehead, smiled tenderly at the weeping woman, and declared: “These are worth crores. Her whole heart came with them.”',
      ],
      hi: [
        'लखनऊ में एक दोपहर अनेक धनी व्यापारी पीतल की थालियों में मिठाइयाँ, रेशमी शॉल और लिफाफे लेकर पहुँचे। महाराज जी ने उन पर हल्की सी दृष्टि डालकर तुरंत मिठाइयाँ बाहर बच्चों में बँटवाने को कह दिया।',
        'आँगन के सबसे पीछे एक वृद्ध ग्रामीण माता संकोचपूर्वक अपनी फटी सूती साड़ी के पल्लू को पकड़े खड़ी थीं। वे धीरे से आगे बढ़ीं, दो घिसे हुए पैसे खोले और सहमते हुए तख्त के किनारे रख दिए।',
        'उन दो छोटे सिक्कों को देखते ही महाराज जी का चेहरा प्रातःकालीन सूर्य सा दमक उठा। उन्होंने दोनों सिक्के बड़े प्रेम से उठाए, उन्हें माथे से लगाया और भावुक माता की ओर देखकर कहा — "ये करोड़ों के बराबर हैं। इनके साथ इसका पूरा हृदय आया है।"',
      ],
    },
    source: { en: 'Lucknow satsang remembrance', hi: 'लखनऊ सत्संग स्मृति' },
  },
  {
    id: 'rain-stopped',
    category: 'grace',
    title: {
      en: 'The Storm That Waited for the Feast',
      hi: 'भंडारे की प्रतीक्षा करती वर्षा',
    },
    location: { en: 'Bhumiādhar Shrine', hi: 'भूमियाधार मंदिर' },
    era: { en: '1958', hi: '१९५८' },
    summary: {
      en: 'Black monsoon clouds hung directly over the outdoor feast, yet not a drop fell inside the courtyard until the last pilgrim finished.',
      hi: 'घने बादल ठीक आश्रम के ऊपर मँडरा रहे थे, परंतु अंतिम श्रद्धालु के भोजन कर लेने तक आँगन में एक बूँद भी नहीं गिरी।',
    },
    story: {
      en: [
        'Heavy black monsoon clouds rolled over the Nainital valley on the afternoon of a large open-air bhandara at Bhumiadhar. Rain roared across adjacent ridges just half a kilometer away, soaking the roads.',
        'Worried organizers begged Maharaj-ji to halt the feast and send devotees indoors before the food spoiled. Lifting his hand gently toward the sky, he simply said: “Let everyone eat peacefully first. Rain can wait.”',
        'For nearly three full hours, the surrounding hills vanished in mist and downpour while the ashram courtyard remained remarkably dry. Only when the final leaf plate was lifted and washed did cool rain break cheerfully over the roof.',
      ],
      hi: [
        'भूमियाधार में एक बड़े खुले भंडारे की दोपहर नैनीताल घाटी पर काले घने मानसूनी बादल छा गए। आधे किलोमीटर दूर तक मूसलाधार वर्षा हो रही थी और सड़कें पूरी तरह भीग चुकी थीं।',
        'चिंतित आयोजकों ने महाराज जी से प्रार्थना की कि भंडारा रोककर सबको भीतर भेज दिया जाए, कहीं प्रसाद भीग न जाए। उन्होंने आकाश की ओर सहज हाथ उठाकर कहा — "पहले सबको शांतिपूर्वक भोजन कर लेने दो। बारिश इंतज़ार कर सकती है।"',
        'लगभग तीन घंटे तक चारों ओर की पहाड़ियाँ वर्षा और कोहरे में डूबी रहीं, किंतु आश्रम का प्रांगण पूरी तरह सूखा रहा। जब अंतिम पत्तल उठाकर सफ़ाई हो गई, तब शीतल वर्षा की फुहारें छत पर बरस पड़ीं।',
      ],
    },
    source: { en: 'Bhumiādhar elder recollections', hi: 'भूमियाधार के वरिष्ठ भक्तों की स्मृति' },
  },
  {
    id: 'hanuman-every-heart',
    category: 'devotion',
    title: {
      en: 'Every Visitor Is the Same Guest',
      hi: 'प्रत्येक आगंतुक एक ही अतिथि है',
    },
    location: { en: 'Vrindavan Courtyard', hi: 'वृंदावन प्रांगण' },
    era: { en: '1972', hi: '१९७२' },
    summary: {
      en: 'Asked whether he favored a famous scholar over a silent village sweeper, Maharaj-ji replied by feeding both from the same plate.',
      hi: 'जब पूछा गया कि क्या वे प्रसिद्ध विद्वान को अधिक महत्व देते हैं, तो महाराज जी ने दोनों को एक ही थाली से प्रसाद दिया।',
    },
    story: {
      en: [
        'A renowned Sanskrit scholar once sat beside Maharaj-ji in Vrindavan, quietly pleased by the deference shown to his learning. Moments later, a tired caretaker carrying a broom stepped hesitantly near the archway to catch a glimpse.',
        'Maharaj-ji immediately called the caretaker forward, seated him beside the scholar on the clean mat, and handed both men warm laddus from the very same brass tray.',
        'Turning softly to the scholar, he smiled: “The one who reads the scriptures and the one who sweeps the courtyard are both my own children. In Hanuman’s house, no seat is higher than another.”',
      ],
      hi: [
        'वृंदावन में एक बार एक प्रसिद्ध विद्वान महाराज जी के पास बैठे थे और मन ही मन अपने ज्ञान के सम्मान से प्रसन्न थे। तभी झाड़ू लिए एक थका हुआ सेवक दूर द्वार पर दर्शन के लिए ठिठक गया।',
        'महाराज जी ने तुरंत उस सेवक को पास बुलाया, विद्वान के साथ ही स्वच्छ चटाई पर बिठाया और एक ही पीतल की थाली से दोनों को गरमागरम लड्डू दिए।',
        'विद्वान की ओर स्नेह से देखकर वे मुस्कुराए — "जो शास्त्र पढ़ता है और जो आँगन बुहारता है, वे दोनों ही मेरे अपने हैं। हनुमान जी के घर में कोई आसन किसी से ऊँचा नहीं होता।"',
      ],
    },
    source: { en: 'DevotionGod archival retelling', hi: 'DevotionGod संकलित कथा' },
  },
];

export const ASHRAMS: AshramItem[] = [
  {
    id: 'kainchi',
    name: { en: 'Kainchi Dham', hi: 'कैंची धाम' },
    location: { en: 'Bhowali–Almora Road, Nainital', hi: 'भवाली–अल्मोड़ा मार्ग, नैनीताल' },
    established: '1964',
    region: { en: 'Uttarakhand, India', hi: 'उत्तराखंड, भारत' },
    darshanHours: { en: '7:00 AM – 6:00 PM (Winter till 5:00 PM)', hi: 'प्रातः ७:०० – सायं ६:०० (शीतकाल ५:०० तक)' },
    bestSeason: { en: 'March – June & September – November', hi: 'मार्च – जून एवं सितंबर – नवंबर' },
    nearestTransit: {
      en: 'Kathgodam Railway Station (~38 km) · Pantnagar Airport (~70 km)',
      hi: 'काठगोदाम रेलवे स्टेशन (लगभग ३८ किमी) · पंतनगर हवाई अड्डा (लगभग ७० किमी)',
    },
    overview: {
      en: 'The principal Himalayan sanctuary established by Maharaj-ji beside the Kshipra river stream, famous for its tranquil stone temple courtyard and the annual June 15 Pratishtha Diwas bhandara.',
      hi: 'शिप्रा नदी के तट पर महाराज जी द्वारा स्थापित मुख्य हिमालयी धाम, जो अपनी असीम शांति और १५ जून के वार्षिक स्थापना दिवस भंडारे के लिए विश्वप्रसिद्ध है।',
    },
    etiquette: {
      en: [
        'Remove footwear neatly outside the gate and maintain gentle silence in the temple courtyard.',
        'Photography is generally prohibited inside the sanctum; observe posted ashram notices.',
        'Simple modest attire is encouraged; carry a light shawl during cool mountain mornings.',
        'On June 15, expect large pilgrim crowds and plan early arrival on foot.',
      ],
      hi: [
        'जूते-चप्पल प्रवेश द्वार के बाहर व्यवस्थित रखें और प्रांगण में शांत वातावरण बनाए रखें।',
        'मंदिर परिसर के भीतर फोटोग्राफी सामान्यतः वर्जित है; आश्रम के सूचना पट्ट का पालन करें।',
        'शालीन और सरल वस्त्र पहनें; सुबह की ठंडक के लिए हल्का शॉल साथ रखें।',
        '१५ जून को भारी भीड़ रहती है, अतः प्रातः जल्दी पैदल पहुँचने की योजना बनाएँ।',
      ],
    },
  },
  {
    id: 'vrindavan',
    name: { en: 'Vrindavan Ashram (Samadhi Mandir)', hi: 'वृंदावन आश्रम (समाधि मंदिर)' },
    location: { en: 'Parikrama Marg, Raman Reti, Vrindavan', hi: 'परिक्रमा मार्ग, रमण रेती, वृंदावन' },
    established: '1967',
    region: { en: 'Uttar Pradesh, India', hi: 'उत्तर प्रदेश, भारत' },
    darshanHours: { en: '7:00 AM – 12:00 PM · 4:00 PM – 8:00 PM', hi: 'प्रातः ७:०० – दोपहर १२:०० · सायं ४:०० – ८:००' },
    bestSeason: { en: 'October – March', hi: 'अक्टूबर – मार्च' },
    nearestTransit: {
      en: 'Mathura Junction (~14 km) · Agra Airport (~70 km)',
      hi: 'मथुरा जंक्शन (लगभग १४ किमी) · आगरा हवाई अड्डा (लगभग ७० किमी)',
    },
    overview: {
      en: 'The peaceful sanctuary where Maharaj-ji entered Mahasamadhi on September 11, 1973. Features a marble Samadhi Mandir, quiet Hanuman temple, and continuous daily satsang.',
      hi: 'वह पावन धाम जहाँ ११ सितंबर १९७३ को महाराज जी ने महासमाधि ली। यहाँ संगमरमर का समाधि मंदिर, शांत हनुमान मंदिर और नित्य सत्संग होता है।',
    },
    etiquette: {
      en: [
        'Sit quietly in the marble courtyard for meditation and gentle Ram Nam japa.',
        'Respect afternoon resting hours when the main sanctum doors close.',
        'Avoid loud phone conversations anywhere near the Samadhi shrine.',
      ],
      hi: [
        'ध्यान और शांत राम नाम जप के लिए संगमरमर के प्रांगण में मौन बैठें।',
        'दोपहर के विश्राम समय का ध्यान रखें जब मुख्य मंदिर के पट बंद रहते हैं।',
        'समाधि मंदिर के आसपास मोबाइल फोन पर तेज़ आवाज़ में बात करने से बचें।',
      ],
    },
  },
  {
    id: 'hanuman-garhi',
    name: { en: 'Hanuman Garhi Mandir', hi: 'हनुमान गढ़ी मंदिर' },
    location: { en: 'Haldwani Road, Nainital', hi: 'हल्द्वानी मार्ग, नैनीताल' },
    established: '1950',
    region: { en: 'Uttarakhand, India', hi: 'उत्तराखंड, भारत' },
    darshanHours: { en: '6:00 AM – 8:00 PM', hi: 'प्रातः ६:०० – सायं ८:००' },
    bestSeason: { en: 'Year-round (Sunset views strongest Oct – Mar)', hi: 'वर्ष भर (अक्टूबर – मार्च में सूर्यास्त मनोरम)' },
    nearestTransit: {
      en: 'Nainital Mallital (~3.5 km) · Kathgodam Station (~32 km)',
      hi: 'नैनीताल मल्लीताल (लगभग ३.५ किमी) · काठगोदाम स्टेशन (लगभग ३२ किमी)',
    },
    overview: {
      en: 'Perched high at 1,950 meters, Hanuman Garhi was the first hill temple established by Maharaj-ji in the Nainital region, renowned for sweeping valley sunsets and quiet morning aarti.',
      hi: '१,९५० मीटर की ऊँचाई पर स्थित हनुमान गढ़ी नैनीताल क्षेत्र में महाराज जी द्वारा स्थापित प्रथम पर्वतीय मंदिर है, जो शांत प्रातः आरती और मनोरम सूर्यास्त के लिए प्रसिद्ध है।',
    },
    etiquette: {
      en: [
        'Arrive before dusk for calm sunset viewing over the valley.',
        'Warm layers are advisable even during late spring evenings.',
        'Observe quietness during morning and evening aarti.',
      ],
      hi: [
        'घाटी के शांत सूर्यास्त के लिए संध्या से पूर्व पहुँचें।',
        'वसंत के अंत में भी संध्या के समय गर्म कपड़े साथ रखें।',
        'प्रातः एवं सायं आरती के समय शांति बनाए रखें।',
      ],
    },
  },
  {
    id: 'lucknow',
    name: { en: 'Hanuman Setu Mandir', hi: 'हनुमान सेतु मंदिर' },
    location: { en: 'Gomti River Bank, Lucknow', hi: 'गोमती नदी तट, लखनऊ' },
    established: '1967',
    region: { en: 'Uttar Pradesh, India', hi: 'उत्तर प्रदेश, भारत' },
    darshanHours: { en: '5:00 AM – 10:00 PM', hi: 'प्रातः ५:०० – रात्रि १०:००' },
    bestSeason: { en: 'October – March', hi: 'अक्टूबर – मार्च' },
    nearestTransit: {
      en: 'Lucknow Charbagh Station (~5 km) · Chaudhary Charan Singh Airport (~15 km)',
      hi: 'लखनऊ चारबाग स्टेशन (लगभग ५ किमी) · हवाई अड्डा (लगभग १५ किमी)',
    },
    overview: {
      en: 'Built beside the Gomti river after floods swept away an older shrine, Hanuman Setu carries Maharaj-ji’s enduring blessing for the city of Lucknow and remains a vibrant daily center of prayer.',
      hi: 'बाढ़ के पश्चात गोमती तट पर महाराज जी के आशीर्वाद से पुनर्निर्मित हनुमान सेतु मंदिर लखनऊ नगर में नित्य प्रार्थना और श्रद्धा का प्रमुख केंद्र है।',
    },
    etiquette: {
      en: [
        'Tuesday and Saturday evenings are especially lively with devotional chanting.',
        'Keep valuables secure in crowded evening hours.',
      ],
      hi: [
        'मंगलवार और शनिवार की संध्या को भजन-कीर्तन में विशेष भीड़ रहती है।',
        'भीड़ के समय अपने सामान का ध्यान रखें।',
      ],
    },
  },
  {
    id: 'neeb-karori',
    name: { en: 'Neeb Karori Dham', hi: 'नीब करोरी धाम' },
    location: { en: 'Neeb Karori Village, Farrukhabad', hi: 'नीब करोरी ग्राम, फर्रुखाबाद' },
    established: 'c. 1930s',
    region: { en: 'Uttar Pradesh, India', hi: 'उत्तर प्रदेश, भारत' },
    darshanHours: { en: '6:00 AM – 7:00 PM', hi: 'प्रातः ६:०० – सायं ७:००' },
    bestSeason: { en: 'October – March', hi: 'अक्टूबर – मार्च' },
    nearestTransit: {
      en: 'Neeb Karori Halt · Farrukhabad Junction (~18 km)',
      hi: 'नीब करोरी स्टेशन · फर्रुखाबाद जंक्शन (लगभग १८ किमी)',
    },
    overview: {
      en: 'The humble village sanctuary beside the railway tracks where the famous train leela bestowed upon Maharaj-ji the name known around the world.',
      hi: 'रेल पटरी के किनारे स्थित वह विनम्र ग्रामीण धाम जहाँ प्रसिद्ध रेल लीला ने महाराज जी को वह नाम दिया जिससे विश्व उन्हें जानता है।',
    },
    etiquette: {
      en: [
        'Dress modestly and carry drinking water during summer months.',
        'Visit quietly during daytime hours for a peaceful experience.',
      ],
      hi: [
        'शालीन वस्त्र पहनें और ग्रीष्मकाल में पीने का पानी साथ रखें।',
        'शांत अनुभव के लिए दिन के समय दर्शन करें।',
      ],
    },
  },
  {
    id: 'taos',
    name: { en: 'Neem Karoli Baba Ashram', hi: 'नीम करोली बाबा आश्रम, टाओस' },
    location: { en: 'Taos, New Mexico', hi: 'टाओस, न्यू मैक्सिको' },
    established: '1980',
    region: { en: 'United States', hi: 'संयुक्त राज्य अमेरिका' },
    darshanHours: { en: '8:00 AM – 5:30 PM (Seasonal schedule varies)', hi: 'प्रातः ८:०० – सायं ५:३० (ऋतु अनुसार परिवर्तन)' },
    bestSeason: { en: 'May – October', hi: 'मई – अक्टूबर' },
    nearestTransit: {
      en: 'Santa Fe Regional Airport (~110 km) · Albuquerque (~215 km)',
      hi: 'सांता फ़े हवाई अड्डा (लगभग ११० किमी) · अल्बुकर्क (लगभग २१५ किमी)',
    },
    overview: {
      en: 'Founded by longtime Western devotees in the high desert mountains of New Mexico, preserving the spirit of Kainchi Dham through weekly kirtan, Hanuman Chalisas, and free community meals.',
      hi: 'न्यू मैक्सिको के उच्च पर्वतीय क्षेत्र में पाश्चात्य भक्तों द्वारा स्थापित आश्रम, जहाँ साप्ताहिक कीर्तन, हनुमान चालीसा और निःशुल्क भंडारे के माध्यम से कैंची धाम की परंपरा जीवित है।',
    },
    etiquette: {
      en: [
        'Check seasonal temple schedules before traveling in heavy winter snow.',
        'Maintain respectful quiet inside the adobe Hanuman temple.',
      ],
      hi: [
        'शीतकाल में बर्फबारी के कारण यात्रा से पूर्व समय-सारणी देख लें।',
        'हनुमान मंदिर के भीतर शांत एवं श्रद्धापूर्ण वातावरण बनाए रखें।',
      ],
    },
  },
];

export const LITERATURE: LiteratureItem[] = [
  {
    id: 'miracle-of-love',
    title: 'Miracle of Love: Stories About Neem Karoli Baba',
    author: 'Ram Dass',
    year: '1979',
    type: 'memoir',
    publisher: { en: 'E.P. Dutton / Love Serve Remember Foundation', hi: 'लव सर्व रिमेंबर फाउंडेशन' },
    synopsis: {
      en: 'A beloved mosaic of firsthand accounts, jokes, quiet miracles, and teachings collected from hundreds of Indian and Western devotees.',
      hi: 'सैकड़ों भारतीय और पाश्चात्य भक्तों के प्रत्यक्ष अनुभवों, प्रसंगों और उपदेशों का सर्वाधिक लोकप्रिय संग्रह।',
    },
    note: { en: 'Essential starting volume for English readers.', hi: 'अंग्रेज़ी पाठकों के लिए प्रथम अनिवार्य पुस्तक।' },
  },
  {
    id: 'by-his-grace',
    title: 'By His Grace: A Devotee’s Story',
    author: 'Dada Mukerjee',
    year: '1990',
    type: 'biography',
    publisher: { en: 'Hanuman Foundation', hi: 'हनुमान फाउंडेशन' },
    synopsis: {
      en: 'Written by a distinguished professor from Allahabad University who walked closely with Maharaj-ji for decades, rich with early Indian history and warmth.',
      hi: 'इलाहाबाद विश्वविद्यालय के वरिष्ठ प्राध्यापक दादा मुखर्जी द्वारा रचित प्रामाणिक एवं आत्मीय जीवन वृत्तांत।',
    },
    note: { en: 'Deeply grounded in early Akbarpur and Vavania history.', hi: 'प्रारंभिक जीवन और वावनिया के प्रामाणिक संदर्भ।' },
  },
  {
    id: 'sri-neem-karoli-baba',
    title: 'Sri Neem Karoli Baba: The Great Saint (श्री नीम करोली बाबा)',
    author: 'Ravi Prakash Pande ‘Rajida’',
    year: '1999',
    type: 'biography',
    publisher: { en: 'Kainchi Dham Press / Shree Kainchi Hanuman Mandir', hi: 'श्री कैंची हनुमान मंदिर प्रकाशन' },
    synopsis: {
      en: 'One of the most respected Hindi-origin biographies chronicling daily ashram life, regional leelas, and Maharaj-ji’s relationship with Kumaon devotees.',
      hi: 'हिंदी में उपलब्ध सर्वाधिक सम्मानित जीवनियों में से एक, जिसमें कुमाऊँ के भक्तों और आश्रम के दैनिक प्रसंग संकलित हैं।',
    },
    note: { en: 'Available in both Hindi and English editions.', hi: 'हिंदी और अंग्रेज़ी दोनों संस्करणों में उपलब्ध।' },
  },
  {
    id: 'near-and-dear',
    title: 'The Near and the Dear',
    author: 'Dada Mukerjee',
    year: '1996',
    type: 'teachings',
    publisher: { en: 'Hanuman Foundation', hi: 'हनुमान फाउंडेशन' },
    synopsis: {
      en: 'Intimate domestic portraits of Baba’s humor, compassion for mothers and children, and his unhurried counsel on everyday household dharma.',
      hi: 'गृहस्थ धर्म, माताओं के प्रति करुणा और महाराज जी के सहज हास्य पर आधारित आत्मीय संस्मरण।',
    },
    note: { en: 'Gentle bedside reading on family devotion.', hi: 'पारिवारिक भक्ति और सरलता पर सुंदर पठन।' },
  },
  {
    id: 'barefoot-in-the-heart',
    title: 'Barefoot in the Heart: Remembering Neem Karoli Baba',
    author: 'Keshav Das',
    year: '1997',
    type: 'memoir',
    publisher: { en: 'Hanuman Foundation', hi: 'हनुमान फाउंडेशन' },
    synopsis: {
      en: 'Poetic, unhurried chapters exploring silence, surrender, and the unforgettable experience of sitting near the wooden takht at Kainchi Dham.',
      hi: 'कैंची धाम के तख्त के पास बैठने के अविस्मरणीय अनुभवों और मौन समर्पण की काव्यात्मक अभिव्यक्ति।',
    },
    note: { en: 'Celebrated for its lyrical, contemplative tone.', hi: 'अपनी शांत एवं चिंतनशील शैली के लिए प्रसिद्ध।' },
  },
  {
    id: 'chanting-names',
    title: 'Chants of a Lifetime: Searching for a Heart of Gold',
    author: 'Krishna Das',
    year: '2010',
    type: 'teachings',
    publisher: { en: 'Hay House', hi: 'हे हाउस' },
    synopsis: {
      en: 'A candid spiritual memoir tracing how kirtan and chanting the Names of God brought Maharaj-ji’s message of grace into everyday modern struggle.',
      hi: 'यह संस्मरण दर्शाता है कि किस प्रकार कीर्तन और राम नाम ने आधुनिक जीवन के संघर्षों में शांति और कृपा का मार्ग दिखाया।',
    },
    note: { en: 'Combines personal story with devotional chant practice.', hi: 'व्यक्तिगत कथा और कीर्तन साधना का सुंदर संगम।' },
  },
];
