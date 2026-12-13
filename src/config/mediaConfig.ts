export interface PhotoAsset {
  id: string;
  src: string;
  alt: string;
  placeholderLabel: {
    en: string;
    hi: string;
  };
  placeholderHint: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
  objectPosition?: string;
}

export const MEDIA_ASSETS = {
  couple: {
    groomMain: {
      id: 'groom-main',
      src: '/assets/photos/groom/groom_single.jpg',
      alt: 'Ayushman Amritansh Rai — The Groom',
      placeholderLabel: {
        en: 'Groom Portrait',
        hi: 'वर का छायाचित्र',
      },
      placeholderHint: 'public/assets/photos/groom/groom_single.jpg',
      aspectRatio: 'portrait' as const,
      objectPosition: 'center top',
    },
    brideMain: {
      id: 'bride-main',
      src: '/assets/photos/bride/bride_single.jpg',
      alt: 'Ayushmati Kumari Kritika Rai — The Bride',
      placeholderLabel: {
        en: 'Bride Portrait',
        hi: 'वधू का छायाचित्र',
      },
      placeholderHint: 'public/assets/photos/bride/bride_single.jpg',
      aspectRatio: 'portrait' as const,
      objectPosition: 'center top',
    },
    groomSecondary: {
      id: 'groom-secondary',
      src: '/assets/photos/groom/groom_single2.jpg',
      alt: 'Ayushman Amritansh Rai — Traditional Portrait',
      placeholderLabel: {
        en: 'Groom Secondary Portrait',
        hi: 'वर का द्वितीय छायाचित्र',
      },
      placeholderHint: 'public/assets/photos/groom/groom_single2.jpg',
      aspectRatio: 'portrait' as const,
      objectPosition: 'center top',
    },
    brideSecondary: {
      id: 'bride-secondary',
      src: '/assets/photos/bride/bride_single2.jpg',
      alt: 'Ayushmati Kumari Kritika Rai — Traditional Portrait',
      placeholderLabel: {
        en: 'Bride Secondary Portrait',
        hi: 'वधू का द्वितीय छायाचित्र',
      },
      placeholderHint: 'public/assets/photos/bride/bride_single2.jpg',
      aspectRatio: 'portrait' as const,
      objectPosition: 'center top',
    },
    couplePortrait: {
      id: 'couple-portrait',
      src: '/assets/photos/couple/couple-main.jpeg',
      alt: 'Amritansh and Kritika — Couple Portrait',
      placeholderLabel: {
        en: 'Couple Portrait',
        hi: 'वर-वधू युगल छायाचित्र',
      },
      placeholderHint: 'public/assets/photos/couple/couple-main.jpeg',
      aspectRatio: 'landscape' as const,
      objectPosition: 'center center',
    },
  },
  groomFamily: {
    parents: {
      id: 'groom-parents',
      src: '/assets/photos/groom-family/parents.webp',
      alt: 'Smt. Suman Rai and Shri Arvind Kumar Rai',
      placeholderLabel: {
        en: "Groom's Parents",
        hi: 'वर के माता-पिता',
      },
      placeholderHint: 'public/assets/photos/groom-family/parents.webp',
      aspectRatio: 'landscape' as const,
      objectPosition: 'center top',
    },
    family: {
      id: 'groom-family',
      src: '/assets/photos/groom-family/groom_family.png',
      alt: "The Groom's Family",
      placeholderLabel: {
        en: "The Groom's Family",
        hi: 'वर का परिवार',
      },
      placeholderHint: 'public/assets/photos/groom-family/groom_family.png',
      aspectRatio: 'landscape' as const,
      objectPosition: 'center center',
    },
  },
  brideFamily: {
    parents: {
      id: 'bride-parents',
      src: '/assets/photos/bride-family/bride_parent.png',
      alt: 'Smt. Meera Rai and Shri Sanjay Rai',
      placeholderLabel: {
        en: "Bride's Parents",
        hi: 'वधू के माता-पिता',
      },
      placeholderHint: 'public/assets/photos/bride-family/bride_parent.png',
      aspectRatio: 'landscape' as const,
      objectPosition: 'center top',
    },
    family: {
      id: 'bride-family',
      src: '/assets/photos/bride-family/bride_family.png',
      alt: "The Bride's Family",
      placeholderLabel: {
        en: "The Bride's Family",
        hi: 'वधू का परिवार',
      },
      placeholderHint: 'public/assets/photos/bride-family/bride_family.png',
      aspectRatio: 'landscape' as const,
      objectPosition: 'center center',
    },
  },
  events: {
    tilak: {
      id: 'event-tilak',
      src: '/assets/photos/events/tilak/tilak.png',
      alt: 'Tilak Ceremony',
      placeholderLabel: { en: 'Tilak Ceremony Photograph', hi: 'तिलक समारोह छायाचित्र' },
      placeholderHint: 'public/assets/photos/events/tilak/tilak.png',
      aspectRatio: 'landscape' as const,
      objectPosition: 'center center',
    },
    barat: {
      id: 'event-barat',
      src: '/assets/photos/events/barat/barat.png',
      alt: 'Barat Procession',
      placeholderLabel: { en: 'Barat Procession Photograph', hi: 'बारात आगमन छायाचित्र' },
      placeholderHint: 'public/assets/photos/events/barat/barat.png',
      aspectRatio: 'landscape' as const,
      objectPosition: 'center center',
    },
    dwarPuja: {
      id: 'event-dwar-puja',
      src: '/assets/photos/events/dwar-puja/dwarpuja.png',
      alt: 'Dwar Puja Ceremony',
      placeholderLabel: { en: 'Dwar Puja Photograph', hi: 'द्वार पूजा छायाचित्र' },
      placeholderHint: 'public/assets/photos/events/dwar-puja/dwarpuja.png',
      aspectRatio: 'landscape' as const,
      objectPosition: 'center center',
    },
    jaimal: {
      id: 'event-jaimal',
      src: '/assets/photos/events/jaimal/jaimal.png',
      alt: 'Jaimal Ceremony',
      placeholderLabel: { en: 'Jaimal Ceremony Photograph', hi: 'जयमाल समारोह छायाचित्र' },
      placeholderHint: 'public/assets/photos/events/jaimal/jaimal.png',
      aspectRatio: 'landscape' as const,
      objectPosition: 'center center',
    },
    saatPhere: {
      id: 'event-saat-phere',
      src: '/assets/photos/events/saat-phere/saat_phere.png',
      alt: 'Saat Phere Ceremony',
      placeholderLabel: { en: 'Saat Phere Photograph', hi: 'सप्तपदी / सात फेरे छायाचित्र' },
      placeholderHint: 'public/assets/photos/events/saat-phere/saat_phere.png',
      aspectRatio: 'landscape' as const,
      objectPosition: 'center center',
    },
    vidai: {
      id: 'event-vidai',
      src: '/assets/photos/events/vidai/vidai.png',
      alt: 'Vidai Ceremony',
      placeholderLabel: { en: 'Vidai Ceremony Photograph', hi: 'विदाई समारोह छायाचित्र' },
      placeholderHint: 'public/assets/photos/events/vidai/vidai.png',
      aspectRatio: 'landscape' as const,
      objectPosition: 'center center',
    },
  },
  venue: {
    main: {
      id: 'venue-main',
      src: '/assets/photos/couple/venue.webp',
      alt: 'Wedding Venue in Azamgarh',
      placeholderLabel: { en: 'Wedding Venue Photograph', hi: 'विवाह स्थल छायाचित्र' },
      placeholderHint: 'public/assets/photos/couple/venue.webp',
      aspectRatio: 'landscape' as const,
      objectPosition: 'center center',
    },
  },
} as const;
