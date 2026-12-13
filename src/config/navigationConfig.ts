export interface NavItem {
  id: string;
  sectionId: string;
  label: {
    en: string;
    hi: string;
  };
}

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    id: 'home',
    sectionId: 'hero',
    label: { en: 'Home', hi: 'मुख्य पृष्ठ' },
  },
  {
    id: 'invitation',
    sectionId: 'invitation',
    label: { en: 'Invitation', hi: 'निमंत्रण' },
  },
  {
    id: 'couple',
    sectionId: 'couple',
    label: { en: 'Couple', hi: 'वर-वधू' },
  },
  {
    id: 'celebrations',
    sectionId: 'celebrations',
    label: { en: 'Celebrations', hi: 'मांगलिक कार्यक्रम' },
  },
  {
    id: 'venue',
    sectionId: 'venue',
    label: { en: 'Venue', hi: 'विवाह स्थल' },
  },
  {
    id: 'blessings',
    sectionId: 'blessings',
    label: { en: 'Blessings', hi: 'आशीर्वाद' },
  },
];
