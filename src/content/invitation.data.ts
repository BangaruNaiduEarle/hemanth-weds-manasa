import type { InvitationData } from "./invitation.types";

/**
 * Single source of truth — synced from the printed Telugu wedding invitation card.
 * All scenes should derive content from INVITATION_DATA (not hardcode names, dates, or venue).
 *
 * Manual verification needed: samvatsara, tithi, nakshatram, lagnam (not legible on invitation scan).
 * Manual verification needed: groom/bride qualification and hometown (not on invitation).
 * Manual verification needed: elder blessings and bride grandparents (not on invitation).
 */
export const INVITATION_DATA = {
  auspiciousGreeting: {
    telugu: "శ్రీరస్తు! శుభమస్తు! అవిఘ్నమస్తు!",
    english: "Srirastu! Shubhamastu! Avighnamastu!",
  },

  groom: {
    title: "Chi.",
    titleTelugu: "చి||",
    name: "Hemanth",
    nameTelugu: "హేమంత్",
    qualification: "",
    hometown: "East Godavari district",
    hometownTelugu: "తూర్పు గోదావరి జిల్లా",
  },

  bride: {
    title: "Chi.La.",
    titleTelugu: "చి||ల||",
    name: "Manasa",
    nameTelugu: "మానస",
    qualification: "",
    hometown: "East Godavari district",
    hometownTelugu: "తూర్పు గోదావరి జిల్లా",
  },

  family: {
    name: "Mutta vari",
    nameTelugu: "ముట్టా వారి",
  },

  parents: {
    groom: {
      father: "Sri Mutta Venkata Krishnarao",
      mother: "Smt. Chandrika",
      fatherTelugu: "శ్రీ ముట్టా వెంకట కృష్ణారావు",
      motherTelugu: "శ్రీమతి చంద్రిక",
    },
    bride: {
      father: "Sri Mutta Chiranjeevirao",
      mother: "Smt. Janaki",
      fatherTelugu: "శ్రీ ముట్టా చిరంజీవిరావు",
      motherTelugu: "శ్రీమతి జానకి",
    },
    brideGrandparents: {
      grandfather: "",
      grandmother: "",
      grandfatherTelugu: "",
      grandmotherTelugu: "",
    },
    elderBlessings: {
      names: "",
      namesTelugu: "",
    },
  },

  muhurtham: {
    title: "Auspicious Muhurtham",
    dateDisplay: "July 1, 2026",
    dateShort: "1-7-2026",
    iso: "2026-07-01T01:58:00+05:30",
    day: "Wednesday",
    dayTelugu: "బుధవారం",
    time: "1:58 AM",
    timeTelugu: "రాత్రి గం. 1-58 ని.లకు",
    // Manual verification: astrological details below preserved from prior card — date changed to July 1, 2026
    samvatsara: "Parabhava Nama Samvatsaram",
    samvatsaraTelugu: "శ్రీ పరాభవ నామ సంవత్సర",
    tithi: "Nija Jyeshtha Bahula Vidiya",
    tithiTelugu: "నిజజ్యేష్ఠ బహుళ విదియ",
    nakshatram: "Shravana Nakshatram",
    nakshatramTelugu: "శ్రవణ నక్షత్రం",
    lagnam: "Mesha Lagnam",
    lagnamTelugu: "మేష లగ్నం",
    venue: "K.K. Gardens, Annavaram",
    blessingIntro: "Seeking your blessings and presence",
    quote:
      "With the divine blessings of our elders and ancestors, we invite you to grace this sacred union with your presence and auspicious wishes.",
  },

  venue: {
    name: "K.K. Gardens",
    nameTelugu: "కె.కె. గార్డెన్స్",
    address: "Annavaram",
    addressTelugu: "అన్నవరం",
    city: "Annavaram",
    district: "East Godavari",
    state: "Andhra Pradesh",
    mapsUrl: "https://maps.google.com/?q=K.K.+Gardens+Annavaram",
    mapsQuery: "K.K. Gardens Annavaram",
  },

  ceremonies: {
    kalyanam: {
      id: "kalyanam",
      title: "Sumuhurtham",
      titleTelugu: "సుముహూర్తం",
      subtitle: "Sacred union at Kalyana Vedika, K.K. Gardens",
      date: "July 1, 2026",
      day: "Wednesday",
      time: "1:58 AM",
      timeTelugu: "రాత్రి గం. 1-58 ని.లకు",
      venue: "K.K. Gardens, Annavaram",
      illustration: "sacred-fire",
    },
    reception: {
      id: "reception",
      title: "Vindu",
      titleTelugu: "విందు",
      subtitle: "Reception & dinner with family and loved ones",
      date: "July 1, 2026",
      day: "Wednesday",
      time: "7:00 PM",
      timeTelugu: "రాత్రి 7 గంటలకు",
      venue: "K.K. Gardens, Annavaram",
      illustration: "family-gathering",
      image: "/images/illustrations/family-gathering.png",
    },
  },

  hero: {
    subtitle: "With divine blessings, we joyfully invite you",
    exploreTargetId: "couple",
    ctaLabel: "Open Our Invitation",
  },

  blessings: {
    opening: "Srirastu! Shubhamastu! Avighnamastu!",
    invitation:
      "With the gracious blessings of our elders and the divine, we humbly request the honour of your presence as our families unite in this sacred marriage.",
    coupleQuote:
      "Guided by tradition, blessed by our families, and united by destiny, we joyfully embark on the sacred journey of marriage together.",
    wishesSection:
      "Heartfelt blessings and beautiful words from our beloved family and friends.",
    locationFooter:
      "We eagerly await the joy of celebrating this beautiful day with you and your family at Annavaram.",
    closing: "Mangalam Mahat",
    closingTelugu: "మంగళం మహత్",
  },

  sections: {
    celebrations: {
      subtitle: "Sacred muhurtham, divine union, and evening vindu — one blessed celebration.",
    },
    location: {
      subtitle: "Follow the path that leads to our celebration at Annavaram.",
    },
    couple: {
      label: "Meet The Couple",
      title: "Two Hearts, One Promise",
      unionQuote: "United in love, guided by tradition, blessed by family",
    },
  },

  footer: {
    blessings:
      "With hearts full of gratitude, we humbly seek your presence and blessings as Hemanth and Manasa begin this sacred journey together.",
    emotionalNote:
      "Your love and blessings mean the world to us. We cannot wait to share this sacred celebration with you.",
    copyright: "Crafted with ❤️ and countless dreams",
  },

  contact: [
    {
      id: "phone",
      label: "Call Us",
      value: "+91 98765 43210",
      href: "tel:+919876543210",
    },
    {
      id: "email",
      label: "Email",
      value: "hello@wedding.com",
      href: "mailto:hello@wedding.com",
    },
  ],

  illustrations: {
    mandala: "/images/illustrations/mandala.jpg",
    groomPortrait: "family-meeting",
    bridePortrait: "family-gathering",
    sacredCeremony: "sacred-fire",
    reception: "family-gathering",
  },

  design: {
    invitationPink: "#D4849A",
  },
} as const satisfies InvitationData;

/** Display name helpers */
export function groomDisplayName(includeTitle = false): string {
  const { title, name } = INVITATION_DATA.groom;
  return includeTitle ? `${title} ${name}` : name;
}

export function brideDisplayName(includeTitle = false): string {
  const { title, name } = INVITATION_DATA.bride;
  return includeTitle ? `${title} ${name}` : name;
}

export function venueFullAddress(): string {
  const { address, city, district, state } = INVITATION_DATA.venue;
  return `${address}, ${city}, ${district}, ${state}`;
}
