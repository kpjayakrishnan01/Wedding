/**
 * Jayasree & Jijith Rag — Wedding Invitation Interactive Script
 * Supports instant English / Malayalam switching with localStorage persistence.
 * Default language on first visit: English ("en").
 */
(function () {
  "use strict";

  const LANG_STORAGE_KEY = "jj-lang-v1";
  const WISHES_STORAGE_KEY = "jj-wishes-v1";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const I18N = {
    en: {
      pageTitle: "Jayasree & Jijith Rag | Wedding Invitation · February 07, 2027",
      pageDesc:
        "Together with our families, we joyfully invite you to celebrate the wedding of Jayasree and Jijith Rag on Sunday, February 07, 2027 (1202 Makaram 24) at Sree Thirumandhamkunnu Bhagavathy Temple, Angadipuram, followed by reception at Alankar Auditorium, Perinthalmanna.",
      skipLink: "Skip to Wedding Invitation",
      openingMonogram: "J & J",
      openingSubtitle: "A Sacred Union",
      navBrand: "J & J",
      backToTopAria: "Back to top",
      primaryNavAria: "Primary navigation",
      footerNavAria: "Footer navigation",
      langSelectorAria: "Language selector",
      openMenuAria: "Open menu",
      closeMenuAria: "Close menu",
      navInvitation: "Invitation",
      navCouple: "The Couple",
      navDetails: "Details",
      navMoments: "Moments",
      navLocation: "Location",
      navBlessings: "Blessings",
      coupleNames: "Jayasree & Jijith Rag",
      heroKicker: "With Divine Blessings · The Wedding Of",
      brideName: "Jayasree",
      groomName: "Jijith Rag",
      heroArchAlt: "Jayasree and Jijith Rag smiling together holding hands",
      heroDateLine: "Sunday, February 07, 2027",
      heroEraLine: "1202 Makaram 24 · Muhurtham 9:00 AM – 10:00 AM",
      ctaReadInvite: "Read the Invitation",
      ctaSaveDate: "Save the Date",
      ctaViewLocation: "View Wedding Location",
      countdownAria: "Countdown to the wedding Muhurtham",
      cdDays: "Days",
      cdHours: "Hours",
      cdMins: "Minutes",
      cdSecs: "Seconds",
      celebrating: "Celebrating the Wedding Day",
      scrollCueAria: "Scroll to invitation",
      scrollCueText: "Scroll",
      invEyebrow: "Sacred Union",
      invTitle: "The Wedding Invitation",
      invBodyKicker:
        "With the blessings of the Almighty and<br>Sree Thirumandhamkunnu Bhagavathy",
      brideParentsPair: "Sri. Edappatta K.P. Pradeep & Smt. Rajeswari",
      invBodyLead:
        "Kottapparambil House, Muttungal, Perinthalmanna (P.O.)<br>request the honour of your gracious presence at the wedding of their beloved daughter",
      invConnector: "entering into holy matrimony with",
      invGroomLine:
        "S/o Sri. Appunni PC & Smt. Shailaja<br>Pullanoor Chakkingal Thodi House, Pappinippara, Manjeri",
      labelDate: "Date",
      invDateVal: "February 07, 2027",
      invDateSub: "Sunday · 1202 Makaram 24",
      labelMuhurtham: "Muhurtham",
      invMuhurthamVal: "9:00 AM – 10:00 AM",
      invMuhurthamSub: "Morning Auspicious Hour",
      labelWeddingVenue: "Wedding Venue",
      templeName: "Sree Thirumandhamkunnu Bhagavathy Temple",
      templePlaceShort: "Angadipuram, Malappuram",
      invReceptionQuote:
        "\u201CThereafter, we cordially invite you along with your family to grace the wedding reception at Alankar Auditorium, Perinthalmanna, and shower your blessings upon the bride and groom.\u201D",
      withLoveLabel: "With Love:",
      brideHouseAddress: "Kottapparambil House, Muttungal, Perinthalmanna (P.O.)",
      phoneLabel: "Ph:",
      withRegardsLine: "With Regards: Jayakrishnan, Viswanath, Vaisakh, Vaishnav",
      viewOriginalCard: "View Original Printed Card",
      originalCardAlt: "Original printed wedding invitation card of Jayasree and Jijith Rag",
      originalCardCaption: "Original Printed Wedding Invitation Card",
      coupleEyebrow: "Two Hearts, One Journey",
      coupleTitle: "Meet the Couple",
      bridePortraitAlt: "Portrait of the bride Jayasree",
      brideTag: "The Bride",
      brideParentsDesc: "D/o Sri. Edappatta K.P. Pradeep & Smt. Rajeswari",
      groomPortraitAlt: "Portrait of the groom Jijith Rag",
      groomTag: "The Groom",
      groomParentsDesc: "S/o Sri. Appunni PC & Smt. Shailaja",
      groomHouseAddress: "Pullanoor Chakkingal Thodi House, Pappinippara, Manjeri",
      coupleQuote: "\u201CTwo souls with but a single thought, two hearts that beat as one.\u201D",
      detailsEyebrow: "Auspicious Schedule",
      detailsTitle: "Wedding Details",
      ceremonyTitle: "The Muhurtham",
      ceremonySub: "Wedding Ceremony",
      fullDateDisplay: "Sunday, February 07, 2027",
      kollavarshamSub: "Kollavarsham: 1202 Makaram 24",
      labelAuspiciousTime: "Auspicious Time",
      muhurthamRange: "Between 9:00 AM & 10:00 AM",
      muhurthamNote: "Auspicious morning wedding Muhurtham",
      labelCeremonyVenue: "Ceremony Venue",
      templePlaceFull: "Angadipuram, Malappuram, Kerala",
      addToCalendar: "Add to Calendar",
      getDirections: "Get Directions",
      receptionTitle: "The Reception",
      receptionSub: "Wedding Reception & Feast",
      receptionTimeSub: "Following the Muhurtham ceremony",
      labelReceptionVenue: "Reception Venue",
      auditoriumName: "Alankar Auditorium",
      auditoriumPlaceFull: "Perinthalmanna, Malappuram, Kerala",
      receptionFeastNote:
        "Join us after the sacred ceremony for the wedding reception at Alankar Auditorium, Perinthalmanna, and to shower your blessings upon the newly-weds.",
      hostedByLabel: "Hosted With Love By",
      contactRegardsLabel: "Contact & Regards",
      momentsEyebrow: "Cherished Memories",
      momentsTitle: "Together, Always",
      gal0Cap: "Where our story began",
      gal0Aria: "Open photo: Where our story began",
      gal0Alt: "Jayasree and Jijith Rag smiling together holding hands",
      gal1Cap: "Warm smiles together",
      gal1Aria: "Open photo: Warm smiles together",
      gal1Alt: "Jayasree resting her head warmly on Jijith Rag's arm",
      gal2Cap: "Every moment, together",
      gal2Aria: "Open photo: Every moment, together",
      gal2Alt: "Jayasree and Jijith Rag forehead to forehead holding hands",
      gal3Cap: "Hands that promised forever",
      gal3Aria: "Open photo: Hands that promised forever",
      gal3Alt: "Close-up of the couple's mehendi adorned hands and wedding rings",
      gal4Cap: "The Bride — Jayasree",
      gal4Aria: "Open photo: The Bride — Jayasree",
      gal4Alt: "Bride Jayasree in traditional emerald and gold attire",
      gal5Cap: "The Groom — Jijith Rag",
      gal5Aria: "Open photo: The Groom — Jijith Rag",
      gal5Alt: "Groom Jijith Rag in emerald kurta and white Kerala mundu",
      momentsNote:
        "A glimpse into moments filled with love and laughter as we count down to February 07, 2027.",
      venuesEyebrow: "How To Reach",
      venuesTitle: "The Venues",
      templeSub: "Ceremony Muhurtham Venue (9:00 AM – 10:00 AM)",
      templeMapTitle: "Map — Sree Thirumandhamkunnu Bhagavathy Temple",
      viewOnMaps: "View on Maps",
      auditoriumSub: "Wedding Reception Auditorium",
      auditoriumMapTitle: "Map — Alankar Auditorium, Perinthalmanna",
      auditoriumAddress:
        "Pattambi Rd, near Key Cee Movies, Chathalloor, Perinthalmanna, Kerala 679322",
      venuesNote:
        "Angadipuram and Perinthalmanna are well connected by road — the temple lies about 3 km from Perinthalmanna town.",
      blessingsEyebrow: "With Love & Prayers",
      blessingsTitle: "Blessings & Wishes",
      formTitle: "Leave a Blessing",
      formSub: "Share your warm wishes for the bride and groom",
      formNameLabel: "Your Name",
      formNamePlaceholder: "e.g. Meera & Family",
      formMsgLabel: "Your Blessing",
      formMsgPlaceholder: "Write your heartfelt wishes for the couple...",
      formAttendingLabel: "I will attend with my family",
      formSubmitBtn: "Send Blessings",
      formToast: "Thank you! Your blessing has been added with love.",
      formStorageNote: "Note: Wishes added here are saved locally in your browser on this device.",
      blessingSingular: "blessing",
      blessingPlural: "blessings",
      attendingCount: "attending",
      attendingBadge: "Attending",
      seedName: "Both Families",
      seedMsg:
        "With hearts full of joy, we await your presence to bless Jayasree and Jijith Rag as they begin their new life together.",
      blessingsClosingNote:
        "Your gracious presence and blessings are the most cherished gift to us.",
      footerKicker: "With love, from both families",
      brideFamilyTag: "Bride\u2019s Family",
      groomFamilyTag: "Groom\u2019s Family",
      groomParentsPair: "Sri. Appunni PC & Smt. Shailaja",
      footerQuote: "\u201CMay your blessings light our path together\u201D",
      lightboxCloseAria: "Close",
      lightboxPrevAria: "Previous photo",
      lightboxNextAria: "Next photo",
      icsSummary: "Wedding of Jayasree & Jijith Rag (Muhurtham)",
      icsLocation: "Sree Thirumandhamkunnu Bhagavathy Temple\\, Angadipuram\\, Malappuram\\, Kerala",
      icsDescription:
        "With divine blessings\\, please join us for the Muhurtham of Jayasree & Jijith Rag. Reception: Alankar Auditorium\\, Perinthalmanna.",
    },
    ml: {
      pageTitle: "ജയശ്രീ & ജിജിത്ത് രാഗ് | വിവാഹ ക്ഷണപത്രിക · 2027 ഫെബ്രുവരി 07",
      pageDesc:
        "2027 ഫെബ്രുവരി 07 ഞായറാഴ്ച (1202 മകരം 24) അങ്ങാടിപ്പുറം ശ്രീ. തിരുമാന്ധാംകുന്ന് ഭഗവതി ക്ഷേത്രത്തിൽ വെച്ച് നടക്കുന്ന ജയശ്രീയുടേയും ജിജിത്ത് രാഗിന്റേയും വിവാഹത്തിലേക്കും തുടർന്ന് പെരിന്തൽമണ്ണ അലങ്കാർ ഓഡിറ്റോറിയത്തിലെ വിവാഹസൽക്കാരത്തിലേക്കും കുടുംബസമേതം സാദരം ക്ഷണിക്കുന്നു.",
      skipLink: "വിവാഹ ക്ഷണപത്രികയിലേക്ക്",
      openingMonogram: "ജ & ജി",
      openingSubtitle: "ശുഭവിവാഹം",
      navBrand: "ജ & ജി",
      backToTopAria: "മുകളിലേക്ക്",
      primaryNavAria: "പ്രധാന നാവിഗേഷൻ",
      footerNavAria: "അടിക്കുറിപ്പ് നാവിഗേഷൻ",
      langSelectorAria: "ഭാഷ തിരഞ്ഞെടുക്കുക",
      openMenuAria: "മെനു തുറക്കുക",
      closeMenuAria: "മെനു അടയ്ക്കുക",
      navInvitation: "ക്ഷണം",
      navCouple: "വധൂവരന്മാർ",
      navDetails: "വിവരങ്ങൾ",
      navMoments: "നിമിഷങ്ങൾ",
      navLocation: "വേദി",
      navBlessings: "ആശംസകൾ",
      coupleNames: "ജയശ്രീ & ജിജിത്ത് രാഗ്",
      heroKicker: "ദൈവാനുഗ്രഹത്തോടെ · ശുഭവിവാഹം",
      brideName: "ജയശ്രീ",
      groomName: "ജിജിത്ത് രാഗ്",
      heroArchAlt: "ജയശ്രീയും ജിജിത്ത് രാഗും കൈകോർത്ത് പുഞ്ചിരിക്കുന്ന ചിത്രം",
      heroDateLine: "2027 ഫെബ്രുവരി 07, ഞായർ · 1202 മകരം 24",
      heroEraLine: "മുഹൂർത്തം: രാവിലെ 9.00 നും 10.00 നും മദ്ധ്യേ",
      ctaReadInvite: "ക്ഷണപത്രിക വായിക്കുക",
      ctaSaveDate: "തീയതി ഓർത്തിരിക്കുക",
      ctaViewLocation: "വിവാഹവേദി കാണുക",
      countdownAria: "വിവാഹ മുഹൂർത്തത്തിലേക്കുള്ള സമയം",
      cdDays: "ദിവസം",
      cdHours: "മണിക്കൂർ",
      cdMins: "മിനിറ്റ്",
      cdSecs: "സെക്കൻഡ്",
      celebrating: "ശുഭവിവാഹ ദിന ആശംസകൾ",
      scrollCueAria: "താഴേക്ക് സ്ക്രോൾ ചെയ്യുക",
      scrollCueText: "താഴേക്ക്",
      invEyebrow: "ശുഭവിവാഹം",
      invTitle: "വിവാഹ ക്ഷണപത്രിക",
      invBodyKicker: "ഞങ്ങളുടെ മകൾ",
      brideParentsPair: "ശ്രീ. എടപ്പറ്റ കെ.പി. പ്രദീപ് & ശ്രീമതി. രാജേശ്വരി",
      invBodyLead:
        "കോട്ടപ്പറമ്പിൽ ഹൗസ്, മുട്ടുങ്ങൽ, പെരിന്തൽമണ്ണ (പി.ഒ.)<br>സ്നേഹപൂർവ്വം ക്ഷണിച്ചുകൊള്ളുന്നു",
      invConnector: "വിവാഹിതയാവുകയാണ് · വരൻ",
      invGroomLine:
        "ശ്രീ അപ്പുണ്ണി പി.സി. & ശ്രീമതി ഷൈലജ എന്നിവരുടെ മകൻ<br>പുല്ലാനൂർ ചക്കിങ്ങൽ തൊടി ഹൗസ്, പാപ്പിനിപ്പാറ, മഞ്ചേരി",
      labelDate: "തീയതി",
      invDateVal: "2027 ഫെബ്രുവരി 07",
      invDateSub: "ഞായർ · 1202 മകരം 24",
      labelMuhurtham: "മുഹൂർത്തം",
      invMuhurthamVal: "രാവിലെ 9.00 നും 10.00 നും മദ്ധ്യേ",
      invMuhurthamSub: "ശുഭമുഹൂർത്തം",
      labelWeddingVenue: "വിവാഹവേദി",
      templeName: "ശ്രീ. തിരുമാന്ധാംകുന്ന് ഭഗവതി ക്ഷേത്രം",
      templePlaceShort: "അങ്ങാടിപ്പുറം",
      invReceptionQuote:
        "തുടർന്ന് പെരിന്തൽമണ്ണ അലങ്കാർ ഓഡിറ്റോറിയത്തിൽ വെച്ച് നടത്തുന്ന വിവാഹസൽക്കാരത്തിൽ പങ്കുകൊള്ളുവാനും വധൂവരൻമാരെ ആശീർവദിക്കാനും താങ്കളെ കുടുംബസമേതം സാദരം ക്ഷണിച്ചുകൊള്ളുന്നു.",
      withLoveLabel: "സ്നേഹപൂർവ്വം:",
      brideHouseAddress: "കോട്ടപ്പറമ്പിൽ ഹൗസ്, മുട്ടുങ്ങൽ, പെരിന്തൽമണ്ണ (പി.ഒ.)",
      phoneLabel: "ഫോൺ:",
      withRegardsLine: "ഉപചാരപൂർവ്വം : ജയകൃഷ്ണൻ, വിശ്വനാഥ്, വൈശാഖ്, വൈഷ്ണവ്",
      viewOriginalCard: "യഥാർത്ഥ ക്ഷണപത്രിക കാണുക",
      originalCardAlt: "ജയശ്രീയുടേയും ജിജിത്ത് രാഗിന്റേയും വിവാഹ ക്ഷണപത്രിക",
      originalCardCaption: "യഥാർത്ഥ വിവാഹ ക്ഷണപത്രിക",
      coupleEyebrow: "രണ്ട് ഹൃദയങ്ങൾ, ഒരു യാത്ര",
      coupleTitle: "വധൂവരന്മാർ",
      bridePortraitAlt: "വധു ജയശ്രീയുടെ ചിത്രം",
      brideTag: "വധു",
      brideParentsDesc: "ശ്രീ. എടപ്പറ്റ കെ.പി. പ്രദീപ് & ശ്രീമതി. രാജേശ്വരി എന്നിവരുടെ മകൾ",
      groomPortraitAlt: "വരൻ ജിജിത്ത് രാഗിന്റെ ചിത്രം",
      groomTag: "വരൻ",
      groomParentsDesc: "ശ്രീ അപ്പുണ്ണി പി.സി. & ശ്രീമതി ഷൈലജ എന്നിവരുടെ മകൻ",
      groomHouseAddress: "പുല്ലാനൂർ ചക്കിങ്ങൽ തൊടി ഹൗസ്, പാപ്പിനിപ്പാറ, മഞ്ചേരി",
      coupleQuote: "ഒരേ ചിന്തയുള്ള രണ്ട് ആത്മാക്കൾ, ഒന്നായി മിടിക്കുന്ന രണ്ട് ഹൃദയങ്ങൾ.",
      detailsEyebrow: "ശുഭമുഹൂർത്ത വിവരങ്ങൾ",
      detailsTitle: "വിവാഹ വിവരങ്ങൾ",
      ceremonyTitle: "വിവാഹ മുഹൂർത്തം",
      ceremonySub: "മംഗള ചടങ്ങ്",
      fullDateDisplay: "2027 ഫെബ്രുവരി 07, ഞായർ",
      kollavarshamSub: "കൊല്ലവർഷം: 1202 മകരം 24",
      labelAuspiciousTime: "മുഹൂർത്തം",
      muhurthamRange: "രാവിലെ 9.00 നും 10.00 നും മദ്ധ്യേ",
      muhurthamNote: "പ്രഭാത ശുഭമുഹൂർത്തം",
      labelCeremonyVenue: "വിവാഹവേദി",
      templePlaceFull: "അങ്ങാടിപ്പുറം, മലപ്പുറം, കേരളം",
      addToCalendar: "കലണ്ടറിൽ ചേർക്കുക",
      getDirections: "വഴി കാണുക",
      receptionTitle: "വിവാഹസൽക്കാരം",
      receptionSub: "വിവാഹ സദ്യയും സ്വീകരണവും",
      receptionTimeSub: "വിവാഹ ചടങ്ങിന് ശേഷം",
      labelReceptionVenue: "സ്വീകരണ വേദി",
      auditoriumName: "അലങ്കാർ ഓഡിറ്റോറിയം",
      auditoriumPlaceFull: "പെരിന്തൽമണ്ണ, മലപ്പുറം, കേരളം",
      receptionFeastNote:
        "തുടർന്ന് പെരിന്തൽമണ്ണ അലങ്കാർ ഓഡിറ്റോറിയത്തിൽ വെച്ച് നടത്തുന്ന വിവാഹസൽക്കാരത്തിൽ പങ്കുകൊള്ളുവാനും വധൂവരൻമാരെ ആശീർവദിക്കാനും താങ്കളെ കുടുംബസമേതം സാദരം ക്ഷണിച്ചുകൊള്ളുന്നു.",
      hostedByLabel: "സ്നേഹപൂർവ്വം",
      contactRegardsLabel: "ബന്ധപ്പെടേണ്ട നമ്പറുകൾ",
      momentsEyebrow: "സ്മരണീയ നിമിഷങ്ങൾ",
      momentsTitle: "എന്നും ഒന്നിച്ച്",
      gal0Cap: "ഞങ്ങളുടെ കഥ തുടങ്ങിയിടം",
      gal0Aria: "ചിത്രം തുറക്കുക: ഞങ്ങളുടെ കഥ തുടങ്ങിയിടം",
      gal0Alt: "ജയശ്രീയും ജിജിത്ത് രാഗും കൈകോർത്ത് പുഞ്ചിരിക്കുന്നു",
      gal1Cap: "പച്ചപ്പിന്റെ തണലിൽ",
      gal1Aria: "ചിത്രം തുറക്കുക: പച്ചപ്പിന്റെ തണലിൽ",
      gal1Alt: "ജയശ്രീയും ജിജിത്ത് രാഗും സ്നേഹപൂർവ്വം പുഞ്ചിരിക്കുന്നു",
      gal2Cap: "ഓരോ നിമിഷവും ഒന്നിച്ച്",
      gal2Aria: "ചിത്രം തുറക്കുക: ഓരോ നിമിഷവും ഒന്നിച്ച്",
      gal2Alt: "ജയശ്രീയും ജിജിത്ത് രാഗും ഒരുമിച്ചുള്ള മനോഹര നിമിഷം",
      gal3Cap: "എന്നും വാക്കുനൽകിയ കൈകൾ",
      gal3Aria: "ചിത്രം തുറക്കുക: എന്നും വാക്കുനൽകിയ കൈകൾ",
      gal3Alt: "മൈലാഞ്ചിയണിഞ്ഞ കൈകളും വിവാഹ മോതിരങ്ങളും",
      gal4Cap: "വധു — ജയശ്രീ",
      gal4Aria: "ചിത്രം തുറക്കുക: വധു — ജയശ്രീ",
      gal4Alt: "വധു ജയശ്രീയുടെ ചിത്രം",
      gal5Cap: "വരൻ — ജിജിത്ത് രാഗ്",
      gal5Aria: "ചിത്രം തുറക്കുക: വരൻ — ജിജിത്ത് രാഗ്",
      gal5Alt: "വരൻ ജിജിത്ത് രാഗിന്റെ ചിത്രം",
      momentsNote:
        "ഒരുപാട് സ്നേഹമുള്ള നിമിഷങ്ങളിലേക്കുള്ള വാതിൽ — 2027 ഫെബ്രുവരി 7-ന് ഞങ്ങളോടൊപ്പം ഈ സന്തോഷമുഹൂർത്തത്തിൽ പങ്കുചേരൂ.",
      venuesEyebrow: "എത്തിച്ചേരാൻ",
      venuesTitle: "വിവാഹവേദികൾ",
      templeSub: "വിവാഹവേദി (രാവിലെ 9.00 നും 10.00 നും മദ്ധ്യേ)",
      templeMapTitle: "ശ്രീ. തിരുമാന്ധാംകുന്ന് ഭഗവതി ക്ഷേത്രം — ഭൂപടം",
      viewOnMaps: "മാപ്പിൽ കാണുക",
      auditoriumSub: "വിവാഹസൽക്കാര വേദി",
      auditoriumMapTitle: "അലങ്കാർ ഓഡിറ്റോറിയം, പെരിന്തൽമണ്ണ — ഭൂപടം",
      auditoriumAddress:
        "പട്ടാമ്പി റോഡ്, കെ.സി. മൂവീസിന് സമീപം, ചാത്തല്ലൂർ, പെരിന്തൽമണ്ണ, കേരളം 679322",
      venuesNote:
        "അങ്ങാടിപ്പുറവും പെരിന്തൽമണ്ണയും റോഡ് മാർഗ്ഗം നന്നായി ബന്ധിപ്പിച്ചിരിക്കുന്നു — പെരിന്തൽമണ്ണ പട്ടണത്തിൽ നിന്നും ഏകദേശം 3 കി.മീ. അകലെയാണ് ക്ഷേത്രം.",
      blessingsEyebrow: "സ്നേഹവും പ്രാർത്ഥനകളും",
      blessingsTitle: "അനുഗ്രഹങ്ങളും ആശംസകളും",
      formTitle: "അനുഗ്രഹം എഴുതുക",
      formSub: "വധൂവരന്മാർക്കായി നിങ്ങളുടെ സ്നേഹാശംസകൾ പങ്കുവെക്കൂ",
      formNameLabel: "പേര്",
      formNamePlaceholder: "ഉദാ: മീര & കുടുംബം",
      formMsgLabel: "അനുഗ്രഹം",
      formMsgPlaceholder: "ദമ്പതികൾക്കായി ഹൃദയപൂർവ്വമുള്ള ആശംസകൾ എഴുതുക...",
      formAttendingLabel: "ഞാൻ കുടുംബസമേതം പങ്കെടുക്കും",
      formSubmitBtn: "അനുഗ്രഹം അയക്കുക",
      formToast: "നന്ദി! നിങ്ങളുടെ അനുഗ്രഹം സ്നേഹപൂർവ്വം ചേർത്തിരിക്കുന്നു.",
      formStorageNote: "കുറിപ്പ്: ആശംസകൾ ഈ ഉപകരണത്തിൽ സൂക്ഷിക്കുന്നു.",
      blessingSingular: "ആശംസ",
      blessingPlural: "ആശംസകൾ",
      attendingCount: "എത്തുന്നു",
      attendingBadge: "എത്തുന്നു",
      seedName: "ഇരു കുടുംബങ്ങളും",
      seedMsg:
        "ജയശ്രീയുടെയും ജിജിത്ത് രാഗിന്റെയും പുതിയ ജീവിതയാത്രയിൽ അനുഗ്രഹാശംസകൾ നേരാൻ നിങ്ങളുടെ സാന്നിധ്യം സ്നേഹപൂർവ്വം പ്രതീക്ഷിക്കുന്നു.",
      blessingsClosingNote:
        "നിങ്ങളുടെ സാന്നിധ്യവും അനുഗ്രഹവുമാണ് ഞങ്ങൾക്ക് ഏറ്റവും വിലപ്പെട്ട സമ്മാനം.",
      footerKicker: "സ്നേഹത്തോടെ, രണ്ട് കുടുംബങ്ങളിൽ നിന്നും",
      brideFamilyTag: "വധുവിന്റെ കുടുംബം",
      groomFamilyTag: "വരന്റെ കുടുംബം",
      groomParentsPair: "ശ്രീ അപ്പുണ്ണി പി.സി. & ശ്രീമതി ഷൈലജ",
      footerQuote: "അനുഗ്രഹങ്ങൾ ഞങ്ങളുടെ വഴി പ്രകാശിപ്പിക്കട്ടെ",
      lightboxCloseAria: "അടയ്ക്കുക",
      lightboxPrevAria: "മുമ്പത്തെ ചിത്രം",
      lightboxNextAria: "അടുത്ത ചിത്രം",
      icsSummary: "ജയശ്രീ & ജിജിത്ത് രാഗ് — വിവാഹ മുഹൂർത്തം",
      icsLocation: "ശ്രീ. തിരുമാന്ധാംകുന്ന് ഭഗവതി ക്ഷേത്രം\\, അങ്ങാടിപ്പുറം\\, മലപ്പുറം",
      icsDescription:
        "ദൈവാനുഗ്രഹത്തോടെ ജയശ്രീയുടെയും ജിജിത്ത് രാഗിന്റെയും വിവാഹ മുഹൂർത്തത്തിലും തുടർന്ന് പെരിന്തൽമണ്ണ അലങ്കാർ ഓഡിറ്റോറിയത്തിലെ വിവാഹസൽക്കാരത്തിലും പങ്കുകൊള്ളുവാൻ ക്ഷണിക്കുന്നു.",
    },
  };

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "en" || saved === "ml") return saved;
    } catch {
      /* ignore storage access errors */
    }
    return document.documentElement.getAttribute("data-default-lang") === "ml" ? "ml" : "en";
  }

  let currentLang = getSavedLang();
  let currentGalleryIdx = null;
  let viewingOriginalCard = false;

  /* ------------------------------------------------------------------------
   * Opening Silk Curtain
   * ------------------------------------------------------------------------ */
  const opening = document.getElementById("openingCurtain");
  if (opening) {
    if (prefersReducedMotion) {
      opening.remove();
    } else {
      document.body.style.overflow = "hidden";
      let closed = false;

      const dismissCurtain = function () {
        if (closed) return;
        closed = true;
        opening.classList.add("open");
        window.setTimeout(function () {
          document.body.style.overflow = "";
          opening.remove();
        }, 1350);
      };

      const autoTimer = window.setTimeout(dismissCurtain, 2400);
      opening.addEventListener("click", function () {
        window.clearTimeout(autoTimer);
        dismissCurtain();
      });
    }
  }

  /* ------------------------------------------------------------------------
   * Populate Mandala Backdrop SVGs
   * ------------------------------------------------------------------------ */
  document.querySelectorAll(".hero-mandala").forEach(function (svg) {
    const ns = "http://www.w3.org/2000/svg";
    const g = document.createElementNS(ns, "g");
    g.setAttribute("fill", "none");
    g.setAttribute("stroke", "#CDA75D");
    g.setAttribute("stroke-width", "1");

    const rings = [
      { r: "188", op: "0.9" },
      { r: "176", op: "0.5", dash: "2 6" },
      { r: "122", op: "0.6" },
      { r: "46", op: "0.8" },
      { r: "20", op: "0.9" },
    ];

    rings.forEach(function (ring) {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", "200");
      c.setAttribute("cy", "200");
      c.setAttribute("r", ring.r);
      c.setAttribute("stroke-opacity", ring.op);
      if (ring.dash) c.setAttribute("stroke-dasharray", ring.dash);
      g.appendChild(c);
    });

    for (let i = 0; i < 24; i++) {
      const a = (i * 15 * Math.PI) / 180;
      const cx = (200 + 138 * Math.cos(a)).toFixed(2);
      const cy = (200 + 138 * Math.sin(a)).toFixed(2);
      const el = document.createElementNS(ns, "ellipse");
      el.setAttribute("cx", cx);
      el.setAttribute("cy", cy);
      el.setAttribute("rx", "10");
      el.setAttribute("ry", "34");
      el.setAttribute("transform", "rotate(" + (i * 15 + 90) + " " + cx + " " + cy + ")");
      g.appendChild(el);
    }

    for (let i = 0; i < 16; i++) {
      const a = ((i * 22.5 + 11.25) * Math.PI) / 180;
      const cx = (200 + 82 * Math.cos(a)).toFixed(2);
      const cy = (200 + 82 * Math.sin(a)).toFixed(2);
      const el = document.createElementNS(ns, "ellipse");
      el.setAttribute("cx", cx);
      el.setAttribute("cy", cy);
      el.setAttribute("rx", "8");
      el.setAttribute("ry", "26");
      el.setAttribute("transform", "rotate(" + (i * 22.5 + 101.25) + " " + cx + " " + cy + ")");
      g.appendChild(el);
    }

    const core = document.createElementNS(ns, "circle");
    core.setAttribute("cx", "200");
    core.setAttribute("cy", "200");
    core.setAttribute("r", "8");
    core.setAttribute("fill", "#CDA75D");
    core.setAttribute("opacity", "0.9");

    svg.appendChild(g);
    svg.appendChild(core);
  });

  /* ------------------------------------------------------------------------
   * Falling Gold Petals in Hero
   * ------------------------------------------------------------------------ */
  const heroSection = document.getElementById("top");
  if (heroSection && !prefersReducedMotion) {
    const petalCount = window.innerWidth < 640 ? 10 : 16;
    for (let i = 0; i < petalCount; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      const size = 5 + ((i * 13) % 8);
      p.style.left = ((i * 61 + 7) % 100) + "%";
      p.style.width = size + "px";
      p.style.height = size * 1.4 + "px";
      p.style.animationDelay = ((i * 1.7) % 12).toFixed(1) + "s";
      p.style.animationDuration = (11 + ((i * 7) % 9)).toFixed(1) + "s";
      p.style.setProperty("--petal-drift", (((i * 47) % 160) - 80).toFixed(0) + "px");
      p.style.setProperty("--petal-opacity", (0.35 + ((i * 17) % 40) / 100).toFixed(2));
      heroSection.appendChild(p);
    }
  }

  /* ------------------------------------------------------------------------
   * Sticky Navigation, Scroll Spy, Mobile Menu & Back to Top
   * ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const navBurger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileMenuClose = document.getElementById("mobileMenuClose");
  const backToTop = document.getElementById("backToTop");

  const sectionIds = navLinks
    .map(function (link) {
      return (link.getAttribute("href") || "").replace(/^#/, "");
    })
    .filter(Boolean);

  function syncScrollState() {
    const y = window.scrollY;
    if (header) header.classList.toggle("nav-solid", y > 50);
    if (backToTop) backToTop.classList.toggle("is-visible", y > 600);

    const pos = y + window.innerHeight * 0.32;
    let current = sectionIds[0] || "";
    sectionIds.forEach(function (id) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= pos) current = id;
    });

    navLinks.forEach(function (link) {
      const target = (link.getAttribute("href") || "").replace(/^#/, "");
      link.classList.toggle("active", target === current);
    });
  }

  window.addEventListener("scroll", syncScrollState, { passive: true });
  syncScrollState();

  function openMobileMenu() {
    if (!mobileMenu || !navBurger) return;
    mobileMenu.classList.remove("hidden-m");
    mobileMenu.setAttribute("aria-hidden", "false");
    navBurger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    if (!mobileMenu || !navBurger) return;
    mobileMenu.classList.add("hidden-m");
    mobileMenu.setAttribute("aria-hidden", "true");
    navBurger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (navBurger) navBurger.addEventListener("click", openMobileMenu);
  if (mobileMenuClose) mobileMenuClose.addEventListener("click", closeMobileMenu);

  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const navBrandBtn = document.getElementById("navBrandBtn");
  if (navBrandBtn) {
    navBrandBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
   * Countdown Timer to Muhurtham (2027-02-07 09:00 IST)
   * ------------------------------------------------------------------------ */
  const targetTimestamp = new Date("2027-02-07T09:00:00+05:30").getTime();
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMins = document.getElementById("cdMins");
  const cdSecs = document.getElementById("cdSecs");
  const countdownGrid = document.getElementById("countdownGrid");

  function updateCountdown() {
    const dict = I18N[currentLang];
    const diff = targetTimestamp - Date.now();

    if (diff <= 0) {
      if (countdownGrid) {
        countdownGrid.innerHTML = '<div class="cd-live-msg">' + dict.celebrating + "</div>";
      }
      return;
    }

    if (!cdDays || !cdHours || !cdMins || !cdSecs) return;
    const s = Math.floor(diff / 1000);
    cdDays.textContent = String(Math.floor(s / 86400));
    cdHours.textContent = String(Math.floor((s % 86400) / 3600)).padStart(2, "0");
    cdMins.textContent = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    cdSecs.textContent = String(s % 60).padStart(2, "0");
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
   * Calendar (.ics) Download
   * ------------------------------------------------------------------------ */
  function downloadICS() {
    const dict = I18N[currentLang];
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//JJ Wedding//Invite//EN",
      "BEGIN:VEVENT",
      "UID:jayasree-jijith-2027@wedding",
      "DTSTAMP:20261223T000000Z",
      "DTSTART;TZID=Asia/Kolkata:20270207T090000",
      "DTEND;TZID=Asia/Kolkata:20270207T103000",
      "SUMMARY:" + dict.icsSummary,
      "LOCATION:" + dict.icsLocation,
      "DESCRIPTION:" + dict.icsDescription,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jayasree-jijith-wedding.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  document.querySelectorAll("[data-save-date]").forEach(function (btn) {
    btn.addEventListener("click", downloadICS);
  });

  /* ------------------------------------------------------------------------
   * Scroll Reveal Animations
   * ------------------------------------------------------------------------ */
  const revealTargets = document.querySelectorAll(".reveal");
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealTargets.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("revealed");
    });
  }

  /* ------------------------------------------------------------------------
   * Moments Lightbox & Original Printed Card Modal
   * ------------------------------------------------------------------------ */
  const galleryTriggers = Array.from(document.querySelectorAll("[data-gallery-index]"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const viewOriginalCardBtn = document.getElementById("viewOriginalCardBtn");

  let lastFocusedEl = null;

  function getGalleryItem(idx) {
    const btn = galleryTriggers[idx];
    if (!btn) return null;
    const img = btn.querySelector("img");
    return {
      src: btn.getAttribute("data-src") || (img ? img.getAttribute("src") : ""),
      alt: img ? img.getAttribute("alt") || "" : "",
      caption: btn.getAttribute("data-caption") || "",
    };
  }

  function showLightboxImage(src, alt, caption, showArrows) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
    if (lightboxPrev) lightboxPrev.hidden = !showArrows;
    if (lightboxNext) lightboxNext.hidden = !showArrows;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function openGalleryAt(idx) {
    const item = getGalleryItem(idx);
    if (!item) return;
    lastFocusedEl = document.activeElement;
    currentGalleryIdx = idx;
    viewingOriginalCard = false;
    showLightboxImage(item.src, item.alt, item.caption, galleryTriggers.length > 1);
    if (lightboxClose) lightboxClose.focus();
  }

  function stepGallery(delta) {
    if (currentGalleryIdx === null || galleryTriggers.length === 0) return;
    const nextIdx = (currentGalleryIdx + delta + galleryTriggers.length) % galleryTriggers.length;
    currentGalleryIdx = nextIdx;
    const item = getGalleryItem(nextIdx);
    if (item) showLightboxImage(item.src, item.alt, item.caption, true);
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    currentGalleryIdx = null;
    viewingOriginalCard = false;
    if (lightboxImg) lightboxImg.src = "";
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  galleryTriggers.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const idx = Number(btn.getAttribute("data-gallery-index"));
      openGalleryAt(idx);
    });
  });

  if (viewOriginalCardBtn) {
    viewOriginalCardBtn.addEventListener("click", function () {
      const dict = I18N[currentLang];
      lastFocusedEl = document.activeElement;
      currentGalleryIdx = null;
      viewingOriginalCard = true;
      const src = viewOriginalCardBtn.getAttribute("data-card-src");
      if (src) {
        showLightboxImage(src, dict.originalCardAlt, dict.originalCardCaption, false);
        if (lightboxClose) lightboxClose.focus();
      }
    });
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", function (e) {
      e.stopPropagation();
      stepGallery(-1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", function (e) {
      e.stopPropagation();
      stepGallery(1);
    });
  }
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeLightbox();
      if (mobileMenu && !mobileMenu.classList.contains("hidden-m")) {
        closeMobileMenu();
      }
    } else if (lightbox && !lightbox.hidden && currentGalleryIdx !== null) {
      if (e.key === "ArrowRight") stepGallery(1);
      if (e.key === "ArrowLeft") stepGallery(-1);
    }
  });

  /* ------------------------------------------------------------------------
   * Blessings & Wishes Wall (localStorage-backed)
   * ------------------------------------------------------------------------ */
  const blessingForm = document.getElementById("blessingForm");
  const blessingNameInput = document.getElementById("blessingName");
  const blessingMsgInput = document.getElementById("blessingMsg");
  const blessingAttendingInput = document.getElementById("blessingAttending");
  const blessingToast = document.getElementById("blessingToast");
  const wishesCountText = document.getElementById("wishesCountText");
  const wishesList = document.getElementById("wishesList");

  function loadWishes() {
    try {
      const raw = localStorage.getItem(WISHES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      /* ignore storage access errors */
    }
    return [{ isSeed: true, at: 0, attending: true }];
  }

  function saveWishes(items) {
    try {
      localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore storage access errors */
    }
  }

  function renderWishes(items) {
    if (!wishesList || !wishesCountText) return;
    const dict = I18N[currentLang];
    const isMl = currentLang === "ml";

    const total = items.length;
    const attendingTotal = items.filter(function (w) {
      return Boolean(w.attending);
    }).length;

    wishesCountText.textContent =
      total +
      " " +
      (total === 1 ? dict.blessingSingular : dict.blessingPlural) +
      " · " +
      attendingTotal +
      " " +
      dict.attendingCount;

    wishesList.innerHTML = "";
    items.forEach(function (w) {
      const displayName = w.isSeed ? dict.seedName : w.name;
      const displayMsg = w.isSeed ? dict.seedMsg : w.msg;

      const card = document.createElement("article");
      card.className = "wish-card";

      const head = document.createElement("div");
      head.className = "wish-head";
      head.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-8-4.9-8-10.4C4 6.9 6.4 5 8.8 5c1.5 0 2.6.8 3.2 1.9C12.6 5.8 13.7 5 15.2 5 17.6 5 20 6.9 20 10.1c0 5.5-8 10.4-8 10.4Z"/></svg>';

      const author = document.createElement("p");
      author.className = "wish-author";
      author.textContent = displayName;
      head.appendChild(author);

      if (w.attending) {
        const badge = document.createElement("span");
        badge.className = "wish-badge";
        badge.textContent = dict.attendingBadge;
        head.appendChild(badge);
      }

      const body = document.createElement("p");
      body.className = "wish-msg";
      body.textContent = isMl ? displayMsg : "\u201C" + displayMsg + "\u201D";

      card.appendChild(head);
      card.appendChild(body);

      if (w.at > 0) {
        const dt = document.createElement("p");
        dt.className = "wish-date";
        dt.textContent = new Date(w.at).toLocaleDateString(isMl ? "ml-IN" : "en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
        card.appendChild(dt);
      }

      wishesList.appendChild(card);
    });
  }

  let wishes = loadWishes();

  if (blessingForm && blessingNameInput && blessingMsgInput && blessingAttendingInput) {
    blessingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const nameVal = blessingNameInput.value.trim();
      const msgVal = blessingMsgInput.value.trim();
      if (!nameVal || !msgVal) return;

      wishes = [
        {
          name: nameVal,
          msg: msgVal,
          at: Date.now(),
          attending: blessingAttendingInput.checked,
        },
      ].concat(wishes);

      saveWishes(wishes);
      renderWishes(wishes);

      blessingNameInput.value = "";
      blessingMsgInput.value = "";

      if (blessingToast) {
        blessingToast.hidden = false;
        window.setTimeout(function () {
          blessingToast.hidden = true;
        }, 3200);
      }
    });
  }

  /* ------------------------------------------------------------------------
   * Instant Language Switching & Persistence
   * ------------------------------------------------------------------------ */
  const langButtons = Array.from(document.querySelectorAll("[data-lang-btn]"));
  const metaDesc = document.querySelector('meta[name="description"]');

  function applyLanguage(nextLang, persist) {
    const lang = nextLang === "ml" ? "ml" : "en";
    currentLang = lang;
    const dict = I18N[lang];

    document.documentElement.lang = lang;
    document.title = dict.pageTitle;
    if (metaDesc) metaDesc.setAttribute("content", dict.pageDesc);

    if (persist) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        /* ignore storage access errors */
      }
    }

    langButtons.forEach(function (btn) {
      const active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-alt");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("title", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-caption]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-caption");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("data-caption", dict[key]);
      }
    });

    updateCountdown();
    renderWishes(wishes);

    if (lightbox && !lightbox.hidden) {
      if (viewingOriginalCard && lightboxImg && lightboxCaption) {
        lightboxImg.alt = dict.originalCardAlt;
        lightboxCaption.textContent = dict.originalCardCaption;
      } else if (currentGalleryIdx !== null) {
        const item = getGalleryItem(currentGalleryIdx);
        if (item && lightboxImg && lightboxCaption) {
          lightboxImg.alt = item.alt;
          lightboxCaption.textContent = item.caption;
        }
      }
    }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetLang = btn.getAttribute("data-lang-btn");
      if (targetLang === "en" || targetLang === "ml") {
        applyLanguage(targetLang, true);
      }
    });
  });

  // Apply initial language without overwriting default preference on first visit
  applyLanguage(currentLang, false);
})();
