export type Language = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface CeremonyItem {
  id: 'tilak' | 'barat' | 'dwarPuja' | 'jaimal' | 'saatPhere' | 'vidai';
  sectionId: string;
  orderLabel: string;
  title: BilingualText;
  subtitle: BilingualText;
  date: BilingualText;
  time?: BilingualText;
  extraTiming?: BilingualText;
  venue?: BilingualText;
  description: BilingualText;
  mantraNote?: string;
}

export const WEDDING_DATA = {
  monogram: 'A & K',
  sanskrit: {
    ganeshaInvocation: '॥ श्री गणेशाय नमः ॥',
    nirvighnamShloka: '॥ निर्विघ्नं कुरु देव, सर्व कार्येषु सर्वदा ॥',
    sang: 'संग',
    shubhVivah: 'शुभ विवाह',
  },
  opening: {
    subtitle: {
      en: 'The Royal Wedding Chronicle',
      hi: 'शाही विवाह आमंत्रण पत्रिका',
    },
    cordiallyInvited: {
      en: 'You Are Cordially Invited',
      hi: 'आप सपरिवार सादर आमंत्रित हैं',
    },
    openButton: {
      en: 'Open Invitation',
      hi: 'आमंत्रण खोलें',
    },
    coupleLine: {
      en: 'Amritansh & Kritika',
      hi: 'अमृतांश संग कृतिका',
    },
  },
  hero: {
    groomShort: {
      en: 'Amritansh',
      hi: 'अमृतांश',
    },
    brideShort: {
      en: 'Kritika',
      hi: 'कृतिका',
    },
    date: {
      en: '31 January 2027',
      hi: '31 जनवरी 2027',
    },
    location: {
      en: 'Azamgarh, Uttar Pradesh',
      hi: 'आजमगढ़, उत्तर प्रदेश',
    },
  },
  invitationLetter: {
    heading: {
      en: 'A Sacred Invitation',
      hi: 'स्नेह भरा आमंत्रण',
    },
    salutation: {
      en: 'Dear Family and Friends,',
      hi: 'प्रिय परिवारजन एवं स्नेही मित्रगण,',
    },
    paragraphs: {
      en: [
        'With the infinite grace and blessings of the Almighty, amidst the melodious sounds of traditional musical instruments and the sacred chanting of Vedic mantras before the holy fire, we joyfully invite you to witness the sacred union of Ayushman Amritansh Rai and Ayushmati Kumari Kritika Rai as they embark upon their beautiful journey of togetherness.',
        'We cordially request your gracious presence on the auspicious occasion of their wedding ceremony.',
        'Please join us and shower the newlyweds with your affectionate blessings, filling their new journey of life with the radiant light of your love and good wishes.',
      ],
      hi: [
        'परमपिता परमेश्वर की असीम अनुकंपा एवं आशीर्वाद से, मंगल वाद्यों की मधुर ध्वनि और पावन अग्नि के समक्ष वैदिक मंत्रोच्चार के मध्य, आयुष्मती कुमारी कृतिका राय एवं आयुष्मान अमृतांश राय के पावन परिणय-सूत्र में बंधने के शुभ अवसर पर हम आपको सपरिवार सादर आमंत्रित करते हैं।',
        'इस पावन विवाह समारोह में आपकी स्नेहमयी उपस्थिति हमारे लिए अत्यंत हर्ष और गौरव का विषय होगी।',
        'कृपया पधारकर नवदंपति को अपने स्नेहपूर्ण आशीर्वाद से अभिसिंचित करें और उनके नवजीवन को प्रेम एवं शुभकामनाओं के प्रकाश से आलोकित करें।',
      ],
    },
  },
  couple: {
    sectionTitle: {
      en: 'Meet the Couple',
      hi: 'वर एवं वधू परिचय',
    },
    sectionSubtitle: {
      en: 'Two families united in grace, tradition and timeless affection',
      hi: 'संस्कार, परंपरा और स्नेह से बंधे दो परिवारों का पावन संगम',
    },
    groom: {
      fullName: {
        en: 'Ayushman Amritansh Rai',
        hi: 'आयुष्मान अमृतांश राय',
      },
      role: {
        en: 'The Groom',
        hi: 'वर',
      },
      lineage: {
        en: 'Son of Smt. Suman Rai & Shri Arvind Kumar Rai',
        hi: 'सुपुत्र श्रीमती सुमन राय एवं श्री अरविंद कुमार राय',
      },
    },
    bride: {
      fullName: {
        en: 'Ayushmati Kumari Kritika Rai',
        hi: 'आयुष्मती कुमारी कृतिका राय',
      },
      role: {
        en: 'The Bride',
        hi: 'वधू',
      },
      lineage: {
        en: 'Daughter of Smt. Meera Rai & Shri Sanjay Rai',
        hi: 'सुपुत्री श्रीमती मीरा राय एवं श्री संजय राय',
      },
    },
  },
  families: {
    sectionTitle: {
      en: 'The Families',
      hi: 'परिवार परिचय',
    },
    sectionSubtitle: {
      en: 'Honouring the elders, parents and ancestral roots that bless this sacred union',
      hi: 'जिनके आशीर्वाद और संस्कारों से यह पावन बंधन सुशोभित है',
    },
    groomFamily: {
      heading: {
        en: "Groom's Family",
        hi: 'वर पक्ष',
      },
      childTitle: {
        en: 'Ayushman Amritansh Rai',
        hi: 'आयुष्मान अमृतांश राय',
      },
      relationLabel: {
        en: 'Son of',
        hi: 'सुपुत्र',
      },
      parents: [
        { en: 'Smt. Suman Rai', hi: 'श्रीमती सुमन राय' },
        { en: 'Shri Arvind Kumar Rai', hi: 'श्री अरविंद कुमार राय' },
      ],
      grandRelationLabel: {
        en: 'Grandson of',
        hi: 'पौत्र',
      },
      grandparents: [
        { en: 'Late Smt. Vidyadhari Devi', hi: 'स्वर्गीया श्रीमती विद्याधरी देवी' },
        { en: 'Late Shri Ramashray Rai', hi: 'स्वर्गीय श्री रामाश्रय राय' },
      ],
      residenceLabel: {
        en: 'Residence',
        hi: 'निवास स्थान',
      },
      residence: {
        en: 'Village Kuan Devchand Patti, Post Kantharpur, District Azamgarh, Uttar Pradesh, India.',
        hi: 'ग्राम कुआँ देवचंद पट्टी, पोस्ट कंथरपुर, जनपद आजमगढ़, उत्तर प्रदेश, भारत।',
      },
    },
    brideFamily: {
      heading: {
        en: "Bride's Family",
        hi: 'वधू पक्ष',
      },
      childTitle: {
        en: 'Ayushmati Kumari Kritika Rai',
        hi: 'आयुष्मती कुमारी कृतिका राय',
      },
      relationLabel: {
        en: 'Daughter of',
        hi: 'सुपुत्री',
      },
      parents: [
        { en: 'Smt. Meera Rai', hi: 'श्रीमती मीरा राय' },
        { en: 'Shri Sanjay Rai', hi: 'श्री संजय राय' },
      ],
      grandRelationLabel: {
        en: 'Granddaughter of',
        hi: 'पौत्री',
      },
      grandparents: [
        { en: 'Late Smt. Baijanti Rai', hi: 'स्वर्गीया श्रीमती बैजंती राय' },
        { en: 'Late Shri Hanuman Sevak Rai', hi: 'स्वर्गीय श्री हनुमान सेवक राय' },
      ],
      residenceLabel: {
        en: 'Residence',
        hi: 'निवास स्थान',
      },
      residence: {
        en: 'Mohalla Arazi Bagh (Rai Bhavan), Post Sadar, District Azamgarh, Uttar Pradesh, India.',
        hi: 'मोहल्ला आराजी बाग (राय भवन), पोस्ट सदर, जनपद आजमगढ़, उत्तर प्रदेश, भारत।',
      },
    },
  },
  celebrations: {
    sectionTitle: {
      en: 'The Wedding Celebrations',
      hi: 'मांगलिक वैवाहिक कार्यक्रम',
    },
    sectionSubtitle: {
      en: 'Six sacred chapters celebrating heritage, joy, devotion and lifelong companionship',
      hi: 'परंपरा, उत्सव, भक्ति और आजीवन साथ के छह पावन अध्याय',
    },
    ceremonies: [
      {
        id: 'tilak',
        sectionId: 'ceremony-tilak',
        orderLabel: '01',
        title: { en: 'Tilak', hi: 'तिलक समारोह' },
        subtitle: {
          en: 'Sacred Blessing & Ceremonial Acceptance',
          hi: 'पावन आशीर्वाद एवं मांगलिक तिलक',
        },
        date: { en: '27 January 2027', hi: '27 जनवरी 2027' },
        time: {
          en: '6:00 PM onwards — Tilak & Blessings',
          hi: 'सायं 6:00 बजे से — तिलक एवं आशीर्वाद',
        },
        extraTiming: {
          en: '7:00 PM onwards — Celebratory Feast',
          hi: 'सायं 7:00 बजे से — प्रीतिभोज',
        },
        venue: {
          en: 'Nij-Niwas (Family Residence), Village Kuan Devchand Patti, Post Kantharpur, District Azamgarh, Uttar Pradesh, India.',
          hi: 'निज-निवास, ग्राम कुआँ देवचंद पट्टी, पोस्ट कंथरपुर, जनपद आजमगढ़, उत्तर प्रदेश, भारत।',
        },
        description: {
          en: 'With Lord Ganesha’s invocation, kumkum, sacred rice and warm blessings from elders, the auspicious Tilak ceremony marks the formal beginning of the wedding festivities at the family residence.',
          hi: 'भगवान श्री गणेश की वंदना, रोली-अक्षत और बड़ों के स्नेहिल आशीर्वाद के साथ निज-निवास पर शुभ तिलक समारोह के साथ विवाह उत्सव का शुभारंभ होता है।',
        },
      },
      {
        id: 'barat',
        sectionId: 'ceremony-barat',
        orderLabel: '02',
        title: { en: 'Barat', hi: 'बारात आगमन' },
        subtitle: {
          en: 'The Royal Wedding Procession',
          hi: 'भव्य शाही बारात एवं उत्सव',
        },
        date: { en: '31 January 2027', hi: '31 जनवरी 2027' },
        description: {
          en: 'Resplendent with decorated elephants, joyous dhol and nagada rhythms, and family dancing in celebration, the groom’s royal procession arrives in festive grandeur.',
          hi: 'सुसज्जित गजराज, ढोल-नगाड़ों की मंगल ध्वनि और हर्षोल्लास से झूमते परिवारजन व मित्रों के साथ वर की भव्य शाही बारात का आगमन।',
        },
      },
      {
        id: 'dwarPuja',
        sectionId: 'ceremony-dwar-puja',
        orderLabel: '03',
        title: { en: 'Dwar Puja', hi: 'द्वार पूजा' },
        subtitle: {
          en: 'The Sacred Welcome at the Threshold',
          hi: 'द्वार पर पावन स्वागत एवं आरती',
        },
        date: { en: '31 January 2027', hi: '31 जनवरी 2027' },
        time: { en: 'Evening', hi: 'सायं' },
        description: {
          en: 'Beneath an ornate floral toran, glowing diyas, sacred kalash and the auspicious strains of shehnai, the bride’s family honours and welcomes the groom at the ceremonial entrance.',
          hi: 'सुसज्जित बंदनवार, प्रज्वलित दीपों, मंगल कलश और शहनाई की मधुर तान के बीच वधू पक्ष द्वारा द्वार पर वर का पावन स्वागत एवं आरती।',
        },
      },
      {
        id: 'jaimal',
        sectionId: 'ceremony-jaimal',
        orderLabel: '04',
        title: { en: 'Jaimal', hi: 'जयमाल समारोह' },
        subtitle: {
          en: 'Exchange of Garlands in the Royal Courtyard',
          hi: 'राम-सिया स्वयंवर की भाँति पावन वरमाला',
        },
        date: { en: '31 January 2027', hi: '31 जनवरी 2027' },
        description: {
          en: 'Inspired by the timeless grace of the Ram Siya Swayamvar, amidst showering flower petals and an illuminated floral mandap, Amritansh and Kritika exchange sacred garlands.',
          hi: 'राम-सिया स्वयंवर की दिव्य गरिमा से प्रेरित, पुष्प-वर्षा और सुसज्जित पुष्प-मंडप के मध्य अमृतांश एवं कृतिका का पावन जयमाल समारोह।',
        },
      },
      {
        id: 'saatPhere',
        sectionId: 'ceremony-saat-phere',
        orderLabel: '05',
        title: { en: 'Saat Phere', hi: 'सप्तपदी / सात फेरे' },
        subtitle: {
          en: 'Seven Sacred Vows Around the Holy Fire',
          hi: 'पावन अग्नि के समक्ष सात वचनों का पवित्र बंधन',
        },
        date: { en: '31 January 2027', hi: '31 जनवरी 2027' },
        time: { en: 'Night', hi: 'रात्रि' },
        description: {
          en: 'Before the sacred Agni, accompanied by Vedic chanting, the bride and groom take seven sacred steps together — pledging lifelong devotion, harmony and companionship.',
          hi: 'पवित्र अग्नि को साक्षी मानकर वैदिक मंत्रोच्चार के साथ वर-वधू सात फेरे लेकर आजीवन प्रेम, समर्पण और सहजीवन का संकल्प लेते हैं।',
        },
        mantraNote: '॥ निर्विघ्नं कुरु देव, सर्व कार्येषु सर्वदा ॥',
      },
      {
        id: 'vidai',
        sectionId: 'ceremony-vidai',
        orderLabel: '06',
        title: { en: 'Vidai', hi: 'विदाई समारोह' },
        subtitle: {
          en: 'A Tender Farewell & Hopeful New Beginning',
          hi: 'स्नेहिल विदाई एवं नवजीवन की मंगल कामना',
        },
        date: { en: '1 February 2027', hi: '1 फरवरी 2027' },
        time: { en: 'Morning', hi: 'प्रातः' },
        description: {
          en: 'As the morning light gently breaks, with tears of love, warm embraces and heartfelt blessings, Kritika departs in the traditional doli to begin a cherished new chapter.',
          hi: 'प्रातः की कोमल किरणों के साथ, स्नेहपूर्ण अश्रुओं और बड़ों के अनगिनत आशीर्वादों को संजोए, कृतिका पारंपरिक डोली में अपने नवजीवन की ओर प्रस्थान करती हैं।',
        },
      },
    ] as CeremonyItem[],
  },
  venue: {
    sectionTitle: {
      en: 'The Wedding Venue',
      hi: 'विवाह स्थल',
    },
    sectionSubtitle: {
      en: 'Wedding ceremony venue for 31 January 2027 celebrations',
      hi: '31 जनवरी 2027 के मांगलिक विवाह समारोह का स्थान',
    },
    venueName: {
      en: 'Shagun Samrat Wedding Hall',
      hi: 'शगुन सम्राट वेडिंग हॉल',
    },
    needsConfirmation: false,
    confirmationNote: {
      en: '',
      hi: '',
    },
    address: {
      en: 'Hafizpur Chauraha, Jaunpur Road, Azamgarh, Uttar Pradesh, India.',
      hi: 'हाफिजपुर चौराहा, जौनपुर रोड, आजमगढ़, उत्तर प्रदेश, भारत।',
    },
    coordinates: {
      lat: 26.0966656,
      lng: 83.2000668,
    },
    googleMapsUrl:
      'https://www.google.com/maps/place/Shagun+Samrat+Wedding+Hall/@26.0966656,83.1974919,17z/data=!3m1!4b1!4m6!3m5!1s0x3991a301baae2ac3:0xe29d9c7beca943c4!8m2!3d26.0966656!4d83.2000668!16s%2Fg%2F11h5vjt6c6',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=26.0966656,83.2000668',
    embedMapUrl:
      'https://maps.google.com/maps?q=26.0966656,83.2000668&z=16&output=embed',
    tilakNote: {
      en: 'Note: The Tilak ceremony on 27 January 2027 takes place at the family residence (Nij-Niwas, Village Kuan Devchand Patti, Post Kantharpur, Azamgarh).',
      hi: 'नोट: 27 जनवरी 2027 को तिलक समारोह निज-निवास (ग्राम कुआँ देवचंद पट्टी, पोस्ट कंथरपुर, आजमगढ़) पर आयोजित होगा।',
    },
    buttons: {
      viewOnMaps: { en: 'View on Google Maps', hi: 'गूगल मैप्स पर देखें' },
      getDirections: { en: 'Get Directions', hi: 'दिशा-निर्देश प्राप्त करें' },
      copyAddress: { en: 'Copy Address', hi: 'पता कॉपी करें' },
      copied: { en: 'Address Copied', hi: 'पता कॉपी हो गया' },
    },
  },
  acknowledgements: {
    sectionTitle: {
      en: 'Family Acknowledgements',
      hi: 'विनयावनत एवं दर्शनाभिलाषी',
    },
    groups: [
      {
        heading: { en: 'Invitation From', hi: 'विनीत' },
        members: [
          {
            name: { en: 'Arvind Kumar Rai', hi: 'अरविंद कुमार राय' },
            title: {
              en: 'Advocate, High Court, Allahabad',
              hi: 'अधिवक्ता, उच्च न्यायालय, प्रयागराज (इलाहाबाद)',
            },
          },
          {
            name: { en: 'Prakash Ranjan Rai (Deepak)', hi: 'प्रकाश रंजन राय (दीपक)' },
            title: {
              en: 'Advocate, Civil Court, Azamgarh',
              hi: 'अधिवक्ता, दीवानी न्यायालय, आजमगढ़',
            },
          },
        ],
      },
      {
        heading: { en: 'With Respectful Regards', hi: 'सादर अभिवादन' },
        members: [
          {
            name: { en: 'Shivashray Rai Sharma', hi: 'शिवाश्रय राय शर्मा' },
            title: {
              en: 'Former Chief General Manager, U.P.P.C.L.',
              hi: 'पूर्व मुख्य महाप्रबंधक, यू.पी.पी.सी.एल.',
            },
          },
        ],
      },
      {
        heading: { en: 'Awaiting Your Presence', hi: 'दर्शनाभिलाषी' },
        members: [
          {
            name: { en: 'Prakash Ranjan Rai (Deepak)', hi: 'प्रकाश रंजन राय (दीपक)' },
            title: {
              en: 'Advocate, Civil Court, Azamgarh',
              hi: 'अधिवक्ता, दीवानी न्यायालय, आजमगढ़',
            },
          },
        ],
      },
      {
        heading: { en: 'Well-wishers', hi: 'शुभेच्छु' },
        members: [
          { name: { en: 'Abhishek Sharma', hi: 'अभिषेक शर्मा' } },
          { name: { en: 'Aishwarya Rai', hi: 'ऐश्वर्या राय' } },
          { name: { en: 'Tanvi Sharma', hi: 'तन्वी शर्मा' } },
          { name: { en: 'Ananya Sharma', hi: 'अनन्या शर्मा' } },
          { name: { en: 'Atharv Sharma', hi: 'अथर्व शर्मा' } },
          { name: { en: 'The Entire Rai Family', hi: 'समस्त राय परिवार' } },
        ],
      },
    ],
  },
  finalBlessing: {
    coupleNames: {
      en: 'Amritansh & Kritika',
      hi: 'अमृतांश एवं कृतिका',
    },
    blessing: {
      en: 'May this new journey be filled with love, harmony, happiness and countless blessings.',
      hi: 'ईश्वर करे कि यह नवजीवन प्रेम, सौहार्द, सुख और अनगिनत आशीर्वादों से परिपूर्ण रहे।',
    },
    dateLocation: {
      en: '31 January 2027 • Azamgarh, Uttar Pradesh',
      hi: '31 जनवरी 2027 • आजमगढ़, उत्तर प्रदेश',
    },
  },
} as const;
