const serviceImages = [
  '/service-ppp.jpg',
  '/service-nivel.jpg',
  '/service-koberec.jpg',
  '/service-polo.jpg',
]

const galleryImages = [
  '/gallery-vinyl.jpg',
  '/gallery-pvc.jpg',
  '/service-nivel.jpg',
]

export const languages = [
  { code: 'hu', label: 'HU' },
  { code: 'sk', label: 'SK' },
  { code: 'en', label: 'EN' },
]

export const siteContent = {
  sk: {
    metaTitle: 'Profesionálna pokládka podláh | AdLiPodlahy',
    metaDescription:
      'AdLiPodlahy ponúka kompletné podlahárske služby: predpríprava, nivelizácia, pokládka kobercov, PVC a vinylových podláh.',
    navAriaLabel: 'Hlavná navigácia',
    footerNavAriaLabel: 'Sekcie stránky',
    callLabel: 'Zavolať',
    navLinks: [
      { href: '#services', label: 'Služby' },
      { href: '#references', label: 'Referencie' },
      { href: '#about', label: 'O nás' },
      { href: '#contact', label: 'Kontakt' },
    ],
    hero: {
      imageAlt: 'Detail kvalitne zrealizovanej podlahy v modernom interiéri',
      eyebrow: 'Profesionálna pokládka podláh',
      title: 'Kompletné podlahárske služby pre byty, domy aj komerčné priestory.',
      description:
        'Ponúkame predprípravu, nivelizáciu a pokládku kobercov, PVC a vinylových podláh. Zaručujeme vysokú kvalitu, precíznosť a bezplatnú cenovú ponuku.',
      primaryCta: 'Bezplatná cenová ponuka',
      secondaryCta: 'Pozrieť referencie',
      stats: [
        { label: 'Služby', value: 'Kompletne' },
        { label: 'Pôsobnosť', value: 'Celý región' },
        { label: 'Kontakt', value: 'Rýchlo a priamo' },
      ],
    },
    services: {
      eyebrow: 'Služby',
      title: 'Od predprípravy až po finálnu pokládku podlahy.',
      description:
        'Realizujeme kompletné podlahárske práce vrátane prípravy podkladu, nivelizácie a samotnej pokládky. Pracujeme precízne a s dôrazom na vysokú kvalitu každého detailu.',
      items: [
        {
          title: 'Predpríprava podkladu',
          description:
            'Dôkladná príprava povrchu pred pokládkou, aby mala výsledná podlaha správnu stabilitu a dlhú životnosť.',
          image: serviceImages[0],
        },
        {
          title: 'Nivelizácia',
          description:
            'Zabezpečíme rovný a technicky pripravený podklad pre PVC, koberce aj vinylové podlahy.',
          image: serviceImages[1],
        },
        {
          title: 'Koberce, PVC a vinyl',
          description:
            'Pokládka kobercov v pásoch aj štvorcoch, PVC v pásoch aj štvorcoch a moderných vinylových podláh.',
          image: serviceImages[2],
          mediaFit: 'contain',
        },
        {
          title: 'Precízna realizácia',
          description:
            'Každú zákazku realizujeme s dôrazom na detail, čistotu práce a vysokú kvalitu finálneho výsledku.',
          image: serviceImages[3],
        },
      ],
    },
    gallery: {
      eyebrow: 'Referencie',
      title: 'Ukážky realizácií, kde rozhodovali presnosť a materiál.',
      description:
        'Pri každom projekte sledujeme čistotu detailov, správne napojenia a dlhodobú odolnosť. To je rozdiel, ktorý je vidieť aj cítiť pri každodennom používaní.',
      items: [
        {
          title: 'Vinylové podlahy',
          description:
            'Moderné riešenie s čistým detailom, presnou pokládkou a dôrazom na dlhodobú odolnosť.',
          image: galleryImages[0],
        },
        {
          title: 'PVC v pásoch a štvorcoch',
          description:
            'Funkčné riešenie pre domácnosti aj komerčné priestory s dôrazom na kvalitne pripravený podklad.',
          image: galleryImages[1],
        },
        {
          title: 'Predpríprava a nivelizácia',
          description:
            'Správna príprava je základ kvalitnej podlahy. Práve jej venujeme maximálnu presnosť.',
          image: galleryImages[2],
        },
      ],
    },
    about: {
      eyebrow: 'O nás',
      title: 'AdLiPodlahy prináša poctivé podlahárske práce bez zbytočných komplikácií.',
      paragraphs: [
        'Zameriavame sa na kompletné podlahárske služby: predprípravu, nivelizáciu a pokládku kobercov, PVC aj vinylových podláh. Každú zákazku riešime prakticky, čisto a presne.',
        'Pôsobíme v celom regióne a klientom prinášame spoľahlivú realizáciu s dôrazom na kvalitu spracovania a korektnú komunikáciu od prvého kontaktu až po odovzdanie práce.',
      ],
      reasonsTitle: 'Prečo si nás vybrať',
      reasons: [
        'Kompletný servis od prípravy podkladu po pokládku.',
        'Koberce, PVC aj vinyl v pásoch aj štvorcoch.',
        'Vysoká kvalita a precízne spracovanie každej zákazky.',
      ],
      processTitle: 'Ako pracujeme',
      process: [
        '1. Dohodneme si zadanie a pripravíme cenovú ponuku.',
        '2. Zrealizujeme predprípravu a nivelizáciu podkladu.',
        '3. Presne položíme vybraný typ podlahy a odovzdáme hotovú prácu.',
      ],
      noteTitle: 'Bezplatná cenová ponuka a realizácia podľa dohody.',
      noteDescription:
        'Ak hľadáte spoľahlivého podlahára v regióne, ozvite sa nám telefonicky alebo e-mailom.',
    },
    contact: {
      eyebrow: 'Kontakt',
      title: 'Potrebujete cenovú ponuku na pokládku podlahy?',
      description:
        'Kontaktujte AdLiPodlahy. Ponúkame predprípravu, nivelizáciu, pokládku kobercov, PVC a vinylových podláh. Cenovú ponuku pripravíme bezplatne.',
      primaryPhone: '0914 266 221',
      email: 'adlipodlahy@outlook.com',
      cards: [
        {
          title: 'Telefón',
          value: '0914 266 221',
          description: 'Hlavný kontakt pre obhliadku, otázky a cenovú ponuku.',
        },
        {
          title: 'Telefón 2',
          value: '0905 752 553',
          description: 'Alternatívny kontakt, ak potrebujete rýchlu odpoveď.',
        },
        {
          title: 'E-mail',
          value: 'adlipodlahy@outlook.com',
          description: 'Pošlite zadanie, fotky priestoru alebo orientačný rozsah prác.',
        },
        {
          title: 'Služby',
          value: 'Predpríprava, nivelizácia, pokládka',
          description: 'Koberce, PVC a vinylové podlahy v celom regióne.',
        },
      ],
    },
    footerTagline:
      'Profesionálna pokládka podláh, predpríprava, nivelizácia, PVC, koberce a vinyl.',
  },
  hu: {
    metaTitle: 'Professzionális padlóburkolás | AdLiPodlahy',
    metaDescription:
      'Az AdLiPodlahy teljes körű padlóburkolási szolgáltatásokat kínál: előkészítés, aljzatkiegyenlítés, szőnyeg, PVC és vinyl burkolatok fektetése.',
    navAriaLabel: 'Fő navigáció',
    footerNavAriaLabel: 'Oldalszekciók',
    callLabel: 'Hívás',
    navLinks: [
      { href: '#services', label: 'Szolgáltatások' },
      { href: '#references', label: 'Referenciák' },
      { href: '#about', label: 'Rólunk' },
      { href: '#contact', label: 'Kapcsolat' },
    ],
    hero: {
      imageAlt: 'Minőségi padlóburkolat részlete modern enteriőrben',
      eyebrow: 'Professzionális padlóburkolás',
      title: 'Komplett padlóburkolási szolgáltatás lakásokba, házakba és üzleti terekbe.',
      description:
        'Vállalunk előkészítést, aljzatkiegyenlítést, valamint szőnyeg, PVC és vinyl padlók fektetését. Magas minőséget, precizitást és ingyenes árajánlatot biztosítunk.',
      primaryCta: 'Ingyenes árajánlat',
      secondaryCta: 'Referenciák megtekintése',
      stats: [
        { label: 'Szolgáltatás', value: 'Teljes körű' },
        { label: 'Terület', value: 'Teljes régió' },
        { label: 'Kapcsolat', value: 'Gyors és közvetlen' },
      ],
    },
    services: {
      eyebrow: 'Szolgáltatások',
      title: 'Az előkészítéstől a végső burkolásig egy kézben.',
      description:
        'Komplett padlóburkolási munkákat végzünk, az aljzat előkészítésétől és kiegyenlítésétől egészen a pontos kivitelezésig. Minden részletnél a minőségre figyelünk.',
      items: [
        {
          title: 'Aljzat előkészítés',
          description:
            'Gondos felület-előkészítés a burkolás előtt, hogy a kész padló stabil és tartós legyen.',
          image: serviceImages[0],
        },
        {
          title: 'Aljzatkiegyenlítés',
          description:
            'Sík és műszakilag megfelelő alapot készítünk PVC, szőnyeg és vinyl padlókhoz.',
          image: serviceImages[1],
        },
        {
          title: 'Szőnyeg, PVC és vinyl',
          description:
            'Szőnyeg tekercses és lapos kivitelben, PVC tekercses és lapos kivitelben, valamint modern vinyl burkolatok fektetése.',
          image: serviceImages[2],
          mediaFit: 'contain',
        },
        {
          title: 'Precíz kivitelezés',
          description:
            'Minden munkát részletgazdagon, tisztán és magas minőségben végzünk el.',
          image: serviceImages[3],
        },
      ],
    },
    gallery: {
      eyebrow: 'Referenciák',
      title: 'Munkák, ahol a pontosság és az anyagminőség döntött.',
      description:
        'Minden projektnél figyelünk a tiszta részletekre, a helyes illesztésekre és a hosszú távú tartósságra. Ez az a különbség, ami a használat során is érezhető.',
      items: [
        {
          title: 'Vinyl padlók',
          description: 'Modern megoldás tiszta részletekkel, pontos fektetéssel és tartós eredménnyel.',
          image: galleryImages[0],
        },
        {
          title: 'PVC tekercsben és lapokban',
          description:
            'Praktikus megoldás otthonokba és üzleti terekbe, gondosan előkészített aljzattal.',
          image: galleryImages[1],
        },
        {
          title: 'Előkészítés és kiegyenlítés',
          description: 'A minőségi padló alapja a jó előkészítés. Ezt kiemelt pontossággal végezzük.',
          image: galleryImages[2],
        },
      ],
    },
    about: {
      eyebrow: 'Rólunk',
      title: 'Az AdLiPodlahy megbízható padlóburkolási munkát nyújt felesleges komplikációk nélkül.',
      paragraphs: [
        'Teljes körű padlóburkolási szolgáltatásokra specializálódtunk: előkészítésre, aljzatkiegyenlítésre, valamint szőnyeg, PVC és vinyl burkolatok fektetésére. Minden munkát tisztán, pontosan és gyakorlatiasan végzünk.',
        'Az egész régióban dolgozunk, és ügyfeleinknek megbízható kivitelezést nyújtunk magas minőségben, korrekt kommunikációval az első kapcsolatfelvételtől az átadásig.',
      ],
      reasonsTitle: 'Miért minket válasszon',
      reasons: [
        'Teljes körű szolgáltatás az előkészítéstől a burkolásig.',
        'Szőnyeg, PVC és vinyl tekercses és lapos kivitelben is.',
        'Magas minőség és precíz kivitelezés minden munkánál.',
      ],
      processTitle: 'Hogyan dolgozunk',
      process: [
        '1. Egyeztetjük az igényeket és elkészítjük az árajánlatot.',
        '2. Elvégezzük az előkészítést és az aljzatkiegyenlítést.',
        '3. Pontosan lefektetjük a kiválasztott burkolatot és átadjuk a kész munkát.',
      ],
      noteTitle: 'Ingyenes árajánlat és kivitelezés egyeztetés szerint.',
      noteDescription: 'Ha megbízható padlóburkolót keres a régióban, hívjon vagy írjon nekünk.',
    },
    contact: {
      eyebrow: 'Kapcsolat',
      title: 'Árajánlatot szeretne padlóburkolásra?',
      description:
        'Lépjen kapcsolatba az AdLiPodlahy-val. Előkészítést, aljzatkiegyenlítést, valamint szőnyeg, PVC és vinyl padlók fektetését vállaljuk. Az árajánlat ingyenes.',
      primaryPhone: '0914 266 221',
      email: 'adlipodlahy@outlook.com',
      cards: [
        {
          title: 'Telefon',
          value: '0914 266 221',
          description: 'Elsődleges elérhetőség helyszíni felméréshez, kérdésekhez és árajánlathoz.',
        },
        {
          title: 'Telefon 2',
          value: '0905 752 553',
          description: 'Másodlagos elérhetőség, ha gyors választ szeretne.',
        },
        {
          title: 'E-mail',
          value: 'adlipodlahy@outlook.com',
          description: 'Küldje el az igényt, fotókat vagy a munka hozzávetőleges terjedelmét.',
        },
        {
          title: 'Szolgáltatások',
          value: 'Előkészítés, kiegyenlítés, burkolás',
          description: 'Szőnyeg, PVC és vinyl padlók a teljes régióban.',
        },
      ],
    },
    footerTagline:
      'Professzionális padlóburkolás, előkészítés, aljzatkiegyenlítés, PVC, szőnyeg és vinyl.',
  },
  en: {
    metaTitle: 'Professional Flooring Installation | AdLiPodlahy',
    metaDescription:
      'AdLiPodlahy provides complete flooring services: surface preparation, leveling, carpet, PVC and vinyl flooring installation.',
    navAriaLabel: 'Main navigation',
    footerNavAriaLabel: 'Page sections',
    callLabel: 'Call',
    navLinks: [
      { href: '#services', label: 'Services' },
      { href: '#references', label: 'References' },
      { href: '#about', label: 'About' },
      { href: '#contact', label: 'Contact' },
    ],
    hero: {
      imageAlt: 'Detail of a professionally installed floor in a modern interior',
      eyebrow: 'Professional flooring installation',
      title: 'Complete flooring services for homes, houses and commercial spaces.',
      description:
        'We offer surface preparation, floor leveling, and installation of carpets, PVC and vinyl flooring. We deliver high quality, precision and a free quotation.',
      primaryCta: 'Free quotation',
      secondaryCta: 'View references',
      stats: [
        { label: 'Service', value: 'Full scope' },
        { label: 'Coverage', value: 'Whole region' },
        { label: 'Contact', value: 'Fast and direct' },
      ],
    },
    services: {
      eyebrow: 'Services',
      title: 'From preparation to final flooring installation.',
      description:
        'We handle complete flooring work including surface preparation, leveling and final installation. Every detail is completed with care and precision.',
      items: [
        {
          title: 'Surface preparation',
          description:
            'Careful preparation before installation to ensure the finished floor is stable and durable.',
          image: serviceImages[0],
        },
        {
          title: 'Floor leveling',
          description:
            'We create a level and technically sound base for PVC, carpets and vinyl flooring.',
          image: serviceImages[1],
        },
        {
          title: 'Carpets, PVC and vinyl',
          description:
            'Installation of carpets in rolls and tiles, PVC in rolls and tiles, and modern vinyl flooring.',
          image: serviceImages[2],
          mediaFit: 'contain',
        },
        {
          title: 'Precise execution',
          description:
            'Every job is completed with attention to detail, clean workmanship and high final quality.',
          image: serviceImages[3],
        },
      ],
    },
    gallery: {
      eyebrow: 'References',
      title: 'Examples of projects where precision and material quality mattered.',
      description:
        'On every project we focus on clean detailing, correct transitions and long-term durability. That difference is visible and noticeable in daily use.',
      items: [
        {
          title: 'Vinyl flooring',
          description: 'A modern solution with clean detailing, precise installation and lasting performance.',
          image: galleryImages[0],
        },
        {
          title: 'PVC in rolls and tiles',
          description:
            'A practical solution for homes and commercial spaces, built on a properly prepared base.',
          image: galleryImages[1],
        },
        {
          title: 'Preparation and leveling',
          description: 'A quality floor starts with proper preparation, and that is where our precision begins.',
          image: galleryImages[2],
        },
      ],
    },
    about: {
      eyebrow: 'About',
      title: 'AdLiPodlahy delivers reliable flooring work without unnecessary complications.',
      paragraphs: [
        'We focus on complete flooring services: preparation, leveling, and installation of carpets, PVC and vinyl flooring. Every job is handled in a practical, clean and precise way.',
        'We work across the whole region and provide dependable execution, strong workmanship and clear communication from the first contact to handover.',
      ],
      reasonsTitle: 'Why choose us',
      reasons: [
        'Complete service from base preparation to final installation.',
        'Carpets, PVC and vinyl in both rolls and tiles.',
        'High quality and precise workmanship on every project.',
      ],
      processTitle: 'How we work',
      process: [
        '1. We discuss the project and prepare a quotation.',
        '2. We complete preparation and floor leveling.',
        '3. We install the selected flooring accurately and hand over the finished work.',
      ],
      noteTitle: 'Free quotation and execution by agreement.',
      noteDescription: 'If you need a reliable flooring specialist in the region, call or email us.',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Need a quotation for flooring installation?',
      description:
        'Contact AdLiPodlahy. We provide preparation, leveling, and installation of carpets, PVC and vinyl flooring. Quotations are free.',
      primaryPhone: '0914 266 221',
      email: 'adlipodlahy@outlook.com',
      cards: [
        {
          title: 'Phone',
          value: '0914 266 221',
          description: 'Main contact for site visits, questions and quotations.',
        },
        {
          title: 'Phone 2',
          value: '0905 752 553',
          description: 'Secondary contact if you need a quick response.',
        },
        {
          title: 'Email',
          value: 'adlipodlahy@outlook.com',
          description: 'Send your request, site photos or an approximate scope of work.',
        },
        {
          title: 'Services',
          value: 'Preparation, leveling, installation',
          description: 'Carpet, PVC and vinyl flooring throughout the region.',
        },
      ],
    },
    footerTagline:
      'Professional flooring installation, preparation, leveling, PVC, carpets and vinyl.',
  },
}
