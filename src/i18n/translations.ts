import type { LanguageCode } from './FlagIcons';
import type { CategoryId, VehicleId } from '../data/catalogTypes';

export interface TranslationBundle {
  pageTitles: {
    inici: string;
    cataleg: string;
    quisom: string;
    blog: string;
    contacte: string;
  };
  toast: {
    addedToCartSuffix: string;
  };
  cartPrefill: {
    header: string;
    homolPrefix: string;
    footer: string;
  };
  disclaimerBanner: {
    badge: string;
    beforeHighlight: string;
    highlight: string;
    afterHighlight: string;
    companyTag: string;
    closeAria: string;
    closeTitle: string;
  };
  navbar: {
    subtitle: string;
    links: {
      inici: string;
      cataleg: string;
      quisom: string;
      blog: string;
      contacte: string;
    };
    downloadCatalogFull: string;
    downloadCatalogShort: string;
    cart: string;
    cartTitle: string;
    cartAria: string;
    menuAria: string;
    emergencyLine: string;
    languageAria: string;
  };
  hero: {
    h1Part1: string;
    h1Highlight: string;
    h1Part2: string;
    introBeforeBrand: string;
    introMid: string;
    introBold: string;
    ecuTitle: string;
    ecuBodyBefore: string;
    ecuBodyBold: string;
    ecuBodyAfter: string;
    ctaCatalog: string;
    ctaDyno: string;
    ctaBulletins: string;
    trust1: string;
    trust2: string;
    trust3: string;
    stats: { value: string; label: string; detail: string }[];
    dynoBadge1: string;
    dynoBadge2: string;
    dynoBadge3: string;
    telemetryTitle: string;
    boostSuffix: string;
    modelLabel: string;
    stockLabel: string;
    afterLabel: string;
    clickHint: string;
    stageTabs: { stage1: string; stage2: string; stage3: string };
    metricBefore: string;
    metricAfter: string;
    metricTorque: string;
    dynoFooter: string;
  };
  about: {
    title: string;
    subtitleBefore: string;
    subtitleAfter: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    storyP3: string;
    teamPhotoTitle: string;
    teamPhotoDescBefore: string;
    teamPhotoDescAfter: string;
    teamLocation: string;
    certEyebrow: string;
    certHeading: string;
    certCards: {
      tag: string;
      title: string;
      desc: string;
      bullets: string[];
    }[];
    pillarsHeading: string;
    values: { title: string; desc: string }[];
    auditedLabel: string;
    facilitiesHeading: string;
    facilities: { title: string; description: string; tag: string }[];
    availableTeams: string;
    priorBooking: string;
    teamHeading: string;
    teamSubtitle: string;
    teamMembers: { name: string; role: string; experience: string; badge: string }[];
  };
  blog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    badge2026: string;
    readArticle: string;
    closeArticleAria: string;
    authorPrefix: string;
    officialRefLabel: string;
    publishedBy: string;
    closeReading: string;
    posts: {
      id: string;
      title: string;
      date: string;
      readTime: string;
      category: string;
      authorName: string;
      authorRole: string;
      summary: string;
      content: string[];
      fiaDocRef?: string;
    }[];
  };
  catalog: {
    eyebrowPrefix: string;
    eyebrowSuffix: string;
    title: string;
    subtitlePart1: string;
    subtitleStrong1: string;
    subtitlePart2: string;
    subtitleStrong2: string;
    subtitlePart3: string;
    subtitleStrong3: string;
    subtitlePart4: string;
    subtitleStrong4: string;
    carsPlusUniversal: string;
    twoOptionsPerSection: string;
    productsCountSuffix: string;
    searchPlaceholder: string;
    tierTabs: { tots: string; estandar: string; pro: string };
    sortAria: string;
    sortOptions: {
      default: string;
      priceAsc: string;
      priceDesc: string;
      nameAsc: string;
    };
    productTypeLabel: string;
    allSectionsLabel: string;
    selectCategoryAria: string;
    universalFiaBadge: string;
    universalFiaNoCar: string;
    vehicleLabel: string;
    allCarsAndUniversal: string;
    selectVehicleAria: string;
    streetFilters: { tots: string; street: string; race: string };
    universalHint: string;
    noResults: string;
    showingWord: string;
    ofWord: string;
    productsWord: string;
    resetFilters: string;
    prevPageAria: string;
    nextPageAria: string;
    pageShort: string;
    universalBannerTitle: string;
    universalBannerBody: string;
    optionPro: string;
    optionAccessible: string;
    vsAccessibleSuffix: string;
    inStockFast: string;
    madeToOrder: string;
    applicationLabel: string;
    compatShortLabel: string;
    universalFiaShort: string;
    fiaStandardLabel: string;
    streetItvShort: string;
    streetLegalYes: string;
    raceOnlyLabel: string;
    shippingShort: string;
    specsBtn: string;
    downloadPdfBtn: string;
    generatingPdf: string;
    addToCartBtn: string;
    addedBtn: string;
    emptySearchMessage: string;
    showAllPrefix: string;
    showAllSuffix: string;
    prevBtn: string;
    nextBtn: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaButton: string;
    categories: Record<CategoryId, { label: string; shortDesc: string }>;
    universalVehicle: { name: string; era: string };
  };
  technicalModal: {
    fiaStandardPrefix: string;
    refPrefix: string;
    closeAria: string;
    zoomAriaPrefix: string;
    zoomTitle: string;
    validityLabel: string;
    weightLabel: string;
    compatLabel: string;
    disciplinesLabel: string;
    specsHeading: string;
    materialsHeading: string;
    logisticsHeading: string;
    shippingCostLabel: string;
    freeFromPrefix: string;
    deliveryTimeLabel: string;
    carrierLabel: string;
    closeBtn: string;
    downloadPdfBtn: string;
    generatingPdf: string;
    addToCartBtn: string;
  };
  lightbox: {
    closeAria: string;
    closeBtn: string;
  };
  cartDrawer: {
    title: string;
    singularItem: string;
    pluralItems: string;
    closeAria: string;
    emptyTitle: string;
    emptyDesc: string;
    exploreCatalog: string;
    removeTitle: string;
    minusTitle: string;
    plusTitle: string;
    subtotal: string;
    vat: string;
    totalEstimate: string;
    clearBtn: string;
    clearTitle: string;
    proceedBtn: string;
    disclaimer: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hqBadge: string;
    hqSubtitle: string;
    addressLabel: string;
    addressLines: string[];
    copiedAddress: string;
    copyAddress: string;
    phonesLabel: string;
    officePhoneLabel: string;
    emergencyPhone: string;
    emailLabel: string;
    hoursLabel: string;
    hoursLine1Before: string;
    hoursLine1Bold: string;
    hoursLine1After: string;
    hoursLine2: string;
    mapTitle: string;
    mapBadge: string;
    mapDesc: string;
    formTitle: string;
    formSubtitle: string;
    successBadge: string;
    successThanks: string;
    ticketCodeLabel: string;
    regDateLabel: string;
    teamLabel: string;
    summaryLabel: string;
    successDesc: string;
    downloadPdf: string;
    generatingPdf: string;
    sendAnother: string;
    fieldName: string;
    placeholderName: string;
    fieldCompany: string;
    placeholderCompany: string;
    fieldEmail: string;
    placeholderEmail: string;
    fieldPhone: string;
    placeholderPhone: string;
    fieldCategory: string;
    disciplines: { value: string; label: string }[];
    fieldRequestType: string;
    requestTypes: { value: string; label: string }[];
    fieldInquiry: string;
    placeholderInquiry: string;
    consentBeforeTerms: string;
    termsLink: string;
    consentBetween: string;
    privacyLink: string;
    consentAfter: string;
    submitBtn: string;
    submittingBtn: string;
    errorDefault: string;
    errorConnection: string;
    cartSummaryTitle: string;
    cartSummarySubtitle: string;
    cartItemsSingular: string;
    cartItemsPlural: string;
    addMoreProducts: string;
    removeItemAria: string;
    subtotalLabel: string;
    vatLabel: string;
    totalLabel: string;
    commentsLabel: string;
    optionalTag: string;
    commentsPlaceholder: string;
    confirmOrderBtn: string;
    confirmedProductsTitle: string;
    additionalCommentsTitle: string;
    noAdditionalComments: string;
    qtyLabel: string;
    operatingWarningTitle: string;
    operatingWarningP1: string;
    operatingWarningP2: string;
    operatingWarningP3: string;
  };
  assessoramentModal: {
    title: string;
    subtitle: string;
    closeAria: string;
    successBadge: string;
    successThanks: string;
    refLabel: string;
    dateLabel: string;
    areaLabel: string;
    vehicleLabel: string;
    successDesc: string;
    downloadPdf: string;
    generatingPdf: string;
    closeBtn: string;
    fieldName: string;
    placeholderName: string;
    fieldEmail: string;
    placeholderEmail: string;
    fieldPhone: string;
    placeholderPhone: string;
    fieldVehicle: string;
    placeholderVehicle: string;
    fieldDiscipline: string;
    disciplines: { value: string; label: string }[];
    fieldArea: string;
    areas: { value: string; label: string }[];
    fieldMessage: string;
    placeholderMessage: string;
    engineerNote: string;
    submitBtn: string;
    submittingBtn: string;
    errorDefault: string;
    errorConnection: string;
  };
  flipbook: {
    docTitle: string;
    toolbarSubtitle: string;
    searchPlaceholder: string;
    searchNoResults: string;
    indexBtn: string;
    thumbnailsBtn: string;
    singlePageMode: string;
    bookSpreadMode: string;
    zoomInAria: string;
    zoomOutAria: string;
    downloadPdfBtn: string;
    generatingPdf: string;
    fullscreenAria: string;
    closeBtn: string;
    closeAria: string;
    firstPageAria: string;
    prevPageAria: string;
    nextPageAria: string;
    lastPageAria: string;
    pageWord: string;
    ofWord: string;
    coverBadge: string;
    coverTitle: string;
    coverSubtitle: string;
    coverTagline: string;
    coverStats: { label: string; value: string }[];
    coverOpenBtn: string;
    brandsFeaturedLabel: string;
    editorialTag: string;
    editorialTitle: string;
    editorialP1: string;
    editorialP2: string;
    editorialPillarsTitle: string;
    editorialPillars: { title: string; desc: string }[];
    dynoSummaryTitle: string;
    dynoSummaryDesc: string;
    indexEyebrow: string;
    indexTitle: string;
    indexSubtitle: string;
    coverEntryLabel: string;
    editorialEntryLabel: string;
    indexEntryLabel: string;
    backCoverEntryLabel: string;
    chapterPrefix: string;
    refsWord: string;
    pageShort: string;
    runningHeaderRight: string;
    runningFooterNote: string;
    vatExclNote: string;
    refPrefix: string;
    backCoverTag: string;
    backCoverTitle: string;
    backCoverSubtitle: string;
    backCoverAddressLabel: string;
    backCoverAddress: string;
    backCoverHoursLabel: string;
    backCoverHours: string;
    backCoverContactLabel: string;
    backCoverPhone: string;
    backCoverEmergency: string;
    backCoverEmail: string;
    backCoverWeb: string;
    backCoverCerts: string;
    backCoverEditionCode: string;
    backCoverDisclaimer: string;
  };
  footer: {
    studentTitle: string;
    studentDesc: string;
    viewDeclaration: string;
    brandTagline: string;
    brandDesc: string;
    badgeIso: string;
    sectionsTitle: string;
    sectionLabels: {
      inici: string;
      cataleg: string;
      quisom: string;
      blog: string;
      contacte: string;
    };
    officeTitle: string;
    address: string;
    hours: string;
    newsletterTitle: string;
    newsletterDesc: string;
    newsletterPlaceholder: string;
    newsletterBtn: string;
    newsletterSending: string;
    newsletterSuccessPrefix: string;
    newsletterDownloadPdf: string;
    newsletterGeneratingPdf: string;
    newsletterErrorDefault: string;
    newsletterErrorConnection: string;
    legalNotice: string;
    privacyPolicy: string;
    cookiePolicy: string;
    studentNotice: string;
    copyright: string;
  };
  cookieBanner: {
    ariaLabel: string;
    title: string;
    descBefore: string;
    policyLink: string;
    rejectBtn: string;
    essentialBtn: string;
    acceptBtn: string;
  };
  legalModals: {
    closeAria: string;
    closeBtn: string;
    estudiantil: {
      title: string;
      boxTitle: string;
      boxBody: string;
      pBeforeBrand: string;
      pAfterBrand: string;
      bullets: string[];
    };
    avisLegal: {
      title: string;
      p1: string;
      companyLabel: string;
      companyValue: string;
      nifLabel: string;
      nifValue: string;
      addressLabel: string;
      addressValue: string;
      contactLabel: string;
      p2: string;
    };
    privacitat: {
      title: string;
      p1: string;
      p2: string;
      p3: string;
    };
    cookies: {
      title: string;
      p1: string;
      p2: string;
    };
  };
  termsModal: {
    title: string;
    closeAria: string;
    closeBtn: string;
    introBeforeBrand: string;
    introMid: string;
    introAfter: string;
    paymentTitle: string;
    paymentItems: string[];
    howToOrderTitle: string;
    howToOrderSteps: string[];
    howToOrderHelp: string;
    conditionsTitle: string;
    promo1: string;
    promo2: string;
    clauses: string[];
    contactTitle: string;
    contactIntro: string;
    contactBullets: string[];
    contactOutro: string;
  };
  privacyModal: {
    title: string;
    closeAria: string;
    closeBtn: string;
    introBold: string;
    introText1: string;
    introText2: string;
    whoTitle: string;
    whoBody: string;
    purposeTitle: string;
    purposeBody: string;
    rightsTitle: string;
    rightsBold: string;
    rightsBody1: string;
    rightsBody2: string;
    retentionTitle: string;
    retentionP1: string;
    securityBold: string;
    securityText: string;
    truthBold: string;
    truthText: string;
    legitimationTitle: string;
    legitimationBody: string;
    cookiesTitle: string;
    cookiesIntro: string;
    ownCookiesTitle: string;
    thirdCookiesTitle: string;
    tableHeaders: { cookie: string; purpose: string; duration: string; domain: string };
    ownCookiesRows: { name: string; purpose: string; duration: string }[];
    thirdCookiesRows: { name: string; purpose: string; duration: string }[];
    note1Bold: string;
    note1Text: string;
    note2Bold: string;
    note2TextBefore: string;
    note2TextAfter: string;
    note3Bold: string;
    note3TextBefore: string;
    note3TextAfter: string;
    note4Bold: string;
    note4TextBefore: string;
    note4TextAfter: string;
    browserIntro: string;
    browserLinks: { prefix: string; linkText: string; href: string }[];
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  ca: {
    pageTitles: {
      inici: 'Inici | PreparadorsEsportius S.A. — Enginyeria de Ral·lis i FIA',
      cataleg: 'Catàleg | PreparadorsEsportius S.A.',
      quisom: 'Qui Som | PreparadorsEsportius S.A.',
      blog: 'Blog Tècnic FIA | PreparadorsEsportius S.A.',
      contacte: 'Contacte i Taller | PreparadorsEsportius S.A.',
    },
    toast: {
      addedToCartSuffix: 'afegit a la cistella',
    },
    cartPrefill: {
      header: 'Petició de Pressupost FIA per als següents accessoris seleccionats:',
      homolPrefix: 'Homol:',
      footer: 'Si us plau, envieu-nos disponibilitat al taller de Montmeló i pressupost tancat.',
    },
    disclaimerBanner: {
      badge: 'Projecte Acadèmic Estudiantil',
      beforeHighlight: 'Aquesta plataforma web és una',
      highlight: 'simulació fictícia de prova',
      afterHighlight: "generada en l'àmbit d'aprenentatge universitari/estudiantil. No té activitat mercantil real.",
      companyTag: 'PreparadorsEsportius S.A. (Fictícia)',
      closeAria: 'Tancar avís acadèmic',
      closeTitle: 'Tancar avís',
    },
    navbar: {
      subtitle: 'Homologacions FIA & Reprogramacions ECU',
      links: {
        inici: 'Inici',
        cataleg: 'Catàleg',
        quisom: 'Qui Som',
        blog: 'Blog',
        contacte: 'Contacte',
      },
      downloadCatalogFull: 'Descarregar Catàleg',
      downloadCatalogShort: 'Catàleg 2026',
      cart: 'Cistella',
      cartTitle: 'Veure Cistella',
      cartAria: 'Cistella de productes FIA',
      menuAria: 'Menú de navegació',
      emergencyLine: 'Urgències de Ral·li: +34 670 123 456',
      languageAria: "Seleccionar idioma de la pàgina",
    },
    hero: {
      h1Part1: 'Enginyeria de Ral·li &',
      h1Highlight: 'Accessoris Homologats',
      h1Part2: 'per la FIA',
      introBeforeBrand: 'A',
      introMid: "convertim la passió per la competició en rendiment pur sobre asfalt i terra. Som distribuïdors oficials d'equipament de seguretat homologat per la FIA, fabricants d'arcs multipunt per a passaport tècnic i especialistes en",
      introBold: "reprogramacions electròniques d'alta precisió a banc de potència 4x4",
      ecuTitle: 'També fem reprogramacions de centraleta (ECU / TCU)',
      ecuBodyBefore: 'Desenvolupem cartografies a mida al nostre',
      ecuBodyBold: 'banc de potència 4x4 sincronitzat',
      ecuBodyAfter: '(Stage 1, Stage 2, multimapes seleccionables, Anti-Lag / ALS, Launch Control i limitadors de tracció) per a treure el màxim rendiment al teu cotxe de ral·li o carrer.',
      ctaCatalog: 'Explorar Catàleg Homologat',
      ctaDyno: 'Demana Reprogramació & Dyno',
      ctaBulletins: 'Butlletins FIA',
      trust1: 'Certificats FIA vigents',
      trust2: 'Gràfica de potència abans/després',
      trust3: "Recanvis al parc d'assistència",
      stats: [
        { value: '+22', label: 'Anys de Trajectòria', detail: 'Fundada el 2004 al costat del Circuit de Barcelona-Catalunya' },
        { value: '100%', label: 'Certificació FIA', detail: 'Tots els components compten amb fitxa i segell homologat vigent' },
        { value: '+540', label: 'Vehicles Preparats', detail: 'Des de copes de promoció fins a WRC2 i Campionats d’Espanya' },
        { value: '24/48h', label: 'Assistència a Trams', detail: 'Unitat mòbil de recanvis oficials al parc d’assistència' },
      ],
      dynoBadge1: 'EXEMPLE REPRO STAGE 1',
      dynoBadge2: 'EXEMPLE REPRO STAGE 2',
      dynoBadge3: 'EXEMPLE REPRO STAGE 3',
      telemetryTitle: 'TELEMETRIA OBD2',
      boostSuffix: 'BOOST',
      modelLabel: 'Model:',
      stockLabel: 'Stock:',
      afterLabel: 'Després:',
      clickHint: 'Fes clic en cada opció per comparar els stages',
      stageTabs: { stage1: 'Stage 1', stage2: 'Stage 2 (Ral·li)', stage3: 'Stage 3 Pro' },
      metricBefore: 'Abans (Stock)',
      metricAfter: 'Ara (Repro)',
      metricTorque: 'Parell Després',
      dynoFooter: 'Mesurat i garantit en temps real al nostre banc de potència 4x4 sincronitzat.',
    },
    about: {
      title: 'Qui Som: Passió, Ciència i Seguretat al Ral·li',
      subtitleBefore: 'Fundada el 2004 al costat de les corbes del Circuit de Barcelona-Catalunya,',
      subtitleAfter: 'va néixer amb un propòsit clar: apropar els estàndards de seguretat i enginyeria del WRC a tots els pilots, copilots i equips de ral·li.',
      storyTitle: "T'ajudem a perfeccionar el teu cotxe de ral·li",
      storyP1: "No som un simple distribuïdor d'accessoris. Som un equip de competició en actiu format per enginyers mecànics, preparadors de xassís i tècnics de parc d'assistència que treballem directament sobre el terreny amb tu per portar el teu vehicle al següent nivell.",
      storyP2: "Analitzem el comportament real del teu cotxe en tram per ajustar-ne cada detall clau: calibratge d'electrònica i mapes al nostre banc de potència 4x4, posada a punt de suspensions i geometries per a asfalt o terra, equilibrat de pesos per roda, millora de frenada i alleugeriment estructural.",
      storyP3: "A més, seleccionem i instal·lem exclusivament recanvis i equipament FIA traçable compatibles amb la teva muntura específica perquè guanyis confiança, tracció i dècimes al cronòmetre des del primer tram fins a l'arribada al parc tancat.",
      teamPhotoTitle: 'Aquests som nosaltres: el nostre equip de competició de ral·li',
      teamPhotoDescBefore: 'Tècnics, enginyers de pista i pilots de',
      teamPhotoDescAfter: "al parc d'assistència amb el nostre cotxe de ral·li, traslladant l'experiència directa dels trams a la preparació del teu vehicle des de Montmeló.",
      teamLocation: 'Base Tècnica: Circuit de Barcelona-Catalunya, Montmeló',
      certEyebrow: 'Certificacions i Especialitats Oficials',
      certHeading: 'Homologació FIA, Electrònica 4x4 i Taller Certificat',
      certCards: [
        {
          tag: 'RALLY MOTORSPORT · FIA 2026/2027',
          title: 'Equipament Homologat FIA de Darrera Generació',
          desc: 'Treballem exclusivament amb material certificat per a la temporada 2026/2027 sota les normatives més estrictes de seguretat passiva i activa: baquets de carboni (FIA 8855-2021 fins a 42G), arnesos de 6 punts (FIA 8853-2016) i extinció automàtica amb gas net Novec 1230 (FIA 8865-2015).',
          bullets: [
            'Etiqueta hologràfica i número de sèrie traçable FIA',
            'Vigències oficials de fins a 10 anys per a WRC, ERC i S-CER',
          ],
        },
        {
          tag: 'REPROGRAMACIONS ECU · BANC 4X4',
          title: 'Calibració Electrònica a Mida en Temps Real',
          desc: "El nostre departament d'electrònica desenvolupa cartografies personalitzades per a centraletes ECU i TCU sobre el nostre banc de potència 4x4 sincronitzat (fins a 1.200 CV), garantint màxima fiabilitat tèrmica i guany real de potència i parell motor.",
          bullets: [
            'Stage 1, Stage 2 i Stage 3 amb multimapa (Asfalt / Terra)',
            'Anti-Lag System (ALS), Launch Control i gràfica abans/després',
          ],
        },
        {
          tag: 'TALLER CERTIFICAT · ANNEX J ART. 253',
          title: 'Construcció Estructural i Passaport Tècnic',
          desc: "Estem acreditats per al disseny CAD, conformat per mandrí i soldadura TIG d'arcs de seguretat multipunt en acer aeronàutic al Crom-Molibdè 25CrMo4, complint al mil·límetre els requisits de l'Article 253 de l'Annex J de la FIA.",
          bullets: [
            'Dossier de soldador homologat i assajos no destructius',
            'Tramitació directa de Passaport Tècnic davant FCA i RFEDA',
          ],
        },
      ],
      pillarsHeading: 'Els Quatre Pilars del Nostre Compromís Esportiu',
      values: [
        {
          title: 'Rigor Reglamentari Absolut',
          desc: 'Coneixem al detall cada línia de l’Annex J de la FIA i els butlletins tècnics més recents. Zero sorpreses a les verificacions de cursa.',
        },
        {
          title: 'Enginyeria de Competició',
          desc: 'Banc de potència 4x4 de 1.200 CV, calibratge làser de xassís i desenvolupament d’estructures soldades per TIG d’alta precisió.',
        },
        {
          title: 'Servei Directe al Parc d’Assistència',
          desc: 'Camions taller propis presents als principals ral·lis d’asfalt i terra del país amb recanvi homologat immediat.',
        },
        {
          title: 'Assessorament a Mida',
          desc: 'Ajudem tant a pilots privats com a grans escuderies a optimitzar el pressupost complint les màximes exigències de seguretat.',
        },
      ],
      auditedLabel: 'Auditat anualment',
      facilitiesHeading: "Instal·lacions & Equipament d'Avantguarda",
      facilities: [
        {
          title: 'Banc de Potència 4x4 Sincronitzat',
          description: "Mesurador dinamomètric de corrons d'alta precisió capaç de suportar fins a 1.200 CV i 1.400 Nm de parell motor, amb simulació de càrrega dinàmica i ventilació d'alta pressió.",
          tag: '1.200 CV · Calibració ECU',
        },
        {
          title: "Departament d'Estructures & Soldadura TIG",
          description: "Instal·lacions homologades per al conformat, doblegat per mandrí i soldadura d'arcs de seguretat en acer 25CrMo4, seguint les especificacions de l'Annex J de la FIA.",
          tag: '25CrMo4 · Certificat Tècnic',
        },
        {
          title: "Unitat Mòbil d'Assistència als Trams",
          description: "Camions taller totalment equipats presents als parcs d'assistència dels campionats de Catalunya, S-CER i proves internacionals de ral·li, amb recanvi homologat immediat.",
          tag: 'Suport 24h a Cursa',
        },
      ],
      availableTeams: 'Disponible per equips',
      priorBooking: 'Reserva prèvia',
      teamHeading: 'Equip Tècnic Especialitzat',
      teamSubtitle: 'Enginyers i tècnics formats directament sota les directrius tècniques de la FIA.',
      teamMembers: [
        {
          name: 'Marc Rovira',
          role: "Enginyer Cap d'Homologacions FIA",
          experience: "18 anys d'experiència a WRC i ERC",
          badge: 'Inspector Certificat',
        },
        {
          name: 'Carles Fontanals',
          role: 'Especialista en Xassís & Arcs de Seguretat',
          experience: 'Més de 300 gàbies soldades per a competició',
          badge: 'Soldador Acreditat TIG',
        },
        {
          name: 'Laura Soler',
          role: 'Cap de Seguretat Activa & Extinció',
          experience: 'Especialista en sistemes de gas Novec i telemetria',
          badge: 'Certificació FIA 8865',
        },
      ],
    },
    blog: {
      eyebrow: 'Actualitat & Reglamentació FIA',
      title: 'Blog Tècnic del Preparador',
      subtitle: 'Anàlisis rigorosos dels darrers canvis normatius de la FIA, guies de construcció de vehicles de ral·li i recomanacions de manteniment preventiu de seguretat.',
      badge2026: 'Butlletins Tècnics Homologats 2026',
      readArticle: 'Llegir article',
      closeArticleAria: 'Tancar article',
      authorPrefix: 'Autor:',
      officialRefLabel: 'Document de Referència Oficial:',
      publishedBy: 'Publicat pel Departament Tècnic de PreparadorsEsportius S.A.',
      closeReading: 'Tancar lectura',
      posts: [
        {
          id: 'normativa-fia-8855-2021',
          title: 'Actualització FIA 8855-2021: Requisits i caducitat dels baquets en competició de ral·li',
          date: '14 d’octubre de 2026',
          readTime: '5 min de lectura',
          category: 'Reglamentació FIA',
          authorName: 'Marc Rovira',
          authorRole: 'Enginyer Cap d’Homologacions FIA',
          summary: 'Analitzem el canvi normatiu que introdueix la validesa de 10 anys en seients homologats 8855-2021 i els assajos de xoc dinàmic a 42G.',
          content: [
            "La Federació Internacional de l'Automòbil (FIA) va introduir l'estàndard 8855-2021 per elevar dràsticament la integritat estructural dels baquets en cas d'impacte lateral i bolcada severa a ral·lis.",
            "A diferència de l'anterior norma 8855-1999 (amb 5 anys de vigència), la nova homologació estén la vida útil fins a 10 anys naturals, sempre que no hagi sofert un accident amb deformació visible o fractura.",
            'Punts clau a tenir en compte en les verificacions tècniques:',
            '1. Els suports del seient han de ser obligatòriament els testats pel fabricant juntament amb el model de baquet.',
            "2. No s'admeten adaptadors ni forats addicionals a les bases.",
            "3. L'ús de proteccions de cap (ales HANS / cervicals) és mandatori en tots els vehicles de categories Rally2, Rally3 i Rally4.",
            'A PreparadorsEsportius S.A. oferim el servei oficial de revisió de xassís i control dimensional per garantir que el vostre habitacle compleix al 100% abans de cada ral·li.',
          ],
          fiaDocRef: 'FIA Technical Bulletin No. 2026-08 / Safety Appendix J',
        },
        {
          id: 'passaport-tecnic-rally4',
          title: 'Com tramitar el Passaport Tècnic FIA d’un vehicle Rally4 pas a pas',
          date: '28 de setembre de 2026',
          readTime: '7 min de lectura',
          category: 'Preparació de Competició',
          authorName: 'Carles Fontanals',
          authorRole: 'Responsable Tècnic de Taller & Geometria',
          summary: 'Tot el procediment des del disseny de l’arc segons Annex J fins a les verificacions de pes mínim, brida d’admissió i precintat de components.',
          content: [
            "El passaport tècnic és el document oficial d'identitat esportiva del vostre vehicle de competició. Sense ell, cap comissari tècnic permetrà la presa de sortida.",
            "A l'hora de construir o transformar una carrosseria, els passos fonamentals són:",
            "1. Disseny i conformat de l'arc de seguretat segons l'Art. 253 de l'Annex J FIA.",
            '2. Emissió de la fitxa de soldador homologat i comprovació per ultrasons o radiografia de les unions estructurals.',
            "3. Verificació del pes en buit segons la fitxa d'homologació de la marca (mínim reglamentari de la categoria Rally4: 1.080 kg amb la tripulació).",
            "4. Instal·lació dels dispositius d'extinció i tallacorrents amb accés exterior degudament senyalitzat amb els adhesius reglamentaris FIA (lletra E vermella sobre cercle blanc i llamp negre sobre fons blau).",
            "El nostre departament d'enginyeria s'encarrega de tot el tràmit amb la federació catalana i estatal perquè el cotxe arribi verificat i a punt per competir.",
          ],
          fiaDocRef: 'Guia Homologacions FCA / RFEDA 2026',
        },
        {
          id: 'manteniment-extincio-novec',
          title: 'Protocol de manteniment i verificació periòdica dels sistemes d’extinció Novec 1230',
          date: '10 de setembre de 2026',
          readTime: '4 min de lectura',
          category: 'Seguretat en Cursa',
          authorName: 'Laura Soler',
          authorRole: 'Tècnica Especialista en Sistemes de Seguretat Activa',
          summary: 'Per què el gas Novec ha desplaçat l’escuma tradicional i com evitar penalitzacions en verificacions administratives per caducitat de càrrega.',
          content: [
            "Els sistemes d'extinció automàtica amb gas net Novec 1230 (FIA 8865-2015) han esdevingut el referent a totes les categories FIA.",
            "Els seus principals avantatges són l'extinció en menys de 3 segons per refredament tèrmic, zero residus que facin malbé l'electrònica o el motor, i un pes d'ampolla molt més contingut.",
            'Punts crítics que revisem a les nostres instal·lacions:',
            '- Comprovació de pressió del manòmetre compensat per temperatura.',
            '- Estat de la bateria de la centraleta de disparament elèctric (revisió del led de continuïtat del cablejat).',
            "- Inspecció dels difusors orientats als col·lectors d'escapament i al pedalier de l'habitacle.",
            "- Segellat i etiqueta d'homologació amb codi de verificació QR per als comissaris tècnics.",
          ],
          fiaDocRef: 'FIA Standard 8865-2015 Regulations Bulletin',
        },
      ],
    },
    catalog: {
      eyebrowPrefix: 'Catàleg Tècnic Oficial ·',
      eyebrowSuffix: 'models de cotxe + Equipament Universal FIA)',
      title: 'Catàleg Comparatiu de Ral·li & Competició',
      subtitlePart1: 'Disposem de',
      subtitleStrong1: '2 opcions reals de mercat',
      subtitlePart2: 'per apartat: una alternativa',
      subtitleStrong2: 'Accessible / Clubman',
      subtitlePart3: 'i una alternativa',
      subtitleStrong3: 'Pro / Competició Top',
      subtitlePart4: '. Les peces mecàniques s’adapten a cada vehicle, mentre que l’equipament de pilot i extinció (monos, sabates, guants, cascs i extintors) és',
      subtitleStrong4: 'universal FIA',
      carsPlusUniversal: 'cotxes + Universal FIA',
      twoOptionsPerSection: '2 opcions/apartat',
      productsCountSuffix: 'productes',
      searchPlaceholder: 'Cercar producte, marca (Sparco, Öhlins, Braid...), cotxe o norma FIA...',
      tierTabs: { tots: '2 Opcions (Comparar)', estandar: 'Accessible', pro: 'Pro Top' },
      sortAria: 'Ordenar productes',
      sortOptions: {
        default: 'Ordenar: Parelles (Accessible vs Pro)',
        priceAsc: 'Preu: De menor a major',
        priceDesc: 'Preu: De major a menor',
        nameAsc: 'Nom alfabètic (A-Z)',
      },
      productTypeLabel: 'Tipus de producte',
      allSectionsLabel: 'Tots els apartats',
      selectCategoryAria: 'Seleccionar tipus de producte',
      universalFiaBadge: 'Universal FIA',
      universalFiaNoCar: 'Universal FIA · No depèn del cotxe',
      vehicleLabel: 'Vehicle',
      allCarsAndUniversal: 'Tots els cotxes i universal',
      selectVehicleAria: 'Seleccionar vehicle',
      streetFilters: { tots: 'Tots els usos', street: 'Homologat Carrer', race: 'Només Competició' },
      universalHint: 'Monos, Sabates/Guants, Cascs/HANS i Extinció són universals i es poden triar al desplegable de tipus de producte.',
      noResults: '0 resultats trobats',
      showingWord: 'Mostrant',
      ofWord: 'de',
      productsWord: 'productes',
      resetFilters: 'Restablir filtres',
      prevPageAria: 'Pàgina anterior',
      nextPageAria: 'Pàgina següent',
      pageShort: 'Pàg.',
      universalBannerTitle: 'Equipament Universal FIA:',
      universalBannerBody: 'Aquest apartat (Monos, Sabates i Guants, Cascs/HANS o Extinció) no depèn del model de cotxe i és compatible amb qualsevol vehicle de competició.',
      optionPro: 'Opció Pro',
      optionAccessible: 'Opció Accessible',
      vsAccessibleSuffix: 'vs accessible',
      inStockFast: 'En estoc · Ràpid',
      madeToOrder: 'Sota comanda',
      applicationLabel: 'Aplicació:',
      compatShortLabel: 'Compatib.:',
      universalFiaShort: 'Universal FIA',
      fiaStandardLabel: 'Norma FIA:',
      streetItvShort: 'Ús / ITV:',
      streetLegalYes: 'Apte carrer',
      raceOnlyLabel: 'Només competició',
      shippingShort: 'Env.:',
      specsBtn: 'Fitxa Tècnica',
      downloadPdfBtn: 'Descarregar PDF',
      generatingPdf: 'Generant...',
      addToCartBtn: 'Afegeix a la cistella',
      addedBtn: 'Afegit',
      emptySearchMessage: 'No s’han trobat productes amb aquesta combinació de filtres.',
      showAllPrefix: 'Mostrar tots els',
      showAllSuffix: 'productes',
      prevBtn: 'Anterior',
      nextBtn: 'Següent',
      ctaTitle: 'Vols combinar peces de gamma accessible i gamma pro per al teu pressupost de temporada?',
      ctaDesc: 'Els nostres enginyers t’ajuden a optimitzar on invertir (suspensions, frens, seguretat FIA 8855-2021) per a Peugeot 106/205, Audi Quattro, Escort, Subaru, Fabia RS, Peugeot 208, Hyundai i20 i Renault Clio.',
      ctaButton: 'Consultar Enginyer',
      categories: {
        backets: { label: 'Baquets & Seients', shortDesc: 'Seients monocasc FIA i guies específiques' },
        gabies: { label: 'Gàbies Antivolc', shortDesc: 'Arcs 25CrMo4 i Fe45 soldats o cargolats' },
        llantes: { label: 'Llantes de Ral·li', shortDesc: 'Asfalt, terra i neu amb PCD específic' },
        volants: { label: 'Volants & Pinyes', shortDesc: 'Alcantara, pell girada i desconnexió ràpida' },
        monos: { label: 'Monos & Nomex', shortDesc: 'Granotes multicapa i roba interior ignífuga' },
        sabates: { label: 'Sabates & Guants', shortDesc: 'Calçat ignífug i guants de màxim tacte' },
        cascs: { label: 'Cascs & FHR/HANS', shortDesc: 'Cascs amb intercomunicador i protecció cervical' },
        escapes: { label: 'Escapes & Col·lectors', shortDesc: 'Línies Inox/Inconel, catalitzadors HJS FIA' },
        suspensio: { label: 'Suspensions & Amortidors', shortDesc: 'Coilovers 1, 2 i 3 vies asfalt i grava' },
        frens: { label: 'Frens & Pastilles', shortDesc: 'Pinces monobloc, discos flotants i frens hidràulics' },
        extincio: { label: 'Extinció & Seguretat', shortDesc: 'Novec 1230, tallacorrents, policarbonat i cintes' },
        electronica: { label: 'Electrònica, ECU & Intercom', shortDesc: 'ECUs programables, displays, tripmasters i ràdio' },
      },
      universalVehicle: { name: 'Universal FIA (No depèn del cotxe)', era: 'Pilot & Seguretat' },
    },
    technicalModal: {
      fiaStandardPrefix: 'Norma FIA:',
      refPrefix: 'Ref:',
      closeAria: 'Tancar finestra',
      zoomAriaPrefix: 'Ampliar imatge de',
      zoomTitle: 'Fes clic per ampliar la foto',
      validityLabel: 'Vigència Homologació',
      weightLabel: 'Pes Verificat',
      compatLabel: 'Compatibilitat confirmada',
      disciplinesLabel: 'Disciplines recomanades',
      specsHeading: 'Especificacions Tècniques',
      materialsHeading: 'Materials i Composició',
      logisticsHeading: 'Logística & Lliurament',
      shippingCostLabel: "Cost d'enviament",
      freeFromPrefix: 'Gratuït >',
      deliveryTimeLabel: 'Termini estimat',
      carrierLabel: 'Transportista',
      closeBtn: 'Tancar',
      downloadPdfBtn: 'Descarregar Fitxa PDF',
      generatingPdf: 'Generant PDF...',
      addToCartBtn: 'Afegir a la Cistella',
    },
    lightbox: {
      closeAria: 'Tancar imatge ampliada',
      closeBtn: 'Tancar',
    },
    cartDrawer: {
      title: 'Cistella',
      singularItem: 'component seleccionat',
      pluralItems: 'components seleccionats',
      closeAria: 'Tancar panell',
      emptyTitle: 'La cistella és buida',
      emptyDesc: 'Afegeix accessoris o recanvis des del catàleg a la teva cistella tècnica de ral·li.',
      exploreCatalog: 'Explorar Catàleg',
      removeTitle: 'Eliminar',
      minusTitle: 'Restar unitat',
      plusTitle: 'Sumar unitat',
      subtotal: 'Subtotal estimat',
      vat: 'IVA reglamentari (21%)',
      totalEstimate: 'Total Estimació',
      clearBtn: 'Buidar',
      clearTitle: 'Buidar selecció',
      proceedBtn: 'Tramitar amb Formulari',
      disclaimer: "Preu sense compromís. Validat pel nostre equip d'enginyers.",
    },
    contact: {
      eyebrow: 'Atenció Directa a Equips i Pilots',
      title: 'Contacte & Serveis Operatius',
      subtitle: "Posa't en contacte amb el nostre departament d'enginyeria per a comandes d'accessoris, consultes de reglamentació o preparació integral de xassís.",
      hqBadge: 'Seu Central & Taller de Competició',
      hqSubtitle: 'Instal·lacions tècniques homologades per la FCA i RFEDA.',
      addressLabel: "Adreça Física d'Oficina i Taller",
      addressLines: [
        'Carrer del Motorsport, Nau 14',
        'Polígon Industrial Circuit de Catalunya',
        '08160 Montmeló, Barcelona (Catalunya)',
      ],
      copiedAddress: 'Adreça copiada al porta-retalls',
      copyAddress: 'Copiar adreça completa',
      phonesLabel: "Telèfons d'Atenció Tècnica",
      officePhoneLabel: 'Centraleta Oficina:',
      emergencyPhone: "Urgències Parc d'Assistència: +34 670 123 456 (24h en cursa)",
      emailLabel: 'Correu Electrònic Corporatiu',
      hoursLabel: 'Horari de Treball',
      hoursLine1Before: 'Dilluns a Divendres:',
      hoursLine1Bold: '08:00 - 19:30 h',
      hoursLine1After: '(ininterromput)',
      hoursLine2: 'Caps de setmana: Assistència a curses segons calendari oficial FCA/RFEDA/WRC.',
      mapTitle: 'Localització Estratègica',
      mapBadge: 'A 2 min del Circuit',
      mapDesc: 'Sector Motorsport Montmeló · Accés directe C-17 / AP-7',
      formTitle: 'Formulari de Sol·licitud Operativa & Comandes',
      formSubtitle: "Emplena les dades per a rebre resposta de l'enginyer responsable en un màxim de 24 hores laborables.",
      successBadge: 'Petició Registrada amb Èxit',
      successThanks: 'Gràcies,',
      ticketCodeLabel: 'Codi de Tiquet Tècnic:',
      regDateLabel: 'Data de Registre:',
      teamLabel: 'Equip / Escuderia:',
      summaryLabel: 'Resum Consulta Operativa:',
      successDesc: "La vostra petició s'ha enviat correctament al nostre equip tècnic. Un enginyer homologador es posarà en contacte per a coordinar els detalls.",
      downloadPdf: 'Descarregar Resguard PDF',
      generatingPdf: 'Generant PDF...',
      sendAnother: 'Enviar una altra consulta',
      fieldName: 'Nom i Cognoms',
      placeholderName: 'Ex: Jordi Solà i Roca',
      fieldCompany: 'Empresa / Escuderia / Equip',
      placeholderCompany: 'Ex: Escuderia Osona / RallyTeam BCN',
      fieldEmail: 'Correu Electrònic',
      placeholderEmail: 'equip@motorsport.cat',
      fieldPhone: 'Telèfon de Contacte',
      placeholderPhone: '+34 600 000 000',
      fieldCategory: 'Categoria / Disciplina',
      disciplines: [
        { value: 'Rally2', label: 'Rally2 / R5 (FIA WRC2)' },
        { value: 'Rally4', label: 'Rally4 (Campionat de Catalunya / ERC)' },
        { value: 'Rally5', label: 'Rally5 (Copes de Promoció)' },
        { value: 'Grup N / A', label: 'Grup N / Grup A / N5' },
        { value: 'Historics', label: 'Històrics Pre-90 / Pre-2000' },
        { value: 'Regularitat', label: 'Regularitat Sport' },
        { value: 'Altres', label: 'Muntanya / Circuits / Tot Terreny' },
      ],
      fieldRequestType: 'Objecte de la Petició',
      requestTypes: [
        { value: 'Comanda Accessoris FIA', label: "Comanda d'Accessoris Homologats FIA" },
        { value: 'Assessorament Tècnic', label: 'Assessorament Tècnic Personalitzat' },
        { value: 'Reprogramació ECU Banc 4x4', label: 'Reprogramació de Centraleta ECU a Banc 4x4 (Stage 1 / Stage 2)' },
        { value: 'Fabricació Arc Annex J', label: "Fabricació d'Arc de Seguretat (Annex J)" },
        { value: 'Passaport Tècnic', label: 'Tramitació de Passaport Tècnic FCA/RFEDA' },
        { value: 'Banc de Potència', label: 'Reserva de Banc de Potència 4x4' },
        { value: 'Assistència a Ral·li', label: "Servei d'Assistència Mecànica a Cursa" },
      ],
      fieldInquiry: 'Consulta Operativa Detallada',
      placeholderInquiry: "Indica aquí les característiques del vehicle, calendari de curses previst, referències d'homologació necessàries o qualsevol dubte tècnic per al nostre equip...",
      consentBeforeTerms: 'He llegit les',
      termsLink: "Condicions d'Ús",
      consentBetween: 'i les condicions de',
      privacyLink: 'Privacitat/Confidencialitat',
      consentAfter: 'i les accepto.',
      submitBtn: "Enviar Consulta Operativa a l'Equip Tècnic",
      submittingBtn: 'Enviant Consulta...',
      errorDefault: "No s'ha pogut enviar el formulari. Torna-ho a provar en uns instants.",
      errorConnection: 'Error de connexió en enviar la consulta. Comprova la teva connexió a internet i torna-ho a provar.',
      cartSummaryTitle: 'Resum de Productes per Confirmar',
      cartSummarySubtitle: 'Revisa els articles, la descripció i les quantitats abans de confirmar la sol·licitud.',
      cartItemsSingular: 'article',
      cartItemsPlural: 'articles',
      addMoreProducts: 'Afegir més productes',
      removeItemAria: 'Eliminar producte',
      subtotalLabel: 'Subtotal productes (sense IVA):',
      vatLabel: 'IVA (21%):',
      totalLabel: 'Total estimat (IVA inclòs):',
      commentsLabel: 'Comentaris Addicionals',
      optionalTag: '(Opcional)',
      commentsPlaceholder: "Si vols deixar algun altre comentari (vehicle, dates de cursa, dubtes de muntatge, etc.), escriu-lo aquí...",
      confirmOrderBtn: 'Confirmar Comanda i Enviar Sol·licitud',
      confirmedProductsTitle: 'Productes Confirmats:',
      additionalCommentsTitle: 'Comentaris Addicionals:',
      noAdditionalComments: 'Sense comentaris addicionals.',
      qtyLabel: 'Quantitat',
      operatingWarningTitle: 'Advertència de Funcionament i Verificació Tècnica',
      operatingWarningP1: "En confirmar i enviar aquesta sol·licitud de comanda, el nostre departament d'enginyeria es posarà en contacte amb vostè per sol·licitar l'enviament de la fitxa tècnica del vehicle (Permís de Circulació, Targeta ITV o Passaport Tècnic FIA i número de bastidor VIN) a fi de verificar i confirmar formalment la compatibilitat exacta dels components.",
      operatingWarningP2: "Aquesta sol·licitud té caràcter de pre-reserva tècnica i no genera cap càrrec ni compromís ferm de lliurament fins que PreparadorsEsportius S.A. validi l'estoc real, el termini d'expedició i l'adequació reglamentària.",
      operatingWarningP3: "Un cop confirmada la compatibilitat documental, rebrà la confirmació formal de comanda i la factura proforma corresponent. La instal·lació de material de competició ha de ser realitzada per tècnics qualificats d'acord amb l'Annex J de la FIA.",
    },
    assessoramentModal: {
      title: "Sol·licitud d'Assessorament Tècnic",
      subtitle: "Explica'ns quin cotxe prepares i rebràs orientació directa dels nostres enginyers sobre homologació FIA, xassís i posada a punt.",
      closeAria: 'Tancar assessorament',
      successBadge: 'Assessorament Sol·licitat',
      successThanks: 'Gràcies,',
      refLabel: 'Referència:',
      dateLabel: 'Data de Registre:',
      areaLabel: 'Àrea tècnica:',
      vehicleLabel: 'Vehicle:',
      successDesc: "Hem rebut correctament la teva consulta d'assessorament tècnic. Un enginyer especialista en la teva categoria contactarà amb tu en menys de 24 hores laborables.",
      downloadPdf: 'Descarregar Resguard PDF',
      generatingPdf: 'Generant PDF...',
      closeBtn: 'Tancar',
      fieldName: 'Nom i Cognoms',
      placeholderName: 'Ex: Marc Vilalta',
      fieldEmail: 'Correu Electrònic',
      placeholderEmail: 'pilot@escuderia.cat',
      fieldPhone: 'Telèfon de Contacte',
      placeholderPhone: '+34 600 000 000',
      fieldVehicle: 'Vehicle / Model de Ral·li',
      placeholderVehicle: 'Ex: Peugeot 208 Rally4 / GR Yaris',
      fieldDiscipline: 'Categoria / Disciplina',
      disciplines: [
        { value: 'Rally2', label: 'Rally2 / R5 (FIA WRC2)' },
        { value: 'Rally4', label: 'Rally4 (Campionat de Catalunya / ERC)' },
        { value: 'Rally5', label: 'Rally5 (Copes de Promoció)' },
        { value: 'Grup N / A', label: 'Grup N / Grup A / N5' },
        { value: 'Historics', label: 'Històrics Pre-90 / Pre-2000' },
        { value: 'Regularitat', label: 'Regularitat Sport' },
        { value: 'Altres', label: 'Muntanya / Circuits / Altres' },
      ],
      fieldArea: "Àrea d'Assessorament",
      areas: [
        { value: 'Preparació Integral / Xassís', label: 'Preparació Integral / Xassís' },
        { value: 'Suspensions i Geometries', label: 'Suspensions i Geometries' },
        { value: 'Reprogramació ECU i Banc 4x4', label: 'Reprogramació ECU i Banc 4x4' },
        { value: 'Homologació FIA i Verificacions', label: 'Homologació FIA i Verificacions' },
        { value: 'Selecció Gamma Accessible vs Pro', label: 'Selecció Gamma Accessible vs Pro' },
        { value: 'Arcs de Seguretat Annex J', label: 'Arcs de Seguretat Annex J' },
      ],
      fieldMessage: 'Què vols millorar o consultar?',
      placeholderMessage: "Explica'ns el teu objectiu, pressupost aproximat, tipus de superfície (asfalt/terra) o quins dubtes tècnics tens...",
      engineerNote: "Resposta directa d'un enginyer de ral·lis.",
      submitBtn: 'Sol·licitar Assessorament',
      submittingBtn: 'Enviant...',
      errorDefault: "No s'ha pogut enviar la sol·licitud d'assessorament. Torna-ho a provar.",
      errorConnection: "Error de connexió en enviar l'assessorament. Comprova la teva connexió i torna-ho a provar.",
    },
    flipbook: {
      docTitle: 'Catàleg Digital 2026 | PreparadorsEsportius S.A.',
      toolbarSubtitle: 'Catàleg Digital Competició 2026',
      searchPlaceholder: 'Cercar producte, marca o SKU...',
      searchNoResults: 'Cap producte trobat al catàleg',
      indexBtn: 'Índex',
      thumbnailsBtn: 'Vista Pàgines',
      singlePageMode: '1 Pàgina',
      bookSpreadMode: 'Mode Llibre',
      zoomInAria: 'Ampliar zoom',
      zoomOutAria: 'Reduir zoom',
      downloadPdfBtn: 'Descarregar PDF',
      generatingPdf: 'Generant PDF...',
      fullscreenAria: 'Pantalla completa',
      closeBtn: 'Tancar Catàleg',
      closeAria: 'Tancar visor de catàleg digital',
      firstPageAria: 'Primera pàgina (Portada)',
      prevPageAria: 'Pàgina anterior',
      nextPageAria: 'Pàgina següent',
      lastPageAria: 'Última pàgina (Contraportada)',
      pageWord: 'Pàg.',
      ofWord: 'de',
      coverBadge: 'EDICIÓ OFICIAL COMPETICIÓ · 2026',
      coverTitle: 'CATÀLEG GENERAL RAL·LI & FIA 2026',
      coverSubtitle: 'Equipament homologat FIA, gàbies antivolc Annex J, xassís, frenada, escapaments i electrònica de competició.',
      coverTagline: 'MONTMELÓ · CIRCUIT DE BARCELONA-CATALUNYA',
      coverStats: [
        { label: 'Referències FIA', value: '248' },
        { label: 'Capítols Tècnics', value: '12' },
        { label: 'Vehicles + Universal', value: '13' },
        { label: 'Tarifa Vigència', value: '2026' },
      ],
      coverOpenBtn: 'Obrir Catàleg i Passar Pàgines',
      brandsFeaturedLabel: 'Marques Oficials Distribuïdes',
      editorialTag: 'PRESENTACIÓ TÈCNICA · MONTMELÓ 2026',
      editorialTitle: 'Enginyeria de Ral·li i Distribució Homologada FIA',
      editorialP1: "Des de 2004 al costat del Circuit de Barcelona-Catalunya, PreparadorsEsportius S.A. selecciona i verifica cada peça de competició sota les normatives vigents de l'Annex J i els butlletins tècnics FIA 2026.",
      editorialP2: "Aquest catàleg editorial reuneix les 248 referències oficials del nostre magatzem tècnic per a vehicles de ral·li moderns, copes de promoció, històrics FIA i equipament complet de seguretat per a pilot i copilot.",
      editorialPillarsTitle: 'Pilars Tècnics & Serveis de Taller',
      editorialPillars: [
        {
          title: 'Homologacions FIA Vigents',
          desc: 'Seients 8855-2021 (10 anys), arnesos 8853-2016, extinció Novec 1230 i arcs Annex J Art. 253.',
        },
        {
          title: 'Estoc i Enviament 24/48h',
          desc: 'Expedició express des de Montmeló i unitat mòbil de recanvis oficials al parc d’assistència.',
        },
      ],
      dynoSummaryTitle: 'Banc de Potència 4x4 Sincronitzat (1.200 CV)',
      dynoSummaryDesc: 'Cartografies ECU/TCU personalitzades Stage 1, 2 i 3 amb Anti-Lag (ALS), Launch Control i gràfiques certificades.',
      indexEyebrow: 'SUMARI GENERAL · EDICIÓ 2026',
      indexTitle: 'Índex de Capítols',
      indexSubtitle: 'Fes clic sobre qualsevol capítol o pàgina per obrir directament la secció del catàleg.',
      coverEntryLabel: 'Portada Oficial 2026',
      editorialEntryLabel: 'Presentació & Guia FIA',
      indexEntryLabel: 'Índex General',
      backCoverEntryLabel: 'Contraportada & Contacte',
      chapterPrefix: 'Capítol',
      refsWord: 'ref.',
      pageShort: 'Pàg.',
      runningHeaderRight: 'PREPARADORS ESPORTIUS S.A. · TARIFA 2026',
      runningFooterNote: 'Preus orientatius sense IVA · Estoc i muntatge a Montmeló',
      vatExclNote: 'sense IVA',
      refPrefix: 'REF.',
      backCoverTag: 'BASE TÈCNICA & DISTRIBUCIÓ OFICIAL',
      backCoverTitle: 'La teva escuderia tècnica al peu del Circuit',
      backCoverSubtitle: 'Assessorament en homologacions FIA, muntatge al taller de Montmeló, assistència a trams i enviaments express 24/48h.',
      backCoverAddressLabel: 'Taller Central & Banc 4x4',
      backCoverAddress: 'Carrer del Motorsport, Nau 14 · 08160 Montmeló (Barcelona)',
      backCoverHoursLabel: 'Horari Taller & Recanvis',
      backCoverHours: 'Dilluns a Divendres: 08:30–13:30 i 15:00–19:30 · Dissabtes: 09:00–13:00',
      backCoverContactLabel: 'Atenció Directa & Urgències Ral·li',
      backCoverPhone: 'Tel. Taller: +34 938 456 789',
      backCoverEmergency: 'Urgències Trams: +34 670 123 456',
      backCoverEmail: 'contacte@preparadorsesportius.cat',
      backCoverWeb: 'www.preparadorsesportius.cat',
      backCoverCerts: 'FIA 8855-2021 · FIA 8853-2016 · FIA 8865-2015 · Annex J Art. 253 · ISO 9001',
      backCoverEditionCode: 'EDICIÓ DIGITAL 2026 · REF. PE-CAT-2026',
      backCoverDisclaimer: 'Simulació acadèmica estudiantil sense activitat mercantil real.',
    },
    footer: {
      studentTitle: "Avís d'Àmbit Estudiantil & Projecte Acadèmic",
      studentDesc: "Aquesta és una web de prova fictícia generada exclusivament per a finalitats d'aprenentatge i avaluació acadèmica en desenvolupament frontend (React + Tailwind CSS).",
      viewDeclaration: 'Veure Declaració Acadèmica',
      brandTagline: 'S.A. · Motorsport & FIA Homologation',
      brandDesc: "Especialistes en la distribució d'accessoris homologats per la FIA, construcció d'arcs de seguretat sota l'Annex J de l'Art. 253 i posada a punt en banc de potència 4x4 per a vehicles de competició de ral·li.",
      badgeIso: 'ISO 9001 TÈCNIC',
      sectionsTitle: 'Seccions Web',
      sectionLabels: {
        inici: 'Inici',
        cataleg: 'Catàleg',
        quisom: 'Qui Som',
        blog: 'Blog & Butlletins',
        contacte: 'Contacte i Taller',
      },
      officeTitle: 'Oficina i Atenció',
      address: 'Carrer del Motorsport 14, 08160 Montmeló (Barcelona)',
      hours: 'Horari: Dl a Dv 08:00 - 19:30 h',
      newsletterTitle: 'Butlletins Tècnics FIA',
      newsletterDesc: "Rep alertes immediates sobre canvis d'homologació, caducitat de baquets i novetats de reglament de ral·li.",
      newsletterPlaceholder: 'el-teu-correu@escuderia.cat',
      newsletterBtn: "Subscriure's a Novetats Tècniques",
      newsletterSending: 'Enviant...',
      newsletterSuccessPrefix: '✓ Sol·licitud enviada! Ref:',
      newsletterDownloadPdf: 'Descarregar Resguard PDF',
      newsletterGeneratingPdf: 'Generant PDF...',
      newsletterErrorDefault: "No s'ha pogut completar la subscripció. Torna-ho a provar.",
      newsletterErrorConnection: 'Error de connexió en enviar la subscripció.',
      legalNotice: 'Avís Legal (Fictici)',
      privacyPolicy: 'Política de Privacitat',
      cookiePolicy: 'Política de Cookies',
      studentNotice: 'Avís Estudiantil',
      copyright: '© 2026 PreparadorsEsportius S.A. — Web de prova per a projecte acadèmic estudiantil.',
    },
    cookieBanner: {
      ariaLabel: "Avís d'acceptació de cookies",
      title: "Avís d'acceptació de cookies",
      descBefore: "Aquest lloc web utilitza cookies tècniques i d'emmagatzematge local per conservar la cistella de pressupost i millorar l'experiència de navegació. Pots acceptar-les o consultar la nostra",
      policyLink: 'Política de Cookies',
      rejectBtn: 'Rebutjar',
      essentialBtn: 'Només essencials',
      acceptBtn: 'Acceptar cookies',
    },
    legalModals: {
      closeAria: 'Tancar',
      closeBtn: "D'acord, tancar",
      estudiantil: {
        title: 'Declaració de Projecte Acadèmic Estudiantil',
        boxTitle: "Avís d'Ús Estrictament Acadèmic",
        boxBody: "Aquest lloc web correspon a un exercici pràctic desenvolupat dins l'àmbit formatiu i estudiantil de desenvolupament frontend amb tecnologies React i Tailwind CSS.",
        pBeforeBrand: '',
        pAfterBrand: "és una marca fictícia creada únicament per a simular un entorn corporatiu i d'e-commerce tècnic de motorsport i accessoris de ral·li homologats per la FIA.",
        bullets: [
          "No s'efectuen transaccions monetàries reals ni comandes vinculants.",
          'Els preus, referències i fitxes són purament il·lustratius basats en normatives públiques esportives.',
          'No es recull ni es comercialitza informació personal a tercers amb finalitats publicitàries.',
          "Els logotips i mencions a la FIA (Fédération Internationale de l'Automobile), RFEDA o FCA es fan com a referència esportiva contextual de caràcter educatiu.",
        ],
      },
      avisLegal: {
        title: 'Avís Legal Fictici (Entorn Acadèmic)',
        p1: "En compliment de l'article 10 de la Llei 34/2002, de serveis de la societat de la informació i comerç electrònic (LSSI), s'informa que aquest portal web és una demostració d'aprenentatge.",
        companyLabel: 'Raó Social:',
        companyValue: 'PreparadorsEsportius S.A. (Fictícia)',
        nifLabel: 'NIF / CIF:',
        nifValue: 'A-08998877 (Exemple acadèmic)',
        addressLabel: 'Domicili Social:',
        addressValue: 'Carrer del Motorsport 14, 08160 Montmeló (Barcelona)',
        contactLabel: 'Contacte:',
        p2: "La propietat intel·lectual dels dissenys i la programació pertany a l'estudiant i creador del projecte. Les imatges s'utilitzen amb finalitats formatives.",
      },
      privacitat: {
        title: 'Política de Privacitat Fictícia',
        p1: 'D’acord amb el Reglament General de Protecció de Dades (RGPD UE 2016/679) i la LOPDGDD 3/2018:',
        p2: "Les dades introduïdes en els formularis de contacte i configurador de pressupost es processen localment al navegador com a simulació funcional i no s'emmagatzemen en bases de dades permanents amb finalitats de venda.",
        p3: 'Podeu exercir qualsevol dret d’accés, rectificació o cancel·lació enviant una petició simulada a través del nostre formulari de contacte.',
      },
      cookies: {
        title: 'Política de Cookies',
        p1: "Aquest lloc web utilitza exclusivament cookies tècniques i d'emmagatzematge local (LocalStorage) estrictament necessàries per a mantenir la selecció del carretó de pressupost i les preferències d'interfície.",
        p2: "No s'utilitzen cookies de seguiment de tercers, publicitat comportamental ni perfilat comercial. Podeu esborrar l'estat en qualsevol moment netejant la memòria cau del vostre navegador.",
      },
    },
    termsModal: {
      title: "Condicions d'Ús",
      closeAria: "Tancar condicions d'ús",
      closeBtn: "D'acord, tancar",
      introBeforeBrand: 'és una botiga en línia i plataforma tècnica propietat de',
      introMid: 'amb CIF:',
      introAfter: "(Inscrita al Registre Mercantil de Barcelona, amb seu a Carrer del Motorsport, Nau 14, Polígon Industrial Circuit de Catalunya, 08160 Montmeló), dedicada a la venda d'accessoris, sistemes d'escapament i equipament esportiu homologat i de competició per a vehicles de ral·li i motorsport. La nostra finalitat és oferir al client els millors productes relacionats amb la preparació, la seguretat FIA i el rendiment del seu vehicle, treballant amb les principals marques del sector.",
      paymentTitle: 'Formes de pagament',
      paymentItems: [
        'Transferència bancària.',
        'Ingrés a qualsevol sucursal del BBVA.',
        'Bizum.',
        'Pagament a terminis finançat a 3, 6 o 12 mesos.',
        "Pagament contra reemborsament (senyal d'un 30% del total per avançat).",
        'Pagament per PAYPAL intermediari segur (www.paypal.es).',
        'Pagament mitjançant targeta de crèdit: VISA, MASTERCARD...',
      ],
      howToOrderTitle: 'Com realitzo la meva comanda?',
      howToOrderSteps: [
        'Seleccionar el(s) producte(s).',
        'Afegir a la cistella de la compra / sol·licitud.',
        'Confirmar articles i unitats.',
        "Seleccionar forma d'enviament.",
        'Seleccionar forma de pagament.',
        'Confirmar totes les dades i acceptar les condicions.',
        'Finalitzar la comanda i rebre per correu electrònic la confirmació.',
      ],
      howToOrderHelp: "Si teniu dubtes en qualsevol d'aquests passos, podeu posar-vos en contacte amb nosaltres per correu electrònic o des del formulari de contacte.",
      conditionsTitle: 'Condicions Generals',
      promo1: "* El codi de descompte B.FRIDAY per al Black Friday només és aplicable a comandes de més de 200 €. Aquesta promoció no és vàlida per a comandes ja realitzades i que estiguin pendents d'entregar. Tampoc s'acceptaran cancel·lacions de comanda per tornar a comprar durant la promoció el mateix producte o el mateix producte i algun d'addicional. Els 20 € de descompte només s'aplicaran un cop per comanda, independentment que es compri més d'un article.",
      promo2: "* Les despeses d'enviament gratuïtes de promocions temporals només són vàlides per a enviaments dins de la península.",
      clauses: [
        "1- El preu dels articles inclou l'IVA. Tots els nostres preus estan en actualització constant (almenys cada 24 h) en funció dels preus marcats pels fabricants, els costos de transport i la demanda. Alguns dels nostres preus i ofertes només són vàlids per dies i hores limitats.",
        "2- Els articles de carrosseria i fibra s'entreguen sense pintar.",
        "3- En realitzar la comanda s'accepta que s'ha entès i comprès perfectament l'article i totes les seves característiques, consultant si cal per telèfon, correu electrònic o al web del mateix fabricant de cada article.",
        '4- Els preus marcats amb 0 € i 999.999 € s’han de consultar per saber el preu real en funció del model de vehicle.',
        "5.1- Les despeses generades en la realització de comandes via PAYPAL (un 3,5% sobre el valor) seran assumides pel comprador (sigui quin sigui el motiu de la devolució o cancel·lació de la comanda, incloent-hi la no acceptació del termini d'entrega o la manca d'estoc en el moment de la comanda).",
        "6.1- Les despeses generades per devolucions via PAYPAL de comandes anul·lades (un 3,5% sobre el valor) seran assumides pel comprador (sigui quin sigui el motiu de la devolució o cancel·lació de la comanda, incloent-hi la no acceptació del termini d'entrega o la manca d'estoc en el moment de la comanda).",
        "7- Devolucions: Per a la devolució de qualsevol article és necessari i obligatori que aquest no hagi estat utilitzat i que conservi tots els embalatges originals. El client enviarà el material a les nostres instal·lacions de Montmeló (a l'adreça indicada per la companyia en el moment de confirmar la devolució mitjançant agència privada de missatgeria amb justificant de recepció; no s'acceptaran entregues en mà sense cita) i, després de comprovar-ne l'estat, es procedirà a la devolució si escau, mai abans de rebre i verificar el material retornat. En el cas de les comandes importades sota comanda des d'altres països i enviades directament des del fabricant, en cas de devolució per voluntat del client i no per un error o problema, l'enviament haurà de ser pagat pel client fins a l'origen de la mercaderia. No s'acceptaran devolucions d'articles enviats correctament i sense defectes passats 14 dies naturals des de l'entrega. En el cas que ens hàgim equivocat de producte o que aquest arribi defectuós, ens encarregarem d'enviar-vos l'article correcte (avís dins les 48 hores amb fotografies i referència gravada). No es muntarà ni manipularà el producte abans de la resposta de PreparadorsEsportius S.A. i/o el fabricant. No s'accepten devolucions basades en sonoritat d'escapaments ni s'abonen costos de muntatge/desmuntatge o estada en tallers.",
        "8- En el cas de qualsevol producte, si no s'indica específicament, no inclourà accessoris addicionals com embellidors, reixetes o fixacions especials, encara que apareguin a la fotografia. Les fotos amb l'article muntat al vehicle no inclouen el cotxe ni altres peces.",
        "9- Productes importats en exclusiva o fora d'estoc podrien no complir els terminis habituals; avisarem el client per indicar el termini correcte sense indemnitzacions per retards.",
        '10- Alguns productes poden variar lleugerament respecte a la seva fotografia per canvis del fabricant.',
        "11- Els articles que no indiquin explícitament homologació per a la ITV poden no tenir-ne. Des del 14/01/2013 la llei exigeix informe de conformitat (no inclòs al preu). Supressors de silenciador/catalitzador, arcs Annex J, baquets de competició o mapes de ral·li són d'ús exclusiu en competició i no aptes per a ITV/via pública.",
        "12- Si es rebutja l'entrega del producte, el senyal del reemborsament es perdrà; en altres formes de pagament el client assumirà els costos de retorn i una penalització del 30% de l'import total.",
        "13- En els enviaments contra reemborsament, el percentatge aplicat per l'empresa de transport va a càrrec del comprador.",
        '14- En vehicles a partir del 2005 pot ser necessari tallar o adaptar la línia de sèrie o punts de fixació; cal verificar-ho prèviament o consultar amb fotos a contacte@preparadorsesportius.cat.',
        '15- Garanties: La garantia del producte és la del fabricant (1 o 2 anys segons referència), prèvia entrega de codis, fotos i inspecció de fàbrica. No cobreix mal ús, impactes en cursa ni despeses de taller o muntatge.',
        '16- Els trams d’escapament esportius amb silenciadors/catalitzadors i certs components de fricció/suspensió requereixen de 2 a 3 setmanes de rodatge fins assolir el seu comportament o so definitiu dins dels límits legals.',
        "17- Enviaments a Ceuta, Melilla, Canàries i fora d'Espanya: duanes a càrrec del comprador, ports calculats manualment i descomptat manual de l'IVA per a Canàries, Ceuta i Melilla.",
        "18- Danys de transport: cal avisar per correu electrònic i trucar a l'agència dins les 24 hores següents a la recepció amb fotos del paquet i del producte sense muntar-lo ni manipular-lo.",
        '19- En cap cas es cobreixen costos de muntatge/desmuntatge, enviaments addicionals, indisponibilitat del vehicle ni estada en tallers.',
        '20- Les comandes personalitzades o a mida que requereixin fitxa tècnica del vehicle comporten un 50% de cost en cas de cancel·lació i no admeten devolucions.',
        '21- Tots els preus del web són vàlids llevat d’error tipogràfic.',
        '22- Productes de gran volum (>1 × 0,5 × 0,5 m) o gran pes (>30 kg) poden no admetre contra reemborsament i requereixen recàlcul d’enviament.',
        "23- Ens reservem el dret de cancel·lar qualsevol comanda per raons objectives (fi de fabricació, trencament d'estoc o manca de dades del vehicle) retornant el 100% de l'import pagat.",
        "24- Jurisdicció i fur aplicable: Llei espanyola i submissió als Jutjats i Tribunals de la ciutat de Barcelona.",
        '25- La nul·litat de qualsevol de les condicions anteriors no anul·larà la resta.',
        "26- Les condicions de privacitat i confidencialitat d'aquest acord es regiran per les indicades a la nostra Política de Privacitat i Confidencialitat i són d'acceptació obligatòria.",
      ],
      contactTitle: 'Contacte',
      contactIntro: 'Si teniu qualsevol consulta o dubte, podeu contactar amb PreparadorsEsportius S.A. a través de:',
      contactBullets: [
        'Correu electrònic: contacte@preparadorsesportius.cat',
        'A través del formulari de la secció Contacte del nostre web',
        'Telèfon: +34 938 456 789 (Urgències de cursa: +34 670 123 456)',
      ],
      contactOutro: 'Si teniu qualsevol suggeriment, envieu-nos-el; estarem encantats de poder millorar el nostre servei!',
    },
    privacyModal: {
      title: 'Confidencialitat i ús de cookies',
      closeAria: 'Tancar privacitat i confidencialitat',
      closeBtn: "D'acord, tancar",
      introBold: "Informació al visitant del nostre web (soci, client o visitant d'ara endavant) de l'existència del fitxer i sol·licitud del consentiment per al tractament automatitzat de les dades:",
      introText1: "amb relació a les dades de caràcter personal facilitades pel soci o client als formularis que puguin existir al lloc web www.preparadorsesportius.cat (botiga en línia i plataforma tècnica propietat de PreparadorsEsportius S.A., amb CIF: A-08998877, inscrita al Registre Mercantil de Barcelona i amb seu a Carrer del Motorsport, Nau 14, Polígon Industrial Circuit de Catalunya, 08160 Montmeló), compleix la normativa vigent establerta a la Llei Orgànica 15/1999 de Protecció de Dades, la LOPDGDD 3/2018 i el Reglament UE 2016/679 (RGPD / GDPR), així com la resta de legislació que la desenvolupa,",
      introText2: "i informa l'usuari que les dades referides seran incloses en un fitxer per al seu tractament automatitzat, prestant el client el seu consentiment mitjançant l'acceptació d'aquestes condicions.",
      whoTitle: 'Qui és el Responsable del tractament de les teves dades?',
      whoBody: 'www.preparadorsesportius.cat (botiga en línia i taller especialitzat en ral·li i motorsport propietat de PreparadorsEsportius S.A., amb CIF: A-08998877, inscrita al Registre Mercantil de Barcelona, Polígon Industrial Circuit de Catalunya, Nau 14, 08160 Montmeló).',
      purposeTitle: 'Amb quina finalitat tractem les teves dades personals?',
      purposeBody: "PreparadorsEsportius S.A. tractarà aquestes dades per a la facturació, l'enviament i entrega del producte, la gestió dels serveis tècnics, reprogramacions en banc 4x4 o homologacions sol·licitades, la formalització de la compravenda realitzada, reserva de productes, avisos de disponibilitat, promocions de productes relacionats amb els consultats o comprats sempre vinculats a la temàtica del nostre web, pagaments i cobraments i atenció de possibles reclamacions.",
      rightsTitle: 'Quins són els teus drets quan ens facilites les teves dades i com pots exercir-los?',
      rightsBold: "Drets d'accés, rectificació, supressió, portabilitat i limitació o oposició:",
      rightsBody1: "l'usuari que introdueixi les seves dades personals als diferents formularis està facultat per exercitar aquests drets sol·licitant-ho per correu electrònic a contacte@preparadorsesportius.cat, incloent-hi còpia del DNI o document identificatiu equivalent.",
      rightsBody2: 'PreparadorsEsportius S.A. es compromet al respecte i confidencialitat absoluta en la recollida i el tractament de les dades personals del client, sense cedir-les a tercers sense consentiment previ.',
      retentionTitle: 'Per quant de temps conservarem les teves dades?',
      retentionP1: 'Les teves dades seran conservades mentre duri la relació contractual i comercial amb nosaltres, fins que en sol·licitis la supressió, així com durant el temps necessari per complir les obligacions legals.',
      securityBold: 'Seguretat:',
      securityText: "PreparadorsEsportius S.A. assegura l'absoluta confidencialitat i privacitat de les dades personals recollides mitjançant les mesures de seguretat previstes al Reial Decret 994/1999 i el RGPD per evitar l'alteració, pèrdua o accés no autoritzat. L'empresa no serà responsable d'incidències derivades d'atacs inevitables o manca de diligència de l'usuari amb les seves claus.",
      truthBold: 'Veracitat de les dades:',
      truthText: "el client és responsable de la veracitat de les seves dades i de mantenir-les actualitzades. En cas de fallada greu de seguretat, s'avisarà els afectats i autoritats competents.",
      legitimationTitle: 'Legitimació i terminis de conservació',
      legitimationBody: "La base per al tractament de les dades és el consentiment dels usuaris mitjançant l'acceptació d'aquestes Condicions i de les Condicions d'Ús disponibles a www.preparadorsesportius.cat. En cas de no facilitar les dades necessàries, no serà possible la compra o contractació en línia.",
      cookiesTitle: 'Política de Cookies',
      cookiesIntro: "Aquest web utilitza cookies pròpies i de tercers per a la navegació i el mesurament estadístic. A continuació es detallen les cookies utilitzades:",
      ownCookiesTitle: 'Cookies pròpies necessàries per navegar per la pàgina',
      thirdCookiesTitle: 'Cookies de tercers',
      tableHeaders: { cookie: 'COOKIE', purpose: 'FINALITAT', duration: 'DURADA', domain: 'DOMINI' },
      ownCookiesRows: [
        { name: 'OsCsid', purpose: "Identificador de sessió necessari perquè l'usuari pugui navegar pel web.", duration: 'Sessió' },
        { name: 'CookiesDirective', purpose: "Emmagatzema la data i hora d'acceptació de la directiva de cookies del web.", duration: 'Permanent' },
      ],
      thirdCookiesRows: [
        { name: '_utma (1)', purpose: 'Cookie fixada per analytics.js (Universal Analytics) per distingir usuaris.', duration: 'Persistent' },
        { name: '_utmz (1)', purpose: "Cookie d'analytics.js per identificar l'origen de la visita.", duration: 'Persistent' },
        { name: '_utmb (1)', purpose: "Cookie d'analytics.js per gestionar sessions d'usuari.", duration: 'Persistent' },
        { name: '_utmt (1)', purpose: "Cookie d'analytics.js per limitar la taxa de peticions.", duration: 'Persistent' },
        { name: '_utmc (1)', purpose: "Cookie d'analytics.js per operar conjuntament amb _utmb.", duration: 'Persistent' },
        { name: '__zlcmid (2)', purpose: "Identificador per mantenir una sessió de xat d'assistència.", duration: 'Persistent' },
      ],
      note1Bold: '(1) Cookies de Google Analytics:',
      note1Text: 'permeten fer un seguiment estadístic del lloc web (nombre de visites, durada, pàgina d’origen, ubicació aproximada). Consulteu la pàgina de privacitat de Google per deshabilitar-les.',
      note2Bold: '(2) Cookies de Zopim:',
      note2TextBefore: 'utilitzades per al xat. Més informació a',
      note2TextAfter: '(no som responsables del contingut de llocs de tercers).',
      note3Bold: "(3) Cookies d'AddThis:",
      note3TextBefore: 'utilitzades per compartir en xarxes socials. Més informació a',
      note3TextAfter: '.',
      note4Bold: '(4) Cookies de Twitter:',
      note4TextBefore: 'utilitzades per compartir a Twitter/X. Més informació a',
      note4TextAfter: '.',
      browserIntro: 'Si preferiu restringir, bloquejar o eliminar les cookies d’aquest lloc web, podeu fer-ho des de la configuració del vostre navegador:',
      browserLinks: [
        { prefix: 'Per a més informació sobre Explorer / Edge', linkText: 'feu clic aquí', href: 'https://support.microsoft.com/ca-es/windows/suprimir-i-administrar-galetes-168dab11-0753-043d-7c16-ede5947fc64d' },
        { prefix: 'Per a més informació sobre Firefox', linkText: 'feu clic aquí', href: 'https://support.mozilla.org/ca/kb/Galetes' },
        { prefix: 'Per a més informació sobre Opera', linkText: 'feu clic aquí', href: 'https://help.opera.com/en/latest/web-preferences/#cookies' },
        { prefix: 'Per a més informació sobre Google Chrome', linkText: 'feu clic aquí', href: 'https://support.google.com/chrome/answer/95647?hl=ca' },
        { prefix: 'Per a més informació sobre Safari', linkText: 'feu clic aquí', href: 'https://support.apple.com/ca-es/guide/safari/sfri11471/mac' },
      ],
    },
  },

  es: {
    pageTitles: {
      inici: 'Inicio | PreparadorsEsportius S.A. — Ingeniería de Rally y FIA',
      cataleg: 'Catálogo | PreparadorsEsportius S.A.',
      quisom: 'Quiénes Somos | PreparadorsEsportius S.A.',
      blog: 'Blog Técnico FIA | PreparadorsEsportius S.A.',
      contacte: 'Contacto y Taller | PreparadorsEsportius S.A.',
    },
    toast: {
      addedToCartSuffix: 'añadido a la cesta',
    },
    cartPrefill: {
      header: 'Solicitud de Presupuesto FIA para los siguientes accesorios seleccionados:',
      homolPrefix: 'Homol:',
      footer: 'Por favor, enviadnos disponibilidad en el taller de Montmeló y presupuesto cerrado.',
    },
    disclaimerBanner: {
      badge: 'Proyecto Académico Estudiantil',
      beforeHighlight: 'Esta plataforma web es una',
      highlight: 'simulación ficticia de prueba',
      afterHighlight: 'generada en el ámbito de aprendizaje universitario/estudiantil. No tiene actividad mercantil real.',
      companyTag: 'PreparadorsEsportius S.A. (Ficticia)',
      closeAria: 'Cerrar aviso académico',
      closeTitle: 'Cerrar aviso',
    },
    navbar: {
      subtitle: 'Homologaciones FIA y Reprogramaciones ECU',
      links: {
        inici: 'Inicio',
        cataleg: 'Catálogo',
        quisom: 'Quiénes Somos',
        blog: 'Blog',
        contacte: 'Contacto',
      },
      downloadCatalogFull: 'Descargar Catálogo',
      downloadCatalogShort: 'Catálogo 2026',
      cart: 'Cesta',
      cartTitle: 'Ver Cesta',
      cartAria: 'Cesta de productos FIA',
      menuAria: 'Menú de navegación',
      emergencyLine: 'Urgencias de Rally: +34 670 123 456',
      languageAria: 'Seleccionar idioma de la página',
    },
    hero: {
      h1Part1: 'Ingeniería de Rally &',
      h1Highlight: 'Accesorios Homologados',
      h1Part2: 'por la FIA',
      introBeforeBrand: 'En',
      introMid: 'convertimos la pasión por la competición en rendimiento puro sobre asfalto y tierra. Somos distribuidores oficiales de equipamiento de seguridad homologado por la FIA, fabricantes de arcos multipunto para pasaporte técnico y especialistas en',
      introBold: 'reprogramaciones electrónicas de alta precisión en banco de potencia 4x4',
      ecuTitle: 'También realizamos reprogramaciones de centralita (ECU / TCU)',
      ecuBodyBefore: 'Desarrollamos cartografías a medida en nuestro',
      ecuBodyBold: 'banco de potencia 4x4 sincronizado',
      ecuBodyAfter: '(Stage 1, Stage 2, multimapas seleccionables, Anti-Lag / ALS, Launch Control y limitadores de tracción) para sacar el máximo rendimiento a tu coche de rally o calle.',
      ctaCatalog: 'Explorar Catálogo Homologado',
      ctaDyno: 'Solicitar Reprogramación & Dyno',
      ctaBulletins: 'Boletines FIA',
      trust1: 'Certificados FIA vigentes',
      trust2: 'Gráfica de potencia antes/después',
      trust3: 'Recambios en el parque de asistencia',
      stats: [
        { value: '+22', label: 'Años de Trayectoria', detail: 'Fundada en 2004 junto al Circuit de Barcelona-Catalunya' },
        { value: '100%', label: 'Certificación FIA', detail: 'Todos los componentes cuentan con ficha y sello homologado vigente' },
        { value: '+540', label: 'Vehículos Preparados', detail: 'Desde copas de promoción hasta WRC2 y Campeonatos de España' },
        { value: '24/48h', label: 'Asistencia en Tramos', detail: 'Unidad móvil de recambios oficiales en el parque de asistencia' },
      ],
      dynoBadge1: 'EJEMPLO REPRO STAGE 1',
      dynoBadge2: 'EJEMPLO REPRO STAGE 2',
      dynoBadge3: 'EJEMPLO REPRO STAGE 3',
      telemetryTitle: 'TELEMETRÍA OBD2',
      boostSuffix: 'BOOST',
      modelLabel: 'Modelo:',
      stockLabel: 'Stock:',
      afterLabel: 'Después:',
      clickHint: 'Haz clic en cada opción para comparar los stages',
      stageTabs: { stage1: 'Stage 1', stage2: 'Stage 2 (Rally)', stage3: 'Stage 3 Pro' },
      metricBefore: 'Antes (Stock)',
      metricAfter: 'Ahora (Repro)',
      metricTorque: 'Par Después',
      dynoFooter: 'Medido y garantizado en tiempo real en nuestro banco de potencia 4x4 sincronizado.',
    },
    about: {
      title: 'Quiénes Somos: Pasión, Ciencia y Seguridad en el Rally',
      subtitleBefore: 'Fundada en 2004 junto a las curvas del Circuit de Barcelona-Catalunya,',
      subtitleAfter: 'nació con un propósito claro: acercar los estándares de seguridad e ingeniería del WRC a todos los pilotos, copilotos y equipos de rally.',
      storyTitle: 'Te ayudamos a perfeccionar tu coche de rally',
      storyP1: 'No somos un simple distribuidor de accesorios. Somos un equipo de competición en activo formado por ingenieros mecánicos, preparadores de chasis y técnicos de parque de asistencia que trabajamos directamente sobre el terreno contigo para llevar tu vehículo al siguiente nivel.',
      storyP2: 'Analizamos el comportamiento real de tu coche en tramo para ajustar cada detalle clave: calibración de electrónica y mapas en nuestro banco de potencia 4x4, puesta a punto de suspensiones y geometrías para asfalto o tierra, equilibrado de pesos por rueda, mejora de frenada y aligeramiento estructural.',
      storyP3: 'Además, seleccionamos e instalamos exclusivamente recambios y equipamiento FIA trazable compatibles con tu montura específica para que ganes confianza, tracción y décimas al cronómetro desde el primer tramo hasta la llegada al parque cerrado.',
      teamPhotoTitle: 'Estos somos nosotros: nuestro equipo de competición de rally',
      teamPhotoDescBefore: 'Técnicos, ingenieros de pista y pilotos de',
      teamPhotoDescAfter: 'en el parque de asistencia con nuestro coche de rally, trasladando la experiencia directa de los tramos a la preparación de tu vehículo desde Montmeló.',
      teamLocation: 'Base Técnica: Circuit de Barcelona-Catalunya, Montmeló',
      certEyebrow: 'Certificaciones y Especialidades Oficiales',
      certHeading: 'Homologación FIA, Electrónica 4x4 y Taller Certificado',
      certCards: [
        {
          tag: 'RALLY MOTORSPORT · FIA 2026/2027',
          title: 'Equipamiento Homologado FIA de Última Generación',
          desc: 'Trabajamos exclusivamente con material certificado para la temporada 2026/2027 bajo las normativas más estrictas de seguridad pasiva y activa: baquets de carbono (FIA 8855-2021 hasta 42G), arneses de 6 puntos (FIA 8853-2016) y extinción automática con gas limpio Novec 1230 (FIA 8865-2015).',
          bullets: [
            'Etiqueta holográfica y número de serie trazable FIA',
            'Vigencias oficiales de hasta 10 años para WRC, ERC y S-CER',
          ],
        },
        {
          tag: 'REPROGRAMACIONES ECU · BANCO 4X4',
          title: 'Calibración Electrónica a Medida en Tiempo Real',
          desc: 'Nuestro departamento de electrónica desarrolla cartografías personalizadas para centralitas ECU y TCU sobre nuestro banco de potencia 4x4 sincronizado (hasta 1.200 CV), garantizando máxima fiabilidad térmica y ganancia real de potencia y par motor.',
          bullets: [
            'Stage 1, Stage 2 y Stage 3 con multimapa (Asfalto / Tierra)',
            'Anti-Lag System (ALS), Launch Control y gráfica antes/después',
          ],
        },
        {
          tag: 'TALLER CERTIFICADO · ANEXO J ART. 253',
          title: 'Construcción Estructural y Pasaporte Técnico',
          desc: 'Estamos acreditados para el diseño CAD, conformado por mandril y soldadura TIG de arcos de seguridad multipunto en acero aeronáutico al Cromo-Molibdeno 25CrMo4, cumpliendo al milímetro los requisitos del Artículo 253 del Anexo J de la FIA.',
          bullets: [
            'Dossier de soldador homologado y ensayos no destructivos',
            'Tramitación directa de Pasaporte Técnico ante FCA y RFEDA',
          ],
        },
      ],
      pillarsHeading: 'Los Cuatro Pilares de Nuestro Compromiso Deportivo',
      values: [
        {
          title: 'Rigor Reglamentario Absoluto',
          desc: 'Conocemos al detalle cada línea del Anexo J de la FIA y los boletines técnicos más recientes. Cero sorpresas en las verificaciones de carrera.',
        },
        {
          title: 'Ingeniería de Competición',
          desc: 'Banco de potencia 4x4 de 1.200 CV, calibración láser de chasis y desarrollo de estructuras soldadas por TIG de alta precisión.',
        },
        {
          title: 'Servicio Directo en Parque de Asistencia',
          desc: 'Camiones taller propios presentes en los principales rallyes de asfalto y tierra del país con recambio homologado inmediato.',
        },
        {
          title: 'Asesoramiento a Medida',
          desc: 'Ayudamos tanto a pilotos privados como a grandes escuderías a optimizar el presupuesto cumpliendo las máximas exigencias de seguridad.',
        },
      ],
      auditedLabel: 'Auditado anualmente',
      facilitiesHeading: 'Instalaciones y Equipamiento de Vanguardia',
      facilities: [
        {
          title: 'Banco de Potencia 4x4 Sincronizado',
          description: 'Medidor dinamométrico de rodillos de alta precisión capaz de soportar hasta 1.200 CV y 1.400 Nm de par motor, con simulación de carga dinámica y ventilación de alta presión.',
          tag: '1.200 CV · Calibración ECU',
        },
        {
          title: 'Departamento de Estructuras y Soldadura TIG',
          description: 'Instalaciones homologadas para el conformado, doblado por mandril y soldadura de arcos de seguridad en acero 25CrMo4, siguiendo las especificaciones del Anexo J de la FIA.',
          tag: '25CrMo4 · Certificado Técnico',
        },
        {
          title: 'Unidad Móvil de Asistencia en Tramos',
          description: 'Camiones taller totalmente equipados presentes en los parques de asistencia de campeonatos autonómicos, S-CER y pruebas internacionales de rally, con recambio homologado inmediato.',
          tag: 'Soporte 24h en Carrera',
        },
      ],
      availableTeams: 'Disponible para equipos',
      priorBooking: 'Reserva previa',
      teamHeading: 'Equipo Técnico Especializado',
      teamSubtitle: 'Ingenieros y técnicos formados directamente bajo las directrices técnicas de la FIA.',
      teamMembers: [
        {
          name: 'Marc Rovira',
          role: 'Ingeniero Jefe de Homologaciones FIA',
          experience: '18 años de experiencia en WRC y ERC',
          badge: 'Inspector Certificado',
        },
        {
          name: 'Carles Fontanals',
          role: 'Especialista en Chasis y Arcos de Seguridad',
          experience: 'Más de 300 jaulas soldadas para competición',
          badge: 'Soldador Acreditado TIG',
        },
        {
          name: 'Laura Soler',
          role: 'Jefa de Seguridad Activa y Extinción',
          experience: 'Especialista en sistemas de gas Novec y telemetría',
          badge: 'Certificación FIA 8865',
        },
      ],
    },
    blog: {
      eyebrow: 'Actualidad y Reglamentación FIA',
      title: 'Blog Técnico del Preparador',
      subtitle: 'Análisis rigurosos de los últimos cambios normativos de la FIA, guías de construcción de vehículos de rally y recomendaciones de mantenimiento preventivo de seguridad.',
      badge2026: 'Boletines Técnicos Homologados 2026',
      readArticle: 'Leer artículo',
      closeArticleAria: 'Cerrar artículo',
      authorPrefix: 'Autor:',
      officialRefLabel: 'Documento de Referencia Oficial:',
      publishedBy: 'Publicado por el Departamento Técnico de PreparadorsEsportius S.A.',
      closeReading: 'Cerrar lectura',
      posts: [
        {
          id: 'normativa-fia-8855-2021',
          title: 'Actualización FIA 8855-2021: Requisitos y caducidad de los baquets en competición de rally',
          date: '14 de octubre de 2026',
          readTime: '5 min de lectura',
          category: 'Reglamentación FIA',
          authorName: 'Marc Rovira',
          authorRole: 'Ingeniero Jefe de Homologaciones FIA',
          summary: 'Analizamos el cambio normativo que introduce la validez de 10 años en asientos homologados 8855-2021 y los ensayos de choque dinámico a 42G.',
          content: [
            'La Federación Internacional del Automóvil (FIA) introdujo el estándar 8855-2021 para elevar drásticamente la integridad estructural de los baquets en caso de impacto lateral y vuelco severo en rallyes.',
            'A diferencia de la anterior norma 8855-1999 (con 5 años de vigencia), la nueva homologación extiende la vida útil hasta 10 años naturales, siempre que no haya sufrido un accidente con deformación visible o fractura.',
            'Puntos clave a tener en cuenta en las verificaciones técnicas:',
            '1. Los soportes del asiento deben ser obligatoriamente los testados por el fabricante junto con el modelo de baquet.',
            '2. No se admiten adaptadores ni taladros adicionales en las bases.',
            '3. El uso de protecciones de cabeza (orejeras HANS / cervicales) es obligatorio en todos los vehículos de categorías Rally2, Rally3 y Rally4.',
            'En PreparadorsEsportius S.A. ofrecemos el servicio oficial de revisión de chasis y control dimensional para garantizar que vuestro habitáculo cumple al 100% antes de cada rally.',
          ],
          fiaDocRef: 'FIA Technical Bulletin No. 2026-08 / Safety Appendix J',
        },
        {
          id: 'passaport-tecnic-rally4',
          title: 'Cómo tramitar el Pasaporte Técnico FIA de un vehículo Rally4 paso a paso',
          date: '28 de septiembre de 2026',
          readTime: '7 min de lectura',
          category: 'Preparación de Competición',
          authorName: 'Carles Fontanals',
          authorRole: 'Responsable Técnico de Taller y Geometría',
          summary: 'Todo el procedimiento desde el diseño del arco según Anexo J hasta las verificaciones de peso mínimo, brida de admisión y precintado de componentes.',
          content: [
            'El pasaporte técnico es el documento oficial de identidad deportiva de vuestro vehículo de competición. Sin él, ningún comisario técnico permitirá tomar la salida.',
            'A la hora de construir o transformar una carrocería, los pasos fundamentales son:',
            '1. Diseño y conformado del arco de seguridad según el Art. 253 del Anexo J FIA.',
            '2. Emisión de la ficha de soldador homologado y comprobación por ultrasonidos o radiografía de las uniones estructurales.',
            '3. Verificación del peso en vacío según la ficha de homologación de la marca (mínimo reglamentario de la categoría Rally4: 1.080 kg con la tripulación).',
            '4. Instalación de los dispositivos de extinción y cortacorrientes con acceso exterior debidamente señalizado con los adhesivos reglamentarios FIA (letra E roja sobre círculo blanco y rayo negro sobre fondo azul).',
            'Nuestro departamento de ingeniería se encarga de todo el trámite ante la federación autonómica y estatal para que el coche llegue verificado y listo para competir.',
          ],
          fiaDocRef: 'Guía Homologaciones FCA / RFEDA 2026',
        },
        {
          id: 'manteniment-extincio-novec',
          title: 'Protocolo de mantenimiento y verificación periódica de los sistemas de extinción Novec 1230',
          date: '10 de septiembre de 2026',
          readTime: '4 min de lectura',
          category: 'Seguridad en Carrera',
          authorName: 'Laura Soler',
          authorRole: 'Técnica Especialista en Sistemas de Seguridad Activa',
          summary: 'Por qué el gas Novec ha desplazado a la espuma tradicional y cómo evitar penalizaciones en verificaciones administrativas por caducidad de carga.',
          content: [
            'Los sistemas de extinción automática con gas limpio Novec 1230 (FIA 8865-2015) se han convertido en el referente en todas las categorías FIA.',
            'Sus principales ventajas son la extinción en menos de 3 segundos por enfriamiento térmico, cero residuos que dañen la electrónica o el motor, y un peso de botella mucho más contenido.',
            'Puntos críticos que revisamos en nuestras instalaciones:',
            '- Comprobación de presión del manómetro compensado por temperatura.',
            '- Estado de la batería de la centralita de disparo eléctrico (revisión del led de continuidad del cableado).',
            '- Inspección de los difusores orientados a los colectores de escape y al pedalier del habitáculo.',
            '- Sellado y etiqueta de homologación con código de verificación QR para los comisarios técnicos.',
          ],
          fiaDocRef: 'FIA Standard 8865-2015 Regulations Bulletin',
        },
      ],
    },
    catalog: {
      eyebrowPrefix: 'Catálogo Técnico Oficial ·',
      eyebrowSuffix: 'modelos de coche + Equipamiento Universal FIA)',
      title: 'Catálogo Comparativo de Rally y Competición',
      subtitlePart1: 'Disponemos de',
      subtitleStrong1: '2 opciones reales de mercado',
      subtitlePart2: 'por apartado: una alternativa',
      subtitleStrong2: 'Accesible / Clubman',
      subtitlePart3: 'y una alternativa',
      subtitleStrong3: 'Pro / Competición Top',
      subtitlePart4: '. Las piezas mecánicas se adaptan a cada vehículo, mientras que el equipamiento de piloto y extinción (monos, botas, guantes, cascos y extintores) es',
      subtitleStrong4: 'universal FIA',
      carsPlusUniversal: 'coches + Universal FIA',
      twoOptionsPerSection: '2 opciones/apartado',
      productsCountSuffix: 'productos',
      searchPlaceholder: 'Buscar producto, marca (Sparco, Öhlins, Braid...), coche o norma FIA...',
      tierTabs: { tots: '2 Opciones (Comparar)', estandar: 'Accesible', pro: 'Pro Top' },
      sortAria: 'Ordenar productos',
      sortOptions: {
        default: 'Ordenar: Parejas (Accesible vs Pro)',
        priceAsc: 'Precio: De menor a mayor',
        priceDesc: 'Precio: De mayor a menor',
        nameAsc: 'Nombre alfabético (A-Z)',
      },
      productTypeLabel: 'Tipo de producto',
      allSectionsLabel: 'Todos los apartados',
      selectCategoryAria: 'Seleccionar tipo de producto',
      universalFiaBadge: 'Universal FIA',
      universalFiaNoCar: 'Universal FIA · No depende del coche',
      vehicleLabel: 'Vehículo',
      allCarsAndUniversal: 'Todos los coches y universal',
      selectVehicleAria: 'Seleccionar vehículo',
      streetFilters: { tots: 'Todos los usos', street: 'Homologado Calle', race: 'Solo Competición' },
      universalHint: 'Monos, Botas/Guantes, Cascos/HANS y Extinción son universales y se pueden elegir en el desplegable de tipo de producto.',
      noResults: '0 resultados encontrados',
      showingWord: 'Mostrando',
      ofWord: 'de',
      productsWord: 'productos',
      resetFilters: 'Restablecer filtros',
      prevPageAria: 'Página anterior',
      nextPageAria: 'Página siguiente',
      pageShort: 'Pág.',
      universalBannerTitle: 'Equipamiento Universal FIA:',
      universalBannerBody: 'Este apartado (Monos, Botas y Guantes, Cascos/HANS o Extinción) no depende del modelo de coche y es compatible con cualquier vehículo de competición.',
      optionPro: 'Opción Pro',
      optionAccessible: 'Opción Accesible',
      vsAccessibleSuffix: 'vs accesible',
      inStockFast: 'En stock · Rápido',
      madeToOrder: 'Bajo pedido',
      applicationLabel: 'Aplicación:',
      compatShortLabel: 'Compatib.:',
      universalFiaShort: 'Universal FIA',
      fiaStandardLabel: 'Norma FIA:',
      streetItvShort: 'Uso / ITV:',
      streetLegalYes: 'Apto calle',
      raceOnlyLabel: 'Solo competición',
      shippingShort: 'Env.:',
      specsBtn: 'Ficha Técnica',
      downloadPdfBtn: 'Descargar PDF',
      generatingPdf: 'Generando...',
      addToCartBtn: 'Añadir a la cesta',
      addedBtn: 'Añadido',
      emptySearchMessage: 'No se han encontrado productos con esta combinación de filtros.',
      showAllPrefix: 'Mostrar todos los',
      showAllSuffix: 'productos',
      prevBtn: 'Anterior',
      nextBtn: 'Siguiente',
      ctaTitle: '¿Quieres combinar piezas de gama accesible y gama pro para tu presupuesto de temporada?',
      ctaDesc: 'Nuestros ingenieros te ayudan a optimizar dónde invertir (suspensiones, frenos, seguridad FIA 8855-2021) para Peugeot 106/205, Audi Quattro, Escort, Subaru, Fabia RS, Peugeot 208, Hyundai i20 y Renault Clio.',
      ctaButton: 'Consultar Ingeniero',
      categories: {
        backets: { label: 'Baquets y Asientos', shortDesc: 'Asientos monocasco FIA y bases específicas' },
        gabies: { label: 'Jaulas Antivuelco', shortDesc: 'Arcos 25CrMo4 y Fe45 soldados o atornillados' },
        llantes: { label: 'Llantas de Rally', shortDesc: 'Asfalto, tierra y nieve con PCD específico' },
        volants: { label: 'Volantes y Piñas', shortDesc: 'Alcántara, piel vuelta y desconexión rápida' },
        monos: { label: 'Monos y Nomex', shortDesc: 'Monos multicapa y ropa interior ignífuga' },
        sabates: { label: 'Botas y Guantes', shortDesc: 'Calzado ignífugo y guantes de máximo tacto' },
        cascs: { label: 'Cascos y FHR/HANS', shortDesc: 'Cascos con intercomunicador y protección cervical' },
        escapes: { label: 'Escapes y Colectores', shortDesc: 'Líneas Inox/Inconel, catalizadores HJS FIA' },
        suspensio: { label: 'Suspensiones y Amortiguadores', shortDesc: 'Coilovers 1, 2 y 3 vías asfalto y grava' },
        frens: { label: 'Frenos y Pastillas', shortDesc: 'Pinzas monobloque, discos flotantes y frenos hidráulicos' },
        extincio: { label: 'Extinción y Seguridad', shortDesc: 'Novec 1230, cortacorrientes, policarbonato y cintas' },
        electronica: { label: 'Electrónica, ECU e Intercom', shortDesc: 'ECUs programables, displays, tripmasters y radio' },
      },
      universalVehicle: { name: 'Universal FIA (No depende del coche)', era: 'Piloto y Seguridad' },
    },
    technicalModal: {
      fiaStandardPrefix: 'Norma FIA:',
      refPrefix: 'Ref:',
      closeAria: 'Cerrar ventana',
      zoomAriaPrefix: 'Ampliar imagen de',
      zoomTitle: 'Haz clic para ampliar la foto',
      validityLabel: 'Vigencia Homologación',
      weightLabel: 'Peso Verificado',
      compatLabel: 'Compatibilidad confirmada',
      disciplinesLabel: 'Disciplinas recomendadas',
      specsHeading: 'Especificaciones Técnicas',
      materialsHeading: 'Materiales y Composición',
      logisticsHeading: 'Logística y Entrega',
      shippingCostLabel: 'Coste de envío',
      freeFromPrefix: 'Gratis >',
      deliveryTimeLabel: 'Plazo estimado',
      carrierLabel: 'Transportista',
      closeBtn: 'Cerrar',
      downloadPdfBtn: 'Descargar Ficha PDF',
      generatingPdf: 'Generando PDF...',
      addToCartBtn: 'Añadir a la Cesta',
    },
    lightbox: {
      closeAria: 'Cerrar imagen ampliada',
      closeBtn: 'Cerrar',
    },
    cartDrawer: {
      title: 'Cesta',
      singularItem: 'componente seleccionado',
      pluralItems: 'componentes seleccionados',
      closeAria: 'Cerrar panel',
      emptyTitle: 'La cesta está vacía',
      emptyDesc: 'Añade accesorios o recambios desde el catálogo a tu cesta técnica de rally.',
      exploreCatalog: 'Explorar Catálogo',
      removeTitle: 'Eliminar',
      minusTitle: 'Restar unidad',
      plusTitle: 'Sumar unidad',
      subtotal: 'Subtotal estimado',
      vat: 'IVA reglamentario (21%)',
      totalEstimate: 'Total Estimación',
      clearBtn: 'Vaciar',
      clearTitle: 'Vaciar selección',
      proceedBtn: 'Tramitar con Formulario',
      disclaimer: 'Precio sin compromiso. Validado por nuestro equipo de ingenieros.',
    },
    contact: {
      eyebrow: 'Atención Directa a Equipos y Pilotos',
      title: 'Contacto y Servicios Operativos',
      subtitle: 'Ponte en contacto con nuestro departamento de ingeniería para pedidos de accesorios, consultas de reglamentación o preparación integral de chasis.',
      hqBadge: 'Sede Central y Taller de Competición',
      hqSubtitle: 'Instalaciones técnicas homologadas por la FCA y RFEDA.',
      addressLabel: 'Dirección Física de Oficina y Taller',
      addressLines: [
        'Carrer del Motorsport, Nau 14',
        'Polígono Industrial Circuit de Catalunya',
        '08160 Montmeló, Barcelona (Cataluña)',
      ],
      copiedAddress: 'Dirección copiada al portapapeles',
      copyAddress: 'Copiar dirección completa',
      phonesLabel: 'Teléfonos de Atención Técnica',
      officePhoneLabel: 'Centralita Oficina:',
      emergencyPhone: 'Urgencias Parque de Asistencia: +34 670 123 456 (24h en carrera)',
      emailLabel: 'Correo Electrónico Corporativo',
      hoursLabel: 'Horario de Trabajo',
      hoursLine1Before: 'Lunes a Viernes:',
      hoursLine1Bold: '08:00 - 19:30 h',
      hoursLine1After: '(ininterrumpido)',
      hoursLine2: 'Fines de semana: Asistencia en carreras según calendario oficial FCA/RFEDA/WRC.',
      mapTitle: 'Localización Estratégica',
      mapBadge: 'A 2 min del Circuito',
      mapDesc: 'Sector Motorsport Montmeló · Acceso directo C-17 / AP-7',
      formTitle: 'Formulario de Solicitud Operativa y Pedidos',
      formSubtitle: 'Rellena los datos para recibir respuesta del ingeniero responsable en un máximo de 24 horas laborables.',
      successBadge: 'Petición Registrada con Éxito',
      successThanks: 'Gracias,',
      ticketCodeLabel: 'Código de Ticket Técnico:',
      regDateLabel: 'Fecha de Registro:',
      teamLabel: 'Equipo / Escudería:',
      summaryLabel: 'Resumen Consulta Operativa:',
      successDesc: 'Vuestra petición se ha enviado correctamente a nuestro equipo técnico. Un ingeniero homologador se pondrá en contacto para coordinar los detalles.',
      downloadPdf: 'Descargar Resguardo PDF',
      generatingPdf: 'Generando PDF...',
      sendAnother: 'Enviar otra consulta',
      fieldName: 'Nombre y Apellidos',
      placeholderName: 'Ej: Jordi Solà i Roca',
      fieldCompany: 'Empresa / Escudería / Equipo',
      placeholderCompany: 'Ej: Escuderia Osona / RallyTeam BCN',
      fieldEmail: 'Correo Electrónico',
      placeholderEmail: 'equipo@motorsport.cat',
      fieldPhone: 'Teléfono de Contacto',
      placeholderPhone: '+34 600 000 000',
      fieldCategory: 'Categoría / Disciplina',
      disciplines: [
        { value: 'Rally2', label: 'Rally2 / R5 (FIA WRC2)' },
        { value: 'Rally4', label: 'Rally4 (Campeonato Autonómico / ERC)' },
        { value: 'Rally5', label: 'Rally5 (Copas de Promoción)' },
        { value: 'Grup N / A', label: 'Grupo N / Grupo A / N5' },
        { value: 'Historics', label: 'Históricos Pre-90 / Pre-2000' },
        { value: 'Regularitat', label: 'Regularidad Sport' },
        { value: 'Altres', label: 'Montaña / Circuitos / Todoterreno' },
      ],
      fieldRequestType: 'Objeto de la Petición',
      requestTypes: [
        { value: 'Comanda Accessoris FIA', label: 'Pedido de Accesorios Homologados FIA' },
        { value: 'Assessorament Tècnic', label: 'Asesoramiento Técnico Personalizado' },
        { value: 'Reprogramació ECU Banc 4x4', label: 'Reprogramación de Centralita ECU en Banco 4x4 (Stage 1 / Stage 2)' },
        { value: 'Fabricació Arc Annex J', label: 'Fabricación de Arco de Seguridad (Anexo J)' },
        { value: 'Passaport Tècnic', label: 'Tramitación de Pasaporte Técnico FCA/RFEDA' },
        { value: 'Banc de Potència', label: 'Reserva de Banco de Potencia 4x4' },
        { value: 'Assistència a Ral·li', label: 'Servicio de Asistencia Mecánica en Carrera' },
      ],
      fieldInquiry: 'Consulta Operativa Detallada',
      placeholderInquiry: 'Indica aquí las características del vehículo, calendario de carreras previsto, referencias de homologación necesarias o cualquier duda técnica para nuestro equipo...',
      consentBeforeTerms: 'He leído las',
      termsLink: 'Condiciones de Uso',
      consentBetween: 'y las condiciones de',
      privacyLink: 'Privacidad/Confidencialidad',
      consentAfter: 'y las acepto.',
      submitBtn: 'Enviar Consulta Operativa al Equipo Técnico',
      submittingBtn: 'Enviando Consulta...',
      errorDefault: 'No se ha podido enviar el formulario. Inténtalo de nuevo en unos instantes.',
      errorConnection: 'Error de conexión al enviar la consulta. Comprueba tu conexión a internet e inténtalo de nuevo.',
      cartSummaryTitle: 'Resumen de Productos para Confirmar',
      cartSummarySubtitle: 'Revisa los artículos, su descripción y cantidades antes de confirmar la solicitud.',
      cartItemsSingular: 'artículo',
      cartItemsPlural: 'artículos',
      addMoreProducts: 'Añadir más productos',
      removeItemAria: 'Eliminar producto',
      subtotalLabel: 'Subtotal productos (sin IVA):',
      vatLabel: 'IVA (21%):',
      totalLabel: 'Total estimado (IVA incluido):',
      commentsLabel: 'Comentarios Adicionales',
      optionalTag: '(Opcional)',
      commentsPlaceholder: 'Si deseas dejar algún otro comentario (vehículo, fechas de carrera, dudas de montaje, etc.), escríbelo aquí...',
      confirmOrderBtn: 'Confirmar Pedido y Enviar Solicitud',
      confirmedProductsTitle: 'Productos Confirmados:',
      additionalCommentsTitle: 'Comentarios Adicionales:',
      noAdditionalComments: 'Sin comentarios adicionales.',
      qtyLabel: 'Cantidad',
      operatingWarningTitle: 'Advertencia de Funcionamiento y Verificación Técnica',
      operatingWarningP1: 'Al confirmar y enviar esta solicitud de pedido, nuestro departamento de ingeniería se pondrá en contacto con usted para solicitarle el envío de la ficha técnica del vehículo (Permiso de Circulación, Tarjeta ITV o Pasaporte Técnico FIA y número de bastidor VIN) con el fin de verificar y confirmar formalmente la compatibilidad exacta de los componentes.',
      operatingWarningP2: 'La presente solicitud tiene carácter de pre-reserva técnica y no genera ningún cargo ni compromiso definitivo de entrega hasta que PreparadorsEsportius S.A. valide la disponibilidad de stock, el plazo de expedición y la adecuación reglamentaria.',
      operatingWarningP3: 'Una vez confirmada documentalmente la compatibilidad, recibirá la confirmación formal del pedido y la correspondiente factura proforma. La instalación de material de competición debe efectuarse por personal cualificado conforme al Anexo J de la FIA.',
    },
    assessoramentModal: {
      title: 'Solicitud de Asesoramiento Técnico',
      subtitle: 'Cuéntanos qué coche preparas y recibirás orientación directa de nuestros ingenieros sobre homologación FIA, chasis y puesta a punto.',
      closeAria: 'Cerrar asesoramiento',
      successBadge: 'Asesoramiento Solicitado',
      successThanks: 'Gracias,',
      refLabel: 'Referencia:',
      dateLabel: 'Fecha de Registro:',
      areaLabel: 'Área técnica:',
      vehicleLabel: 'Vehículo:',
      successDesc: 'Hemos recibido correctamente tu consulta de asesoramiento técnico. Un ingeniero especialista en tu categoría contactará contigo en menos de 24 horas laborables.',
      downloadPdf: 'Descargar Resguardo PDF',
      generatingPdf: 'Generando PDF...',
      closeBtn: 'Cerrar',
      fieldName: 'Nombre y Apellidos',
      placeholderName: 'Ej: Marc Vilalta',
      fieldEmail: 'Correo Electrónico',
      placeholderEmail: 'piloto@escuderia.cat',
      fieldPhone: 'Teléfono de Contacto',
      placeholderPhone: '+34 600 000 000',
      fieldVehicle: 'Vehículo / Modelo de Rally',
      placeholderVehicle: 'Ej: Peugeot 208 Rally4 / GR Yaris',
      fieldDiscipline: 'Categoría / Disciplina',
      disciplines: [
        { value: 'Rally2', label: 'Rally2 / R5 (FIA WRC2)' },
        { value: 'Rally4', label: 'Rally4 (Campeonato Autonómico / ERC)' },
        { value: 'Rally5', label: 'Rally5 (Copas de Promoción)' },
        { value: 'Grup N / A', label: 'Grupo N / Grupo A / N5' },
        { value: 'Historics', label: 'Históricos Pre-90 / Pre-2000' },
        { value: 'Regularitat', label: 'Regularidad Sport' },
        { value: 'Altres', label: 'Montaña / Circuitos / Otros' },
      ],
      fieldArea: 'Área de Asesoramiento',
      areas: [
        { value: 'Preparació Integral / Xassís', label: 'Preparación Integral / Chasis' },
        { value: 'Suspensions i Geometries', label: 'Suspensiones y Geometrías' },
        { value: 'Reprogramació ECU i Banc 4x4', label: 'Reprogramación ECU y Banco 4x4' },
        { value: 'Homologació FIA i Verificacions', label: 'Homologación FIA y Verificaciones' },
        { value: 'Selecció Gamma Accessible vs Pro', label: 'Selección Gama Accesible vs Pro' },
        { value: 'Arcs de Seguretat Annex J', label: 'Arcos de Seguridad Anexo J' },
      ],
      fieldMessage: '¿Qué quieres mejorar o consultar?',
      placeholderMessage: 'Explícanos tu objetivo, presupuesto aproximado, tipo de superficie (asfalto/tierra) o qué dudas técnicas tienes...',
      engineerNote: 'Respuesta directa de un ingeniero de rallyes.',
      submitBtn: 'Solicitar Asesoramiento',
      submittingBtn: 'Enviando...',
      errorDefault: 'No se ha podido enviar la solicitud de asesoramiento. Inténtalo de nuevo.',
      errorConnection: 'Error de conexión al enviar el asesoramiento. Comprueba tu conexión e inténtalo de nuevo.',
    },
    flipbook: {
      docTitle: 'Catálogo Digital 2026 | PreparadorsEsportius S.A.',
      toolbarSubtitle: 'Catálogo Digital Competición 2026',
      searchPlaceholder: 'Buscar producto, marca o SKU...',
      searchNoResults: 'Ningún producto encontrado en el catálogo',
      indexBtn: 'Índice',
      thumbnailsBtn: 'Vista Páginas',
      singlePageMode: '1 Página',
      bookSpreadMode: 'Modo Libro',
      zoomInAria: 'Ampliar zoom',
      zoomOutAria: 'Reducir zoom',
      downloadPdfBtn: 'Descargar PDF',
      generatingPdf: 'Generando PDF...',
      fullscreenAria: 'Pantalla completa',
      closeBtn: 'Cerrar Catálogo',
      closeAria: 'Cerrar visor de catálogo digital',
      firstPageAria: 'Primera página (Portada)',
      prevPageAria: 'Página anterior',
      nextPageAria: 'Página siguiente',
      lastPageAria: 'Última página (Contraportada)',
      pageWord: 'Pág.',
      ofWord: 'de',
      coverBadge: 'EDICIÓN OFICIAL COMPETICIÓN · 2026',
      coverTitle: 'CATÁLOGO GENERAL RALLY & FIA 2026',
      coverSubtitle: 'Equipamiento homologado FIA, arcos antivuelco Anexo J, chasis, frenado, escapes y electrónica de competición.',
      coverTagline: 'MONTMELÓ · CIRCUIT DE BARCELONA-CATALUNYA',
      coverStats: [
        { label: 'Referencias FIA', value: '248' },
        { label: 'Capítulos Técnicos', value: '12' },
        { label: 'Vehículos + Universal', value: '13' },
        { label: 'Tarifa Vigencia', value: '2026' },
      ],
      coverOpenBtn: 'Abrir Catálogo y Pasar Páginas',
      brandsFeaturedLabel: 'Marcas Oficiales Distribuidas',
      editorialTag: 'PRESENTACIÓN TÉCNICA · MONTMELÓ 2026',
      editorialTitle: 'Ingeniería de Rally y Distribución Homologada FIA',
      editorialP1: 'Desde 2004 junto al Circuit de Barcelona-Catalunya, PreparadorsEsportius S.A. selecciona y verifica cada componente de competición bajo las normativas vigentes del Anexo J y los boletines técnicos FIA 2026.',
      editorialP2: 'Este catálogo editorial reúne las 248 referencias oficiales de nuestro almacén técnico para vehículos de rally modernos, copas de promoción, históricos FIA y equipamiento completo para piloto y copiloto.',
      editorialPillarsTitle: 'Pilares Técnicos y Servicios de Taller',
      editorialPillars: [
        {
          title: 'Homologaciones FIA Vigentes',
          desc: 'Asientos 8855-2021 (10 años), arneses 8853-2016, extinción Novec 1230 y arcos Anexo J Art. 253.',
        },
        {
          title: 'Stock y Envío 24/48h',
          desc: 'Expedición exprés desde Montmeló y unidad móvil de recambios oficiales en parque de asistencia.',
        },
      ],
      dynoSummaryTitle: 'Banco de Potencia 4x4 Sincronizado (1.200 CV)',
      dynoSummaryDesc: 'Cartografías ECU/TCU personalizadas Stage 1, 2 y 3 con Anti-Lag (ALS), Launch Control y gráficas certificadas.',
      indexEyebrow: 'SUMARIO GENERAL · EDICIÓN 2026',
      indexTitle: 'Índice de Capítulos',
      indexSubtitle: 'Haz clic en cualquier capítulo o página para abrir directamente esa sección del catálogo.',
      coverEntryLabel: 'Portada Oficial 2026',
      editorialEntryLabel: 'Presentación y Guía FIA',
      indexEntryLabel: 'Índice General',
      backCoverEntryLabel: 'Contraportada y Contacto',
      chapterPrefix: 'Capítulo',
      refsWord: 'ref.',
      pageShort: 'Pág.',
      runningHeaderRight: 'PREPARADORS ESPORTIUS S.A. · TARIFA 2026',
      runningFooterNote: 'Precios orientativos sin IVA · Stock y montaje en Montmeló',
      vatExclNote: 'sin IVA',
      refPrefix: 'REF.',
      backCoverTag: 'BASE TÉCNICA Y DISTRIBUCIÓN OFICIAL',
      backCoverTitle: 'Tu escudería técnica a pie de Circuito',
      backCoverSubtitle: 'Asesoramiento en homologaciones FIA, montaje en taller de Montmeló, asistencia en tramos y envíos exprés 24/48h.',
      backCoverAddressLabel: 'Taller Central y Banco 4x4',
      backCoverAddress: 'Carrer del Motorsport, Nave 14 · 08160 Montmeló (Barcelona)',
      backCoverHoursLabel: 'Horario Taller y Recambios',
      backCoverHours: 'Lunes a Viernes: 08:30–13:30 y 15:00–19:30 · Sábados: 09:00–13:00',
      backCoverContactLabel: 'Atención Directa y Urgencias Rally',
      backCoverPhone: 'Tel. Taller: +34 938 456 789',
      backCoverEmergency: 'Urgencias Tramos: +34 670 123 456',
      backCoverEmail: 'contacte@preparadorsesportius.cat',
      backCoverWeb: 'www.preparadorsesportius.cat',
      backCoverCerts: 'FIA 8855-2021 · FIA 8853-2016 · FIA 8865-2015 · Anexo J Art. 253 · ISO 9001',
      backCoverEditionCode: 'EDICIÓN DIGITAL 2026 · REF. PE-CAT-2026',
      backCoverDisclaimer: 'Simulación académica estudiantil sin actividad mercantil real.',
    },
    footer: {
      studentTitle: 'Aviso de Ámbito Estudiantil y Proyecto Académico',
      studentDesc: 'Esta es una web de prueba ficticia generada exclusivamente para fines de aprendizaje y evaluación académica en desarrollo frontend (React + Tailwind CSS).',
      viewDeclaration: 'Ver Declaración Académica',
      brandTagline: 'S.A. · Motorsport & FIA Homologation',
      brandDesc: 'Especialistas en la distribución de accesorios homologados por la FIA, construcción de arcos de seguridad bajo el Anexo J del Art. 253 y puesta a punto en banco de potencia 4x4 para vehículos de competición de rally.',
      badgeIso: 'ISO 9001 TÉCNICO',
      sectionsTitle: 'Secciones Web',
      sectionLabels: {
        inici: 'Inicio',
        cataleg: 'Catálogo',
        quisom: 'Quiénes Somos',
        blog: 'Blog y Boletines',
        contacte: 'Contacto y Taller',
      },
      officeTitle: 'Oficina y Atención',
      address: 'Carrer del Motorsport 14, 08160 Montmeló (Barcelona)',
      hours: 'Horario: Lu a Vi 08:00 - 19:30 h',
      newsletterTitle: 'Boletines Técnicos FIA',
      newsletterDesc: 'Recibe alertas inmediatas sobre cambios de homologación, caducidad de baquets y novedades de reglamento de rally.',
      newsletterPlaceholder: 'tu-correo@escuderia.cat',
      newsletterBtn: 'Suscribirse a Novedades Técnicas',
      newsletterSending: 'Enviando...',
      newsletterSuccessPrefix: '✓ ¡Solicitud enviada! Ref:',
      newsletterDownloadPdf: 'Descargar Resguardo PDF',
      newsletterGeneratingPdf: 'Generando PDF...',
      newsletterErrorDefault: 'No se ha podido completar la suscripción. Inténtalo de nuevo.',
      newsletterErrorConnection: 'Error de conexión al enviar la suscripción.',
      legalNotice: 'Aviso Legal (Ficticio)',
      privacyPolicy: 'Política de Privacidad',
      cookiePolicy: 'Política de Cookies',
      studentNotice: 'Aviso Estudiantil',
      copyright: '© 2026 PreparadorsEsportius S.A. — Web de prueba para proyecto académico estudiantil.',
    },
    cookieBanner: {
      ariaLabel: 'Aviso de aceptación de cookies',
      title: 'Aviso de aceptación de cookies',
      descBefore: 'Este sitio web utiliza cookies técnicas y de almacenamiento local para conservar la cesta de presupuesto y mejorar la experiencia de navegación. Puedes aceptarlas o consultar nuestra',
      policyLink: 'Política de Cookies',
      rejectBtn: 'Rechazar',
      essentialBtn: 'Solo esenciales',
      acceptBtn: 'Aceptar cookies',
    },
    legalModals: {
      closeAria: 'Cerrar',
      closeBtn: 'De acuerdo, cerrar',
      estudiantil: {
        title: 'Declaración de Proyecto Académico Estudiantil',
        boxTitle: 'Aviso de Uso Estrictamente Académico',
        boxBody: 'Este sitio web corresponde a un ejercicio práctico desarrollado dentro del ámbito formativo y estudiantil de desarrollo frontend con tecnologías React y Tailwind CSS.',
        pBeforeBrand: '',
        pAfterBrand: 'es una marca ficticia creada únicamente para simular un entorno corporativo y de comercio electrónico técnico de motorsport y accesorios de rally homologados por la FIA.',
        bullets: [
          'No se efectúan transacciones monetarias reales ni pedidos vinculantes.',
          'Los precios, referencias y fichas son puramente ilustrativos basados en normativas públicas deportivas.',
          'No se recopila ni se comercializa información personal a terceros con fines publicitarios.',
          'Los logotipos y menciones a la FIA (Fédération Internationale de l’Automobile), RFEDA o FCA se realizan como referencia deportiva contextual de carácter educativo.',
        ],
      },
      avisLegal: {
        title: 'Aviso Legal Ficticio (Entorno Académico)',
        p1: 'En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y comercio electrónico (LSSI), se informa que este portal web es una demostración de aprendizaje.',
        companyLabel: 'Razón Social:',
        companyValue: 'PreparadorsEsportius S.A. (Ficticia)',
        nifLabel: 'NIF / CIF:',
        nifValue: 'A-08998877 (Ejemplo académico)',
        addressLabel: 'Domicilio Social:',
        addressValue: 'Carrer del Motorsport 14, 08160 Montmeló (Barcelona)',
        contactLabel: 'Contacto:',
        p2: 'La propiedad intelectual de los diseños y la programación pertenece al estudiante y creador del proyecto. Las imágenes se utilizan con fines formativos.',
      },
      privacitat: {
        title: 'Política de Privacidad Ficticia',
        p1: 'De acuerdo con el Reglamento General de Protección de Datos (RGPD UE 2016/679) y la LOPDGDD 3/2018:',
        p2: 'Los datos introducidos en los formularios de contacto y configurador de presupuesto se procesan localmente en el navegador como simulación funcional y no se almacenan en bases de datos permanentes con fines de venta.',
        p3: 'Podéis ejercer cualquier derecho de acceso, rectificación o cancelación enviando una petición simulada a través de nuestro formulario de contacto.',
      },
      cookies: {
        title: 'Política de Cookies',
        p1: 'Este sitio web utiliza exclusivamente cookies técnicas y de almacenamiento local (LocalStorage) estrictamente necesarias para mantener la selección de la cesta de presupuesto y las preferencias de interfaz.',
        p2: 'No se utilizan cookies de seguimiento de terceros, publicidad comportamental ni perfilado comercial. Podéis borrar el estado en cualquier momento limpiando la caché de vuestro navegador.',
      },
    },
    termsModal: {
      title: 'Condiciones de Uso',
      closeAria: 'Cerrar condiciones de uso',
      closeBtn: 'De acuerdo, cerrar',
      introBeforeBrand: 'es una tienda on-line y plataforma técnica propiedad de',
      introMid: 'con CIF:',
      introAfter: '(Inscrita en el Registro Mercantil de Barcelona, con sede en Carrer del Motorsport, Nau 14, Polígono Industrial Circuit de Catalunya, 08160 Montmeló), dedicada a la venta de accesorios, sistemas de escape y equipamiento deportivo homologado y de competición para vehículos de rally y motorsport. Nuestra finalidad es ofrecer al cliente los mejores productos relacionados con la preparación, la seguridad FIA y el rendimiento de su vehículo, trabajando con las principales marcas del sector.',
      paymentTitle: 'Formas de pago',
      paymentItems: [
        'Transferencia bancaria.',
        'Ingreso en cualquier sucursal del BBVA.',
        'Bizum.',
        'Pago a plazos financiado a 3, 6 o 12 meses.',
        'Pago Contra Reembolso (Señal de un 30% del total por adelantado).',
        'Pago por PAYPAL intermediario seguro (www.paypal.es).',
        'Pago mediante tarjeta de crédito: VISA, MASTERCARD...',
      ],
      howToOrderTitle: '¿Cómo realizo mi pedido?',
      howToOrderSteps: [
        'Seleccionar el(los) producto(s).',
        'Añadir a la cesta de la compra / solicitud.',
        'Confirmar artículos y unidades.',
        'Seleccionar forma de envío.',
        'Seleccionar forma de pago.',
        'Confirmar todos los datos y aceptar las condiciones.',
        'Finalizar la compra y recibir por email confirmación del pedido.',
      ],
      howToOrderHelp: 'Si tiene dudas en cualquiera de estos pasos, puede ponerse en contacto con nosotros por email o desde el formulario de contacto.',
      conditionsTitle: 'Condiciones Generales',
      promo1: '* El código de descuento B.FRIDAY para el Black Friday solo es aplicable a pedidos de más de 200 €. Esta promoción no es válida para pedidos ya realizados y pendientes de entregar. Tampoco se aceptarán cancelaciones para volver a comprar el mismo producto durante la promoción. Los 20 € de descuento solo se aplicarán una vez por pedido.',
      promo2: '* Los gastos de envío gratuitos de promociones temporales solo son válidos para envíos dentro de la península.',
      clauses: [
        '1- El precio de los artículos incluye el IVA. Nuestros precios se actualizan regularmente (al menos cada 24 h) según fabricantes, transporte y demanda.',
        '2- Los artículos de carrocería y fibra se entregan sin pintar.',
        '3- Al realizar el pedido se acepta que se ha comprendido perfectamente el artículo y sus características.',
        '4- Los precios marcados con 0 € y 999.999 € deben ser consultados para conocer el precio real según vehículo.',
        '5.1- Los gastos generados vía PAYPAL (3,5% sobre el valor) serán asumidos por el comprador en cualquier devolución o cancelación.',
        '6.1- Los gastos generados por devoluciones vía PAYPAL de pedidos anulados (3,5% sobre el valor) serán asumidos por el comprador.',
        '7- Devoluciones: El artículo no debe haber sido usado y debe conservar embalajes originales. Envío por mensajería privada con acuse a nuestras instalaciones de Montmeló en un plazo máximo de 14 días naturales. En pedidos defectuosos o erróneos, avisar en 48 h con fotos y referencia grabada sin montar ni manipular la pieza. No se aceptan devoluciones por sonoridad de escapes ni se abonan gastos de taller.',
        '8- Salvo indicación expresa, el producto no incluye embellecedores, rejillas ni el vehículo mostrado en fotos.',
        '9- Productos importados o fuera de stock pueden variar su plazo de entrega sin indemnización por retrasos.',
        '10- Algunos productos pueden variar ligeramente respecto a su fotografía por cambios del fabricante.',
        '11- Los artículos que no indiquen homologación ITV carecen de ella. Desde el 14/01/2013 se requiere informe de conformidad (no incluido). Supresores, jaulas Anexo J, baquets de competición y mapas de rally son solo para competición.',
        '12- Si se rechaza la entrega, se perderá la señal en contrareembolsos o se aplicarán gastos de retorno y penalización del 30% en el resto de métodos.',
        '13- En envíos contrareembolso, el porcentaje de la agencia corre a cargo del comprador.',
        '14- En vehículos desde 2005 puede ser necesario cortar o adaptar la línea de serie o soportes; consúltanos previamente enviando fotos a contacte@preparadorsesportius.cat.',
        '15- Garantías: Según fabricante (1 o 2 años), aportando códigos grabados, fotos y revisión en fábrica. No cubre mal uso, golpes en carrera ni costes de montaje.',
        '16- Los escapes deportivos con silenciadores/catalizadores y componentes nuevos requieren 2 a 3 semanas de rodaje para su sonido/rendimiento definitivo.',
        '17- Envíos a Ceuta, Melilla, Canarias y extranjero: aduanas a cargo del comprador, portes manuales e IVA descontado manualmente en Canarias, Ceuta y Melilla.',
        '18- Daños de transporte: obligatorio avisar por email y a la agencia antes de 24 horas con fotografías, sin montar ni manipular el producto.',
        '19- En ningún caso se cubren costes de montaje/desmontaje ni estancia del coche en taller.',
        '20- Los pedidos personalizados que requieran ficha técnica del vehículo conllevan un 50% en caso de cancelación y no admiten devolución.',
        '21- Todos los precios de la web son válidos salvo error tipográfico.',
        '22- Productos voluminosos (>1 × 0,5 × 0,5 m) o >30 kg pueden no admitir contrareembolso y requieren recálculo de portes.',
        '23- Nos reservamos el derecho a cancelar pedidos por motivos objetivos (fin de producción, rotura de stock o falta de datos del coche) devolviendo el 100% del importe.',
        '24- Jurisdicción y fuero aplicable: Ley española y Juzgados y Tribunales de la ciudad de Barcelona.',
        '25- La nulidad de cualquiera de las condiciones anteriores no anulará el resto.',
        '26- Las condiciones de privacidad y confidencialidad de este acuerdo se rigen por nuestra Política de Privacidad y Confidencialidad y son de aceptación obligatoria.',
      ],
      contactTitle: 'Contacto',
      contactIntro: 'Si tiene cualquier consulta o duda, puede contactar con PreparadorsEsportius S.A. mediante:',
      contactBullets: [
        'Correo electrónico: contacte@preparadorsesportius.cat',
        'A través del formulario de la sección Contacto de nuestra web',
        'Teléfono: +34 938 456 789 (Urgencias de carrera: +34 670 123 456)',
      ],
      contactOutro: 'Si tiene cualquier sugerencia, envíenosla; ¡estaremos encantados de mejorar nuestro servicio!',
    },
    privacyModal: {
      title: 'Confidencialidad y uso de cookies',
      closeAria: 'Cerrar privacidad y confidencialidad',
      closeBtn: 'De acuerdo, cerrar',
      introBold: 'Información al visitante de nuestra web (socio, cliente o visitante en adelante) de la existencia del fichero y solicitud del consentimiento para el tratamiento automatizado de los datos:',
      introText1: 'en relación con los datos de carácter personal facilitados por el socio o cliente en los formularios de www.preparadorsesportius.cat (tienda on-line propiedad de PreparadorsEsportius S.A., con CIF: A-08998877, inscrita en el Registro Mercantil de Barcelona y con sede en Carrer del Motorsport, Nau 14, Polígono Industrial Circuit de Catalunya, 08160 Montmeló), cumple la normativa vigente en la LOPD, la LOPDGDD 3/2018 y el Reglamento UE 2016/679 (RGPD / GDPR),',
      introText2: 'e informa al usuario de que los datos serán incluidos en un fichero para su tratamiento automatizado prestando su consentimiento mediante la aceptación de estas condiciones.',
      whoTitle: '¿Quién es el Responsable del tratamiento de tus datos?',
      whoBody: 'www.preparadorsesportius.cat (tienda on-line y taller especializado en rally y motorsport propiedad de PreparadorsEsportius S.A., CIF: A-08998877, Registro Mercantil de Barcelona, Polígono Industrial Circuit de Catalunya, Nau 14, 08160 Montmeló).',
      purposeTitle: '¿Con qué finalidad tratamos tus datos personales?',
      purposeBody: 'PreparadorsEsportius S.A. tratará estos datos para facturación, envío y entrega del producto, gestión de servicios técnicos, reprogramaciones en banco 4x4 u homologaciones solicitadas, formalización de compraventa, reservas, avisos de disponibilidad, promociones relacionadas, pagos y cobros y atención de reclamaciones.',
      rightsTitle: '¿Cuáles son tus derechos cuando nos facilitas tus datos y cómo puedes ejercerlos?',
      rightsBold: 'Derechos de acceso, rectificación, supresión, portabilidad y limitación u oposición:',
      rightsBody1: 'el cliente que introduzca sus datos en los formularios puede ejercer estos derechos solicitándolo por email a contacte@preparadorsesportius.cat incluyendo copia del DNI o documento identificativo equivalente.',
      rightsBody2: 'PreparadorsEsportius S.A. se compromete al respeto y confidencialidad absoluta, sin cesión a terceros sin consentimiento previo.',
      retentionTitle: '¿Por cuánto tiempo conservaremos tus datos?',
      retentionP1: 'Tus datos serán conservados mientras dure la relación contractual y comercial con nosotros, solicites su supresión y durante los plazos legales aplicables.',
      securityBold: 'Seguridad:',
      securityText: 'PreparadorsEsportius S.A. asegura la confidencialidad y privacidad mediante medidas técnicas de seguridad conformes al RD 994/1999 y RGPD. No será responsable de ataques inevitables o falta de diligencia del usuario en la custodia de sus claves.',
      truthBold: 'Veracidad de los datos:',
      truthText: 'el cliente es responsable de la veracidad de sus datos y de mantenerlos actualizados. En caso de fallo grave de seguridad se avisará a los afectados.',
      legitimationTitle: 'Legitimación y plazos de conservación',
      legitimationBody: 'La base es el consentimiento de los usuarios mediante la aceptación de estas Condiciones y de las Condiciones de Uso en www.preparadorsesportius.cat. Sin los datos necesarios no será posible la compra online.',
      cookiesTitle: 'Política de Cookies',
      cookiesIntro: 'Esta web utiliza cookies propias y de terceros para la navegación y medición de datos estadísticos. A continuación se detallan:',
      ownCookiesTitle: 'Cookies propias necesarias para navegar por la página',
      thirdCookiesTitle: 'Cookies de terceros',
      tableHeaders: { cookie: 'COOKIE', purpose: 'FINALIDAD', duration: 'DURACIÓN', domain: 'DOMINIO' },
      ownCookiesRows: [
        { name: 'OsCsid', purpose: 'Identificador de sesión necesario para navegar por la web.', duration: 'Sesión' },
        { name: 'CookiesDirective', purpose: 'Almacena la fecha y hora de aceptación de la directiva de cookies.', duration: 'Permanente' },
      ],
      thirdCookiesRows: [
        { name: '_utma (1)', purpose: 'Cookie de analytics.js (Universal Analytics) para distinguir usuarios.', duration: 'Persistente' },
        { name: '_utmz (1)', purpose: 'Cookie de analytics.js para identificar el origen de la visita.', duration: 'Persistente' },
        { name: '_utmb (1)', purpose: 'Cookie de analytics.js para gestionar sesiones.', duration: 'Persistente' },
        { name: '_utmt (1)', purpose: 'Cookie de analytics.js para limitar la tasa de peticiones.', duration: 'Persistente' },
        { name: '_utmc (1)', purpose: 'Cookie de analytics.js para operar junto con _utmb.', duration: 'Persistente' },
        { name: '__zlcmid (2)', purpose: 'Identificador de usuario para mantener una sesión de chat.', duration: 'Persistente' },
      ],
      note1Bold: '(1) Cookies de Google Analytics:',
      note1Text: 'permiten el seguimiento estadístico del sitio web (visitas, duración, página de origen, ubicación aproximada). Consulte la privacidad de Google para deshabilitarlas.',
      note2Bold: '(2) Cookies de Zopim:',
      note2TextBefore: 'utilizadas para el funcionamiento del chat. Más información en',
      note2TextAfter: '(no somos responsables del contenido de sitios de terceros).',
      note3Bold: '(3) Cookies de AddThis:',
      note3TextBefore: 'utilizadas para compartir en redes sociales. Más información en',
      note3TextAfter: '.',
      note4Bold: '(4) Cookies de Twitter:',
      note4TextBefore: 'utilizadas para compartir en Twitter/X. Más información en',
      note4TextAfter: '.',
      browserIntro: 'Si prefiere restringir, bloquear o eliminar las cookies, puede hacerlo desde la configuración de su navegador:',
      browserLinks: [
        { prefix: 'Para más información sobre Explorer / Edge', linkText: 'pulse aquí', href: 'https://support.microsoft.com/es-es/windows/eliminar-y-administrar-cookies-168dab11-0753-043d-7c16-ede5947fc64d' },
        { prefix: 'Para más información sobre Firefox', linkText: 'pulse aquí', href: 'https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias' },
        { prefix: 'Para más información sobre Opera', linkText: 'pulse aquí', href: 'https://help.opera.com/en/latest/web-preferences/#cookies' },
        { prefix: 'Para más información sobre Google Chrome', linkText: 'pulse aquí', href: 'https://support.google.com/chrome/answer/95647?hl=es' },
        { prefix: 'Para más información sobre Safari', linkText: 'pulse aquí', href: 'https://support.apple.com/es-es/guide/safari/sfri11471/mac' },
      ],
    },
  },

  fr: {
    pageTitles: {
      inici: 'Accueil | PreparadorsEsportius S.A. — Ingénierie Rallye et FIA',
      cataleg: 'Catalogue | PreparadorsEsportius S.A.',
      quisom: 'À Propos | PreparadorsEsportius S.A.',
      blog: 'Blog Technique FIA | PreparadorsEsportius S.A.',
      contacte: 'Contact & Atelier | PreparadorsEsportius S.A.',
    },
    toast: {
      addedToCartSuffix: 'ajouté au panier',
    },
    cartPrefill: {
      header: 'Demande de devis FIA pour les accessoires sélectionnés suivants :',
      homolPrefix: 'Homol. :',
      footer: 'Merci de nous indiquer la disponibilité à l’atelier de Montmeló et le devis définitif.',
    },
    disclaimerBanner: {
      badge: 'Projet Académique Étudiant',
      beforeHighlight: 'Cette plateforme web est une',
      highlight: 'simulation fictive de test',
      afterHighlight: "réalisée dans un cadre d'apprentissage universitaire/étudiant. Aucune activité commerciale réelle.",
      companyTag: 'PreparadorsEsportius S.A. (Fictive)',
      closeAria: "Fermer l'avis académique",
      closeTitle: "Fermer l'avis",
    },
    navbar: {
      subtitle: 'Homologations FIA & Reprogrammations ECU',
      links: {
        inici: 'Accueil',
        cataleg: 'Catalogue',
        quisom: 'À Propos',
        blog: 'Blog',
        contacte: 'Contact',
      },
      downloadCatalogFull: 'Télécharger Catalogue',
      downloadCatalogShort: 'Catalogue 2026',
      cart: 'Panier',
      cartTitle: 'Voir le Panier',
      cartAria: 'Panier de produits FIA',
      menuAria: 'Menu de navigation',
      emergencyLine: 'Urgences Rallye : +34 670 123 456',
      languageAria: 'Choisir la langue de la page',
    },
    hero: {
      h1Part1: 'Ingénierie Rallye &',
      h1Highlight: 'Accessoires Homologués',
      h1Part2: 'par la FIA',
      introBeforeBrand: 'Chez',
      introMid: "nous transformons la passion de la compétition en performance pure sur asphalte et terre. Nous sommes distributeurs officiels d'équipements de sécurité homologués FIA, fabricants d'arceaux multipoints pour passeport technique et spécialistes en",
      introBold: 'reprogrammations électroniques de haute précision sur banc de puissance 4x4',
      ecuTitle: 'Nous réalisons également des reprogrammations moteur (ECU / TCU)',
      ecuBodyBefore: 'Nous développons des cartographies sur mesure sur notre',
      ecuBodyBold: 'banc de puissance 4x4 synchronisé',
      ecuBodyAfter: '(Stage 1, Stage 2, multi-cartographies sélectionnables, Anti-Lag / ALS, Launch Control et contrôle de traction) pour exploiter tout le potentiel de votre voiture de rallye ou de route.',
      ctaCatalog: 'Explorer le Catalogue Homologué',
      ctaDyno: 'Demander Reprogrammation & Banc',
      ctaBulletins: 'Bulletins FIA',
      trust1: 'Certificats FIA en vigueur',
      trust2: 'Courbe de puissance avant/après',
      trust3: "Pièces au parc d'assistance",
      stats: [
        { value: '+22', label: "Ans d'Expérience", detail: 'Fondée en 2004 aux abords du Circuit de Barcelona-Catalunya' },
        { value: '100%', label: 'Certification FIA', detail: 'Chaque composant dispose d’une fiche et d’un label homologué valide' },
        { value: '+540', label: 'Véhicules Préparés', detail: 'Des coupes de promotion jusqu’au WRC2 et championnats nationaux' },
        { value: '24/48h', label: 'Assistance Spéciales', detail: 'Unité mobile de pièces officielles au parc d’assistance' },
      ],
      dynoBadge1: 'EXEMPLE REPRO STAGE 1',
      dynoBadge2: 'EXEMPLE REPRO STAGE 2',
      dynoBadge3: 'EXEMPLE REPRO STAGE 3',
      telemetryTitle: 'TÉLÉMÉTRIE OBD2',
      boostSuffix: 'BOOST',
      modelLabel: 'Modèle :',
      stockLabel: 'Origine :',
      afterLabel: 'Après :',
      clickHint: 'Cliquez sur chaque option pour comparer les stages',
      stageTabs: { stage1: 'Stage 1', stage2: 'Stage 2 (Rallye)', stage3: 'Stage 3 Pro' },
      metricBefore: 'Avant (Origine)',
      metricAfter: 'Après (Repro)',
      metricTorque: 'Couple Après',
      dynoFooter: 'Mesuré et garanti en temps réel sur notre banc de puissance 4x4 synchronisé.',
    },
    about: {
      title: 'À Propos : Passion, Science et Sécurité en Rallye',
      subtitleBefore: 'Fondée en 2004 à côté des virages du Circuit de Barcelona-Catalunya,',
      subtitleAfter: 'est née avec un objectif clair : rapprocher les standards de sécurité et d’ingénierie du WRC de tous les pilotes, copilotes et équipes de rallye.',
      storyTitle: 'Nous vous aidons à perfectionner votre voiture de rallye',
      storyP1: "Nous ne sommes pas un simple distributeur d'accessoires. Nous sommes une équipe de compétition active composée d'ingénieurs mécaniciens, de préparateurs châssis et de techniciens d'assistance qui travaillent directement sur le terrain avec vous.",
      storyP2: "Nous analysons le comportement réel de votre voiture en spéciale pour optimiser chaque détail : calibration électronique sur banc 4x4, mise au point des suspensions et géométries asphalte/terre, répartition des masses par roue, freinage et allègement structurel.",
      storyP3: "De plus, nous sélectionnons et installons exclusivement des pièces et équipements FIA traçables compatibles avec votre voiture pour gagner en confiance, motricité et précieux dixièmes jusqu'au parc fermé.",
      teamPhotoTitle: 'Voici notre équipe : notre structure de compétition rallye',
      teamPhotoDescBefore: 'Techniciens, ingénieurs piste et pilotes de',
      teamPhotoDescAfter: "au parc d'assistance avec notre voiture de rallye, transférant l'expérience des spéciales à la préparation de votre véhicule depuis Montmeló.",
      teamLocation: 'Base Technique : Circuit de Barcelona-Catalunya, Montmeló',
      certEyebrow: 'Certifications & Spécialités Officielles',
      certHeading: 'Homologation FIA, Électronique 4x4 & Atelier Certifié',
      certCards: [
        {
          tag: 'RALLY MOTORSPORT · FIA 2026/2027',
          title: 'Équipement Homologué FIA Dernière Génération',
          desc: 'Nous travaillons exclusivement avec du matériel certifié 2026/2027 selon les normes les plus strictes : baquets carbone (FIA 8855-2021 jusqu’à 42G), harnais 6 points (FIA 8853-2016) et extinction automatique Novec 1230 (FIA 8865-2015).',
          bullets: [
            'Étiquette holographique et numéro de série traçable FIA',
            'Validité officielle jusqu’à 10 ans pour WRC, ERC et S-CER',
          ],
        },
        {
          tag: 'REPROGRAMMATIONS ECU · BANC 4X4',
          title: 'Calibration Électronique Sur Mesure en Temps Réel',
          desc: 'Notre département électronique développe des cartographies personnalisées pour calculateurs ECU et TCU sur notre banc 4x4 synchronisé (jusqu’à 1 200 ch), assurant fiabilité thermique et gain réel de puissance et couple.',
          bullets: [
            'Stage 1, Stage 2 et Stage 3 multi-cartographies (Asphalte / Terre)',
            'Anti-Lag System (ALS), Launch Control et courbe avant/après',
          ],
        },
        {
          tag: 'ATELIER CERTIFIÉ · ANNEXE J ART. 253',
          title: 'Construction Structurelle & Passeport Technique',
          desc: 'Nous sommes accrédités pour la conception CAO, le cintrage par mandrin et la soudure TIG d’arceaux multipoints en acier aéronautique 25CrMo4 conformément à l’Article 253 de l’Annexe J de la FIA.',
          bullets: [
            'Dossier de soudeur homologué et contrôles non destructifs',
            'Gestion complète du Passeport Technique auprès de la FCA et RFEDA',
          ],
        },
      ],
      pillarsHeading: 'Les Quatre Piliers de Notre Engagement Sportif',
      values: [
        {
          title: 'Rigueur Réglementaire Absolue',
          desc: "Nous maîtrisons chaque ligne de l'Annexe J de la FIA et les derniers bulletins techniques. Zéro surprise aux vérifications.",
        },
        {
          title: 'Ingénierie de Compétition',
          desc: 'Banc de puissance 4x4 de 1 200 ch, géométrie laser de châssis et fabrication de structures soudées TIG haute précision.',
        },
        {
          title: "Service Direct au Parc d'Assistance",
          desc: "Camions ateliers présents sur les principaux rallyes asphalte et terre avec stock immédiat de pièces homologuées.",
        },
        {
          title: 'Conseil Sur Mesure',
          desc: "Nous accompagnons pilotes privés et grandes écuries pour optimiser leur budget tout en respectant les plus hautes normes de sécurité.",
        },
      ],
      auditedLabel: 'Audité chaque année',
      facilitiesHeading: "Installations & Équipements d'Avant-Garde",
      facilities: [
        {
          title: 'Banc de Puissance 4x4 Synchronisé',
          description: 'Banc à rouleaux haute précision supportant jusqu’à 1 200 ch et 1 400 Nm de couple, avec simulation de charge dynamique et ventilation haute pression.',
          tag: '1 200 ch · Calibration ECU',
        },
        {
          title: 'Département Structures & Soudure TIG',
          description: "Installations homologuées pour le cintrage et la soudure d'arceaux en acier 25CrMo4 conformes à l'Annexe J de la FIA.",
          tag: '25CrMo4 · Certificat Technique',
        },
        {
          title: "Unité Mobile d'Assistance Spéciales",
          description: "Camions ateliers équipés présents dans les parcs d'assistance régionaux, nationaux et internationaux avec pièces homologuées.",
          tag: 'Support 24h en Course',
        },
      ],
      availableTeams: 'Disponible pour les équipes',
      priorBooking: 'Sur réservation',
      teamHeading: 'Équipe Technique Spécialisée',
      teamSubtitle: 'Ingénieurs et techniciens formés directement selon les directives techniques de la FIA.',
      teamMembers: [
        {
          name: 'Marc Rovira',
          role: 'Ingénieur Chef Homologations FIA',
          experience: "18 ans d'expérience en WRC et ERC",
          badge: 'Inspecteur Certifié',
        },
        {
          name: 'Carles Fontanals',
          role: 'Spécialiste Châssis & Arceaux',
          experience: 'Plus de 300 arceaux soudés pour la compétition',
          badge: 'Soudeur Accrédité TIG',
        },
        {
          name: 'Laura Soler',
          role: 'Responsable Sécurité Active & Extinction',
          experience: 'Spécialiste systèmes Novec et télémétrie',
          badge: 'Certification FIA 8865',
        },
      ],
    },
    blog: {
      eyebrow: 'Actualités & Réglementation FIA',
      title: 'Blog Technique du Préparateur',
      subtitle: 'Analyses approfondies des dernières évolutions réglementaires FIA, guides de montage rallye et conseils de maintenance préventive.',
      badge2026: 'Bulletins Techniques Homologués 2026',
      readArticle: "Lire l'article",
      closeArticleAria: "Fermer l'article",
      authorPrefix: 'Auteur :',
      officialRefLabel: 'Document de Référence Officiel :',
      publishedBy: 'Publié par le Département Technique de PreparadorsEsportius S.A.',
      closeReading: 'Fermer la lecture',
      posts: [
        {
          id: 'normativa-fia-8855-2021',
          title: 'Mise à jour FIA 8855-2021 : Exigences et validité des baquets en rallye',
          date: '14 octobre 2026',
          readTime: '5 min de lecture',
          category: 'Réglementation FIA',
          authorName: 'Marc Rovira',
          authorRole: 'Ingénieur Chef Homologations FIA',
          summary: 'Analyse de la nouvelle norme offrant 10 ans de validité aux sièges baquets 8855-2021 et des tests de choc dynamique à 42G.',
          content: [
            "La Fédération Internationale de l'Automobile (FIA) a instauré la norme 8855-2021 pour renforcer l'intégrité structurelle des baquets lors des chocs latéraux et tonneaux en rallye.",
            "Contrairement à l'ancienne norme 8855-1999 (valable 5 ans), la nouvelle homologation étend la durée de vie à 10 ans calendaires, en l'absence de choc ou fissure.",
            'Points essentiels lors des vérifications techniques :',
            '1. Les fixations latérales doivent obligatoirement être celles homologuées avec le modèle de baquet.',
            '2. Aucune modification ni perçage supplémentaire des platines n’est toléré.',
            '3. Les protections latérales de tête (oreilles compatibles HANS) sont obligatoires en Rally2, Rally3 et Rally4.',
            'Chez PreparadorsEsportius S.A., nous réalisons le contrôle complet de votre habitacle avant chaque épreuve.',
          ],
          fiaDocRef: 'FIA Technical Bulletin No. 2026-08 / Safety Appendix J',
        },
        {
          id: 'passaport-tecnic-rally4',
          title: 'Comment obtenir le Passeport Technique FIA d’une Rally4 étape par étape',
          date: '28 septembre 2026',
          readTime: '7 min de lecture',
          category: 'Préparation Compétition',
          authorName: 'Carles Fontanals',
          authorRole: 'Responsable Technique Atelier & Géométrie',
          summary: "Toute la procédure, de la conception de l'arceau selon l'Annexe J jusqu'au contrôle du poids minimal, bride d'admission et plombage.",
          content: [
            "Le passeport technique est la carte d'identité sportive officielle de votre voiture de rallye. Sans lui, le départ est refusé.",
            "Lors de la construction d'une caisse arceautée, les étapes clés sont :",
            "1. Conception et cintrage de l'arceau selon l'Art. 253 de l'Annexe J FIA.",
            '2. Délivrance du certificat de soudeur agréé et contrôle par ultrasons ou radiographie.',
            '3. Contrôle du poids minimal selon la fiche d’homologation (1 080 kg avec équipage en Rally4).',
            '4. Installation des systèmes d’extinction et coupe-circuit avec signalétique extérieure réglementaire FIA (E rouge et éclair bleu).',
            'Notre bureau d’ingénierie gère l’ensemble du dossier fédéral pour livrer une voiture prête à courir.',
          ],
          fiaDocRef: 'Guide Homologations FCA / RFEDA 2026',
        },
        {
          id: 'manteniment-extincio-novec',
          title: 'Protocole de maintenance des systèmes d’extinction Novec 1230',
          date: '10 septembre 2026',
          readTime: '4 min de lecture',
          category: 'Sécurité en Course',
          authorName: 'Laura Soler',
          authorRole: 'Spécialiste Systèmes de Sécurité Active',
          summary: 'Pourquoi le gaz Novec remplace la mousse AFFF et comment éviter les pénalités aux vérifications administratives.',
          content: [
            'Les extincteurs automatiques au gaz propre Novec 1230 (FIA 8865-2015) sont devenus la référence dans toutes les catégories FIA.',
            'Ils offrent une extinction en moins de 3 secondes, aucun résidu corrosif pour le faisceau ou le moteur, et un poids réduit.',
            'Points de contrôle effectués dans nos ateliers :',
            '- Vérification de la pression du manomètre compensé en température.',
            '- Test de la batterie du boîtier de déclenchement électrique.',
            '- Inspection de l’orientation des buses vers le collecteur et le pédalier.',
            '- Scellé et étiquette FIA avec QR code de vérification.',
          ],
          fiaDocRef: 'FIA Standard 8865-2015 Regulations Bulletin',
        },
      ],
    },
    catalog: {
      eyebrowPrefix: 'Catalogue Technique Officiel ·',
      eyebrowSuffix: 'modèles de voitures + Équipement Universel FIA)',
      title: 'Catalogue Comparatif Rallye & Compétition',
      subtitlePart1: 'Nous proposons',
      subtitleStrong1: '2 options réelles du marché',
      subtitlePart2: 'par catégorie : une alternative',
      subtitleStrong2: 'Accessible / Clubman',
      subtitlePart3: 'et une alternative',
      subtitleStrong3: 'Pro / Top Compétition',
      subtitlePart4: '. Les pièces mécaniques sont adaptées à chaque véhicule, tandis que l’équipement pilote et extinction (combinaisons, bottines, gants, casques et extincteurs) est',
      subtitleStrong4: 'universel FIA',
      carsPlusUniversal: 'voitures + Universel FIA',
      twoOptionsPerSection: '2 options/catégorie',
      productsCountSuffix: 'produits',
      searchPlaceholder: 'Rechercher produit, marque (Sparco, Öhlins, Braid...), voiture ou norme FIA...',
      tierTabs: { tots: '2 Options (Comparer)', estandar: 'Accessible', pro: 'Pro Top' },
      sortAria: 'Trier les produits',
      sortOptions: {
        default: 'Trier : Paires (Accessible vs Pro)',
        priceAsc: 'Prix : Croissant',
        priceDesc: 'Prix : Décroissant',
        nameAsc: 'Nom alphabétique (A-Z)',
      },
      productTypeLabel: 'Type de produit',
      allSectionsLabel: 'Toutes les catégories',
      selectCategoryAria: 'Sélectionner un type de produit',
      universalFiaBadge: 'Universel FIA',
      universalFiaNoCar: 'Universel FIA · Indépendant du véhicule',
      vehicleLabel: 'Véhicule',
      allCarsAndUniversal: 'Toutes les voitures et universel',
      selectVehicleAria: 'Sélectionner un véhicule',
      streetFilters: { tots: 'Tous les usages', street: 'Homologué Route', race: 'Compétition Seule' },
      universalHint: 'Combinaisons, Bottines/Gants, Casques/HANS et Extinction sont universels et accessibles dans la liste Type de produit.',
      noResults: '0 résultat trouvé',
      showingWord: 'Affichage de',
      ofWord: 'sur',
      productsWord: 'produits',
      resetFilters: 'Réinitialiser',
      prevPageAria: 'Page précédente',
      nextPageAria: 'Page suivante',
      pageShort: 'Page',
      universalBannerTitle: 'Équipement Universel FIA :',
      universalBannerBody: 'Cette catégorie (Combinaisons, Bottines/Gants, Casques/HANS ou Extinction) est indépendante du modèle de voiture et compatible avec tout véhicule de compétition.',
      optionPro: 'Option Pro',
      optionAccessible: 'Option Accessible',
      vsAccessibleSuffix: 'vs accessible',
      inStockFast: 'En stock · Rapide',
      madeToOrder: 'Sur commande',
      applicationLabel: 'Application :',
      compatShortLabel: 'Compatib. :',
      universalFiaShort: 'Universel FIA',
      fiaStandardLabel: 'Norme FIA :',
      streetItvShort: 'Usage / Route :',
      streetLegalYes: 'Homologué route',
      raceOnlyLabel: 'Compétition seule',
      shippingShort: 'Liv. :',
      specsBtn: 'Fiche Technique',
      downloadPdfBtn: 'Télécharger PDF',
      generatingPdf: 'Génération...',
      addToCartBtn: 'Ajouter au panier',
      addedBtn: 'Ajouté',
      emptySearchMessage: 'Aucun produit ne correspond à cette combinaison de filtres.',
      showAllPrefix: 'Afficher les',
      showAllSuffix: 'produits',
      prevBtn: 'Précédent',
      nextBtn: 'Suivant',
      ctaTitle: 'Vous souhaitez combiner pièces accessibles et gamme pro selon votre budget saison ?',
      ctaDesc: 'Nos ingénieurs vous conseillent sur les priorités techniques (suspensions, freins, sécurité FIA 8855-2021) pour Peugeot 106/205, Audi Quattro, Escort, Subaru, Fabia RS, Peugeot 208, Hyundai i20 et Renault Clio.',
      ctaButton: 'Consulter un Ingénieur',
      categories: {
        backets: { label: 'Baquets & Sièges', shortDesc: 'Sièges monocoques FIA et platines spécifiques' },
        gabies: { label: 'Arceaux de Sécurité', shortDesc: 'Arceaux 25CrMo4 et Fe45 soudés ou boulonnés' },
        llantes: { label: 'Jantes Rallye', shortDesc: 'Asphalte, terre et neige à perçage spécifique' },
        volants: { label: 'Volants & Moyeux', shortDesc: 'Alcantara, peau retournée et quick-release' },
        monos: { label: 'Combinaisons & Nomex', shortDesc: 'Combinaisons multicouches et sous-vêtements ignifugés' },
        sabates: { label: 'Bottines & Gants', shortDesc: 'Chaussures ignifugées et gants haute précision' },
        cascs: { label: 'Casques & FHR/HANS', shortDesc: 'Casques avec intercom et protection cervicale' },
        escapes: { label: 'Échappements & Collecteurs', shortDesc: 'Lignes Inox/Inconel, catalyseurs HJS FIA' },
        suspensio: { label: 'Suspensions & Amortisseurs', shortDesc: 'Combinés 1, 2 et 3 voies asphalte et terre' },
        frens: { label: 'Freins & Plaquettes', shortDesc: 'Étriers monoblocs, disques flottants et freins à main' },
        extincio: { label: 'Extinction & Sécurité', shortDesc: 'Novec 1230, coupe-circuits, polycarbonate et sangles' },
        electronica: { label: 'Électronique, ECU & Intercom', shortDesc: 'Calculateurs programmables, afficheurs et radios' },
      },
      universalVehicle: { name: 'Universel FIA (Indépendant du véhicule)', era: 'Pilote & Sécurité' },
    },
    technicalModal: {
      fiaStandardPrefix: 'Norme FIA :',
      refPrefix: 'Réf. :',
      closeAria: 'Fermer la fenêtre',
      zoomAriaPrefix: "Agrandir l'image de",
      zoomTitle: 'Cliquez pour agrandir la photo',
      validityLabel: 'Validité Homologation',
      weightLabel: 'Poids Vérifié',
      compatLabel: 'Compatibilité confirmée',
      disciplinesLabel: 'Disciplines recommandées',
      specsHeading: 'Spécifications Techniques',
      materialsHeading: 'Matériaux & Composition',
      logisticsHeading: 'Logistique & Livraison',
      shippingCostLabel: 'Frais de port',
      freeFromPrefix: 'Gratuit >',
      deliveryTimeLabel: 'Délai estimé',
      carrierLabel: 'Transporteur',
      closeBtn: 'Fermer',
      downloadPdfBtn: 'Télécharger Fiche PDF',
      generatingPdf: 'Génération PDF...',
      addToCartBtn: 'Ajouter au Panier',
    },
    lightbox: {
      closeAria: "Fermer l'image agrandie",
      closeBtn: 'Fermer',
    },
    cartDrawer: {
      title: 'Panier',
      singularItem: 'composant sélectionné',
      pluralItems: 'composants sélectionnés',
      closeAria: 'Fermer le panneau',
      emptyTitle: 'Le panier est vide',
      emptyDesc: 'Ajoutez des accessoires ou pièces depuis le catalogue à votre sélection technique rallye.',
      exploreCatalog: 'Explorer le Catalogue',
      removeTitle: 'Supprimer',
      minusTitle: 'Diminuer la quantité',
      plusTitle: 'Augmenter la quantité',
      subtotal: 'Sous-total estimé',
      vat: 'TVA réglementaire (21%)',
      totalEstimate: 'Total Estimé',
      clearBtn: 'Vider',
      clearTitle: 'Vider la sélection',
      proceedBtn: 'Valider via Formulaire',
      disclaimer: 'Prix indicatif sans engagement. Validé par nos ingénieurs.',
    },
    contact: {
      eyebrow: 'Contact Direct Équipes & Pilotes',
      title: 'Contact & Services Opérationnels',
      subtitle: 'Contactez notre département ingénierie pour commander des accessoires, poser vos questions réglementaires ou préparer un châssis complet.',
      hqBadge: 'Siège Social & Atelier Compétition',
      hqSubtitle: 'Installations techniques homologuées FCA et RFEDA.',
      addressLabel: "Adresse Physique Bureau & Atelier",
      addressLines: [
        'Carrer del Motorsport, Nau 14',
        'Polígon Industrial Circuit de Catalunya',
        '08160 Montmeló, Barcelone (Espagne)',
      ],
      copiedAddress: 'Adresse copiée dans le presse-papiers',
      copyAddress: "Copier l'adresse complète",
      phonesLabel: "Téléphones d'Assistance Technique",
      officePhoneLabel: 'Standard Bureau :',
      emergencyPhone: "Urgences Parc d'Assistance : +34 670 123 456 (24h en rallye)",
      emailLabel: 'Courriel Professionnel',
      hoursLabel: "Horaires d'Ouverture",
      hoursLine1Before: 'Lundi au Vendredi :',
      hoursLine1Bold: '08:00 - 19:30 h',
      hoursLine1After: '(journée continue)',
      hoursLine2: 'Week-ends : Assistance sur épreuves selon calendrier officiel FCA/RFEDA/WRC.',
      mapTitle: 'Localisation Stratégique',
      mapBadge: 'À 2 min du Circuit',
      mapDesc: 'Secteur Motorsport Montmeló · Accès direct C-17 / AP-7',
      formTitle: 'Formulaire de Demande Opérationnelle & Commandes',
      formSubtitle: "Remplissez ces informations pour recevoir une réponse de l'ingénieur responsable sous 24 heures ouvrées.",
      successBadge: 'Demande Enregistrée avec Succès',
      successThanks: 'Merci,',
      ticketCodeLabel: 'Code Ticket Technique :',
      regDateLabel: "Date d'Enregistrement :",
      teamLabel: 'Équipe / Écurie :',
      summaryLabel: 'Résumé de la Demande :',
      successDesc: 'Votre demande a bien été transmise à notre équipe technique. Un ingénieur homologateur vous contactera rapidement.',
      downloadPdf: 'Télécharger le Reçu PDF',
      generatingPdf: 'Génération PDF...',
      sendAnother: 'Envoyer une autre demande',
      fieldName: 'Nom et Prénom',
      placeholderName: 'Ex : Jordi Solà i Roca',
      fieldCompany: 'Entreprise / Écurie / Équipe',
      placeholderCompany: 'Ex : Escuderia Osona / RallyTeam BCN',
      fieldEmail: 'Adresse E-mail',
      placeholderEmail: 'equipe@motorsport.cat',
      fieldPhone: 'Téléphone de Contact',
      placeholderPhone: '+34 600 000 000',
      fieldCategory: 'Catégorie / Discipline',
      disciplines: [
        { value: 'Rally2', label: 'Rally2 / R5 (FIA WRC2)' },
        { value: 'Rally4', label: 'Rally4 (Championnat Régional / ERC)' },
        { value: 'Rally5', label: 'Rally5 (Coupes de Promotion)' },
        { value: 'Grup N / A', label: 'Groupe N / Groupe A / N5' },
        { value: 'Historics', label: 'VHC Pré-90 / Pré-2000' },
        { value: 'Regularitat', label: 'Régularité Sportive' },
        { value: 'Altres', label: 'Côte / Circuit / Tout-Terrain' },
      ],
      fieldRequestType: 'Objet de la Demande',
      requestTypes: [
        { value: 'Comanda Accessoris FIA', label: "Commande d'Accessoires Homologués FIA" },
        { value: 'Assessorament Tècnic', label: 'Conseil Technique Personnalisé' },
        { value: 'Reprogramació ECU Banc 4x4', label: 'Reprogrammation ECU sur Banc 4x4 (Stage 1 / Stage 2)' },
        { value: 'Fabricació Arc Annex J', label: 'Fabrication d’Arceau de Sécurité (Annexe J)' },
        { value: 'Passaport Tècnic', label: 'Dossier Passeport Technique FCA/RFEDA' },
        { value: 'Banc de Potència', label: 'Réservation Banc de Puissance 4x4' },
        { value: 'Assistència a Ral·li', label: "Service d'Assistance Mécanique en Rallye" },
      ],
      fieldInquiry: 'Demande Opérationnelle Détaillée',
      placeholderInquiry: 'Précisez les caractéristiques du véhicule, calendrier de course, références FIA requises ou toute question technique...',
      consentBeforeTerms: "J'ai lu les",
      termsLink: "Conditions d'Utilisation",
      consentBetween: 'et les conditions de',
      privacyLink: 'Confidentialité/Vie Privée',
      consentAfter: 'et je les accepte.',
      submitBtn: "Envoyer la Demande à l'Équipe Technique",
      submittingBtn: 'Envoi en cours...',
      errorDefault: "Impossible d'envoyer le formulaire. Veuillez réessayer dans un instant.",
      errorConnection: "Erreur de connexion lors de l'envoi. Vérifiez votre accès internet et réessayez.",
      cartSummaryTitle: 'Récapitulatif des Produits à Confirmer',
      cartSummarySubtitle: 'Vérifiez les articles, leur description et les quantités avant de confirmer la demande.',
      cartItemsSingular: 'article',
      cartItemsPlural: 'articles',
      addMoreProducts: 'Ajouter plus de produits',
      removeItemAria: 'Supprimer le produit',
      subtotalLabel: 'Sous-total produits (HT) :',
      vatLabel: 'TVA (21%) :',
      totalLabel: 'Total estimé (TTC) :',
      commentsLabel: 'Commentaires Additionnels',
      optionalTag: '(Optionnel)',
      commentsPlaceholder: 'Si vous souhaitez ajouter un commentaire (véhicule, dates de rallye, montage, etc.), écrivez-le ici...',
      confirmOrderBtn: 'Confirmer la Commande et Envoyer',
      confirmedProductsTitle: 'Produits Confirmés :',
      additionalCommentsTitle: 'Commentaires Additionnels :',
      noAdditionalComments: 'Aucun commentaire additionnel.',
      qtyLabel: 'Quantité',
      operatingWarningTitle: 'Avertissement de Fonctionnement et Vérification Technique',
      operatingWarningP1: "En confirmant et en envoyant cette demande de commande, notre département d'ingénierie vous contactera afin de vous demander la fiche technique du véhicule (Carte Grise, Passeport Technique FIA et numéro de châssis VIN) pour vérifier et confirmer formellement la compatibilité exacte des composants.",
      operatingWarningP2: "Cette demande constitue une pré-réservation technique et n'entraîne aucun débit ni engagement ferme de livraison tant que PreparadorsEsportius S.A. n'a pas validé le stock réel, les délais d'expédition et la conformité réglementaire.",
      operatingWarningP3: "Une fois la compatibilité documentaire validée, vous recevrez la confirmation officielle de commande ainsi que la facture proforma correspondante. Le montage d'équipements de compétition doit être effectué par des techniciens qualifiés selon l'Annexe J de la FIA.",
    },
    assessoramentModal: {
      title: 'Demande de Conseil Technique',
      subtitle: 'Décrivez votre projet rallye et recevez les recommandations directes de nos ingénieurs sur l’homologation FIA, le châssis et les réglages.',
      closeAria: 'Fermer le conseil technique',
      successBadge: 'Conseil Demandé',
      successThanks: 'Merci,',
      refLabel: 'Référence :',
      dateLabel: 'Date :',
      areaLabel: 'Domaine technique :',
      vehicleLabel: 'Véhicule :',
      successDesc: 'Nous avons bien reçu votre demande de conseil. Un ingénieur spécialiste vous répondra sous 24 heures ouvrées.',
      downloadPdf: 'Télécharger le Reçu PDF',
      generatingPdf: 'Génération PDF...',
      closeBtn: 'Fermer',
      fieldName: 'Nom et Prénom',
      placeholderName: 'Ex : Marc Vilalta',
      fieldEmail: 'Adresse E-mail',
      placeholderEmail: 'pilote@ecurie.cat',
      fieldPhone: 'Téléphone de Contact',
      placeholderPhone: '+34 600 000 000',
      fieldVehicle: 'Véhicule / Modèle de Rallye',
      placeholderVehicle: 'Ex : Peugeot 208 Rally4 / GR Yaris',
      fieldDiscipline: 'Catégorie / Discipline',
      disciplines: [
        { value: 'Rally2', label: 'Rally2 / R5 (FIA WRC2)' },
        { value: 'Rally4', label: 'Rally4 (Championnat / ERC)' },
        { value: 'Rally5', label: 'Rally5 (Coupes de Promotion)' },
        { value: 'Grup N / A', label: 'Groupe N / Groupe A / N5' },
        { value: 'Historics', label: 'VHC Pré-90 / Pré-2000' },
        { value: 'Regularitat', label: 'Régularité Sportive' },
        { value: 'Altres', label: 'Côte / Circuit / Autres' },
      ],
      fieldArea: 'Domaine de Conseil',
      areas: [
        { value: 'Preparació Integral / Xassís', label: 'Préparation Complète / Châssis' },
        { value: 'Suspensions i Geometries', label: 'Suspensions & Géométries' },
        { value: 'Reprogramació ECU i Banc 4x4', label: 'Reprogrammation ECU & Banc 4x4' },
        { value: 'Homologació FIA i Verificacions', label: 'Homologation FIA & Vérifications' },
        { value: 'Selecció Gamma Accessible vs Pro', label: 'Choix Gamme Accessible vs Pro' },
        { value: 'Arcs de Seguretat Annex J', label: 'Arceaux de Sécurité Annexe J' },
      ],
      fieldMessage: 'Que souhaitez-vous améliorer ou demander ?',
      placeholderMessage: 'Précisez votre objectif, budget approximatif, surface (asphalte/terre) ou questions techniques...',
      engineerNote: "Réponse directe d'un ingénieur rallye.",
      submitBtn: 'Demander Conseil',
      submittingBtn: 'Envoi...',
      errorDefault: "Impossible d'envoyer la demande de conseil. Réessayez.",
      errorConnection: 'Erreur de connexion. Vérifiez votre connexion internet et réessayez.',
    },
    flipbook: {
      docTitle: 'Catalogue Numérique 2026 | PreparadorsEsportius S.A.',
      toolbarSubtitle: 'Catalogue Numérique Compétition 2026',
      searchPlaceholder: 'Rechercher produit, marque ou SKU...',
      searchNoResults: 'Aucun produit trouvé dans le catalogue',
      indexBtn: 'Sommaire',
      thumbnailsBtn: 'Grille Pages',
      singlePageMode: '1 Page',
      bookSpreadMode: 'Mode Livre',
      zoomInAria: 'Agrandir le zoom',
      zoomOutAria: 'Réduire le zoom',
      downloadPdfBtn: 'Télécharger PDF',
      generatingPdf: 'Génération PDF...',
      fullscreenAria: 'Plein écran',
      closeBtn: 'Fermer Catalogue',
      closeAria: 'Fermer la visionneuse du catalogue',
      firstPageAria: 'Première page (Couverture)',
      prevPageAria: 'Page précédente',
      nextPageAria: 'Page suivante',
      lastPageAria: 'Dernière page (Quatrième)',
      pageWord: 'Page',
      ofWord: 'sur',
      coverBadge: 'ÉDITION OFFICIELLE COMPÉTITION · 2026',
      coverTitle: 'CATALOGUE GÉNÉRAL RALLYE & FIA 2026',
      coverSubtitle: 'Équipement homologué FIA, arceaux Annexe J, châssis, freinage, échappements et électronique de compétition.',
      coverTagline: 'MONTMELÓ · CIRCUIT DE BARCELONA-CATALUNYA',
      coverStats: [
        { label: 'Références FIA', value: '248' },
        { label: 'Chapitres Techniques', value: '12' },
        { label: 'Véhicules + Universel', value: '13' },
        { label: 'Tarif en Vigueur', value: '2026' },
      ],
      coverOpenBtn: 'Ouvrir le Catalogue et Feuilleter',
      brandsFeaturedLabel: 'Marques Officielles Distribuées',
      editorialTag: 'PRÉSENTATION TECHNIQUE · MONTMELÓ 2026',
      editorialTitle: 'Ingénierie Rallye et Distribution Homologuée FIA',
      editorialP1: "Depuis 2004 au pied du Circuit de Barcelona-Catalunya, PreparadorsEsportius S.A. sélectionne et vérifie chaque pièce de compétition selon l'Annexe J et les bulletins techniques FIA 2026.",
      editorialP2: "Ce catalogue éditorial rassemble les 248 références officielles de notre stock technique pour voitures de rallye modernes, coupes de promotion, historiques FIA et équipement pilote/copilote.",
      editorialPillarsTitle: 'Piliers Techniques & Atelier',
      editorialPillars: [
        {
          title: 'Homologations FIA en Vigueur',
          desc: 'Baquets 8855-2021 (10 ans), harnais 8853-2016, extinction Novec 1230 et arceaux Annexe J Art. 253.',
        },
        {
          title: 'Stock & Expédition 24/48h',
          desc: 'Envoi express depuis Montmeló et unité mobile de pièces officielles au parc d’assistance.',
        },
      ],
      dynoSummaryTitle: 'Banc de Puissance 4x4 Synchronisé (1 200 ch)',
      dynoSummaryDesc: 'Cartographies ECU/TCU sur mesure Stage 1, 2 et 3 avec Anti-Lag (ALS), Launch Control et courbes certifiées.',
      indexEyebrow: 'SOMMAIRE GÉNÉRAL · ÉDITION 2026',
      indexTitle: 'Index des Chapitres',
      indexSubtitle: 'Cliquez sur un chapitre ou un numéro de page pour accéder directement à la section.',
      coverEntryLabel: 'Couverture Officielle 2026',
      editorialEntryLabel: 'Présentation & Guide FIA',
      indexEntryLabel: 'Sommaire Général',
      backCoverEntryLabel: 'Quatrième de Couverture',
      chapterPrefix: 'Chapitre',
      refsWord: 'réf.',
      pageShort: 'Page',
      runningHeaderRight: 'PREPARADORS ESPORTIUS S.A. · TARIF 2026',
      runningFooterNote: 'Prix indicatifs HT · Stock et montage à Montmeló',
      vatExclNote: 'HT',
      refPrefix: 'RÉF.',
      backCoverTag: 'BASE TECHNIQUE & DISTRIBUTION OFFICIELLE',
      backCoverTitle: 'Votre écurie technique au pied du Circuit',
      backCoverSubtitle: 'Conseil homologations FIA, montage en atelier à Montmeló, assistance sur spéciales et livraison express 24/48h.',
      backCoverAddressLabel: 'Atelier Central & Banc 4x4',
      backCoverAddress: 'Carrer del Motorsport, Bât. 14 · 08160 Montmeló (Barcelone)',
      backCoverHoursLabel: 'Horaires Atelier & Pièces',
      backCoverHours: 'Lundi au Vendredi : 08h30–13h30 & 15h00–19h30 · Samedi : 09h00–13h00',
      backCoverContactLabel: 'Contact Direct & Urgences Rallye',
      backCoverPhone: 'Tél. Atelier : +34 938 456 789',
      backCoverEmergency: 'Urgences Spéciales : +34 670 123 456',
      backCoverEmail: 'contacte@preparadorsesportius.cat',
      backCoverWeb: 'www.preparadorsesportius.cat',
      backCoverCerts: 'FIA 8855-2021 · FIA 8853-2016 · FIA 8865-2015 · Annexe J Art. 253 · ISO 9001',
      backCoverEditionCode: 'ÉDITION NUMÉRIQUE 2026 · RÉF. PE-CAT-2026',
      backCoverDisclaimer: 'Simulation académique étudiante sans activité commerciale réelle.',
    },
    footer: {
      studentTitle: 'Avis Cadre Étudiant & Projet Académique',
      studentDesc: "Ce site web est une maquette fictive créée exclusivement à des fins d'apprentissage et d'évaluation académique en développement frontend (React + Tailwind CSS).",
      viewDeclaration: 'Voir la Déclaration Académique',
      brandTagline: 'S.A. · Motorsport & FIA Homologation',
      brandDesc: "Spécialistes dans la distribution d'accessoires homologués FIA, la fabrication d'arceaux Annexe J Art. 253 et la mise au point sur banc de puissance 4x4 pour véhicules de rallye.",
      badgeIso: 'ISO 9001 TECHNIQUE',
      sectionsTitle: 'Sections du Site',
      sectionLabels: {
        inici: 'Accueil',
        cataleg: 'Catalogue',
        quisom: 'À Propos',
        blog: 'Blog & Bulletins',
        contacte: 'Contact & Atelier',
      },
      officeTitle: 'Bureau & Accueil',
      address: 'Carrer del Motorsport 14, 08160 Montmeló (Barcelone)',
      hours: 'Horaires : Lun à Ven 08:00 - 19:30 h',
      newsletterTitle: 'Bulletins Techniques FIA',
      newsletterDesc: "Recevez les alertes sur les évolutions d'homologation, validités de baquets et nouveautés réglementaires rallye.",
      newsletterPlaceholder: 'votre-email@ecurie.cat',
      newsletterBtn: "S'abonner aux Nouveautés",
      newsletterSending: 'Envoi...',
      newsletterSuccessPrefix: '✓ Demande envoyée ! Réf :',
      newsletterDownloadPdf: 'Télécharger le Reçu PDF',
      newsletterGeneratingPdf: 'Génération PDF...',
      newsletterErrorDefault: "Impossible de finaliser l'abonnement. Réessayez.",
      newsletterErrorConnection: "Erreur de connexion lors de l'abonnement.",
      legalNotice: 'Mentions Légales (Fictives)',
      privacyPolicy: 'Politique de Confidentialité',
      cookiePolicy: 'Politique de Cookies',
      studentNotice: 'Avis Étudiant',
      copyright: '© 2026 PreparadorsEsportius S.A. — Site de démonstration pour projet académique étudiant.',
    },
    cookieBanner: {
      ariaLabel: 'Avis de consentement aux cookies',
      title: 'Gestion des cookies',
      descBefore: 'Ce site utilise des cookies techniques et le stockage local pour conserver votre panier et améliorer la navigation. Vous pouvez accepter ou consulter notre',
      policyLink: 'Politique de Cookies',
      rejectBtn: 'Refuser',
      essentialBtn: 'Essentiels uniquement',
      acceptBtn: 'Accepter les cookies',
    },
    legalModals: {
      closeAria: 'Fermer',
      closeBtn: "D'accord, fermer",
      estudiantil: {
        title: 'Déclaration de Projet Académique Étudiant',
        boxTitle: "Avis d'Usage Strictement Académique",
        boxBody: 'Ce site correspond à un exercice pratique réalisé dans un cadre universitaire et étudiant en développement frontend (React et Tailwind CSS).',
        pBeforeBrand: '',
        pAfterBrand: "est une marque fictive créée uniquement pour simuler un environnement e-commerce technique motorsport et d'accessoires homologués FIA.",
        bullets: [
          'Aucune transaction financière réelle ni commande contractuelle n’est effectuée.',
          'Les prix, références et fiches sont purement illustratifs selon les règlements sportifs publics.',
          'Aucune donnée personnelle n’est collectée ni cédée à des tiers à des fins commerciales.',
          'Les mentions à la FIA, RFEDA ou FCA sont utilisées à titre purement pédagogique.',
        ],
      },
      avisLegal: {
        title: 'Mentions Légales Fictives (Cadre Académique)',
        p1: 'Conformément à la législation sur les services numériques (LSSI), ce portail est une démonstration pédagogique.',
        companyLabel: 'Raison Sociale :',
        companyValue: 'PreparadorsEsportius S.A. (Fictive)',
        nifLabel: 'NIF / TVA :',
        nifValue: 'A-08998877 (Exemple académique)',
        addressLabel: 'Siège Social :',
        addressValue: 'Carrer del Motorsport 14, 08160 Montmeló (Barcelone)',
        contactLabel: 'Contact :',
        p2: 'La conception et le code appartiennent à l’étudiant créateur du projet à des fins éducatives.',
      },
      privacitat: {
        title: 'Politique de Confidentialité Fictive',
        p1: 'Conformément au Règlement Général sur la Protection des Données (RGPD UE 2016/679) :',
        p2: 'Les données saisies dans les formulaires sont traitées localement dans le navigateur à titre de simulation et ne sont pas commercialisées.',
        p3: 'Vous pouvez exercer vos droits d’accès, rectification ou suppression via le formulaire de contact.',
      },
      cookies: {
        title: 'Politique de Cookies',
        p1: 'Ce site utilise exclusivement des cookies techniques et le stockage local (LocalStorage) nécessaires au maintien du panier et des préférences de langue.',
        p2: 'Aucun traceur publicitaire ni profilage commercial n’est utilisé. Vous pouvez effacer les données depuis votre navigateur.',
      },
    },
    termsModal: {
      title: "Conditions d'Utilisation",
      closeAria: "Fermer les conditions d'utilisation",
      closeBtn: "D'accord, fermer",
      introBeforeBrand: 'est une boutique en ligne et plateforme technique appartenant à',
      introMid: 'sous le CIF :',
      introAfter: "(Inscrite au Registre du Commerce de Barcelone, siège à Carrer del Motorsport, Nau 14, Polígon Industrial Circuit de Catalunya, 08160 Montmeló), dédiée à la vente d'accessoires, systèmes d'échappement et équipements homologués FIA et compétition pour véhicules de rallye. Notre mission est de proposer les meilleurs composants de préparation avec les grandes marques du secteur.",
      paymentTitle: 'Moyens de paiement',
      paymentItems: [
        'Virement bancaire.',
        'Versement dans toute agence BBVA.',
        'Bizum.',
        'Paiement échelonné financé sur 3, 6 ou 12 mois.',
        'Contre-remboursement (acompte de 30 % du total à la commande).',
        'Paiement sécurisé via PAYPAL (www.paypal.es).',
        'Carte bancaire : VISA, MASTERCARD...',
      ],
      howToOrderTitle: 'Comment passer ma commande ?',
      howToOrderSteps: [
        'Sélectionner le(s) produit(s).',
        'Ajouter au panier.',
        'Vérifier les articles et quantités.',
        'Choisir le mode de livraison.',
        'Choisir le mode de paiement.',
        'Confirmer les données et accepter les conditions.',
        'Valider la commande et recevoir la confirmation par e-mail.',
      ],
      howToOrderHelp: 'En cas de doute à toute étape, contactez-nous par e-mail ou via le formulaire de contact.',
      conditionsTitle: 'Conditions Générales',
      promo1: '* Le code promo B.FRIDAY est réservé aux commandes de plus de 200 €, non rétroactif et limité à une remise de 20 € par commande.',
      promo2: '* Les promotions de livraison gratuite temporaire sont valables uniquement en Espagne péninsulaire.',
      clauses: [
        '1- Les prix incluent la TVA et sont actualisés régulièrement selon les tarifs fabricants, le transport et la demande.',
        '2- Les pièces de carrosserie et fibre sont livrées non peintes.',
        '3- Toute commande implique la parfaite compréhension des caractéristiques du produit.',
        '4- Les articles affichés à 0 € ou 999 999 € nécessitent une demande de devis selon le modèle de véhicule.',
        '5.1- Les frais de transaction PAYPAL (3,5 %) restent à la charge de l’acheteur en cas d’annulation ou retour.',
        '6.1- Les frais de remboursement PAYPAL (3,5 %) sur commandes annulées restent à la charge de l’acheteur.',
        '7- Retours : Produit neuf, non monté, dans son emballage d’origine sous 14 jours calendaires par transporteur privé avec accusé à notre atelier de Montmeló. Signalement sous 48 h avec photos en cas d’erreur ou défaut avant tout montage. Aucun retour pour niveau sonore d’échappement ni remboursement de frais de garage.',
        '8- Sauf mention contraire, les accessoires de décoration ou le véhicule visible en photo ne sont pas inclus.',
        '9- Les produits importés ou hors stock peuvent entraîner des délais prolongés sans indemnisation.',
        '10- Les visuels produits peuvent légèrement varier selon les évolutions fabricants.',
        '11- Les pièces sans mention explicite d’homologation route/CT sont réservées à la compétition. Les modifications soumises à réception nécessitent un certificat de conformité non inclus.',
        '12- Tout refus de livraison entraîne la perte de l’acompte ou l’imputation des frais de retour et d’une pénalité de 30 %.',
        '13- Les frais de contre-remboursement appliqués par le transporteur sont à la charge de l’acheteur.',
        '14- Sur véhicules post-2005, une découpe ou adaptation de la ligne d’origine peut être requise ; contactez contacte@preparadorsesportius.cat avant montage.',
        '15- Garanties : Garantie fabricant (1 à 2 ans) après expertise et envoi des codes gravés et photos. Hors mauvais usage, choc en course et main-d’œuvre.',
        '16- Les échappements homologués et pièces neuves nécessitent 2 à 3 semaines de rodage thermique.',
        '17- Expéditions hors Espagne péninsulaire (Ceuta, Melilla, Canaries, international) : droits de douane à la charge de l’acheteur et port calculé sur devis.',
        '18- Avarie transport : déclaration impérative par e-mail et au transporteur sous 24 heures avec photos, sans monter le produit.',
        '19- Aucun frais de montage, démontage, immobilisation ou garage n’est pris en charge.',
        '20- Commandes sur mesure nécessitant fiche technique (arceaux Annexe J, cartographies) : frais d’annulation de 50 % et aucun retour possible.',
        '21- Prix valables sauf erreur typographique.',
        '22- Colis volumineux (>1 × 0,5 × 0,5 m) ou >30 kg exclus du contre-remboursement avec recalcul du port.',
        '23- Droit d’annulation unilatérale pour motif objectif (arrêt fabrication, rupture de stock, absence d’infos véhicule) avec remboursement intégral à 100 %.',
        '24- Droit applicable et juridiction : Loi espagnole et Tribunaux de Barcelone.',
        '25- La nullité d’une clause n’affecte pas la validité des autres dispositions.',
        '26- La confidentialité est régie par notre Politique de Confidentialité et Vie Privée, d’acceptation obligatoire.',
      ],
      contactTitle: 'Contact',
      contactIntro: 'Pour toute question, contactez PreparadorsEsportius S.A. via :',
      contactBullets: [
        'Courriel : contacte@preparadorsesportius.cat',
        'Via le formulaire de la rubrique Contact du site',
        'Téléphone : +34 938 456 789 (Urgences course : +34 670 123 456)',
      ],
      contactOutro: "N'hésitez pas à nous transmettre vos suggestions afin d'améliorer nos services !",
    },
    privacyModal: {
      title: 'Confidentialité et utilisation des cookies',
      closeAria: 'Fermer confidentialité et cookies',
      closeBtn: "D'accord, fermer",
      introBold: "Information au visiteur concernant l'existence du fichier et demande de consentement pour le traitement automatisé des données :",
      introText1: "concernant les données personnelles fournies sur www.preparadorsesportius.cat (boutique en ligne propriété de PreparadorsEsportius S.A., CIF : A-08998877, inscrite au Registre du Commerce de Barcelone, Carrer del Motorsport, Nau 14, Polígon Industrial Circuit de Catalunya, 08160 Montmeló), la société respecte le RGPD (UE) 2016/679 ainsi que la législation applicable,",
      introText2: "et informe l'utilisateur que ses données seront traitées de manière automatisée suite à son consentement.",
      whoTitle: 'Qui est le responsable du traitement de vos données ?',
      whoBody: 'www.preparadorsesportius.cat (boutique en ligne et atelier rallye propriété de PreparadorsEsportius S.A., CIF : A-08998877, Montmeló, Barcelone).',
      purposeTitle: 'À quelles fins traitons-nous vos données personnelles ?',
      purposeBody: 'PreparadorsEsportius S.A. traite ces données pour la facturation, la livraison, la gestion des services techniques, reprogrammations sur banc 4x4 ou homologations, le suivi des commandes, les paiements et le service après-vente.',
      rightsTitle: 'Quels sont vos droits et comment les exercer ?',
      rightsBold: "Droits d'accès, de rectification, de suppression, de portabilité, de limitation et d'opposition :",
      rightsBody1: 'vous pouvez exercer vos droits par e-mail à contacte@preparadorsesportius.cat en joignant une copie de votre pièce d’identité.',
      rightsBody2: "PreparadorsEsportius S.A. garantit une confidentialité stricte et ne cède aucune donnée à des tiers sans accord préalable.",
      retentionTitle: 'Combien de temps conservons-nous vos données ?',
      retentionP1: 'Pendant toute la durée de la relation commerciale, jusqu’à demande de suppression, et selon les délais légaux obligatoires.',
      securityBold: 'Sécurité :',
      securityText: 'PreparadorsEsportius S.A. applique les mesures techniques requises par le RGPD pour prévenir toute perte ou accès non autorisé. L’utilisateur reste responsable de la protection de ses identifiants.',
      truthBold: 'Exactitude des données :',
      truthText: 'le client garantit la véracité de ses données et leur mise à jour.',
      legitimationTitle: 'Base légale et conservation',
      legitimationBody: 'La base légale est le consentement de l’utilisateur via l’acceptation des présentes conditions sur www.preparadorsesportius.cat.',
      cookiesTitle: 'Politique de Cookies',
      cookiesIntro: 'Ce site utilise des cookies propres et tiers pour la navigation et les statistiques :',
      ownCookiesTitle: 'Cookies propres nécessaires à la navigation',
      thirdCookiesTitle: 'Cookies tiers',
      tableHeaders: { cookie: 'COOKIE', purpose: 'FINALITÉ', duration: 'DURÉE', domain: 'DOMAINE' },
      ownCookiesRows: [
        { name: 'OsCsid', purpose: 'Identifiant de session nécessaire à la navigation sur le site.', duration: 'Session' },
        { name: 'CookiesDirective', purpose: 'Enregistre le consentement aux cookies du visiteur.', duration: 'Permanent' },
      ],
      thirdCookiesRows: [
        { name: '_utma (1)', purpose: 'Cookie analytics.js (Universal Analytics) distinguant les visiteurs.', duration: 'Persistant' },
        { name: '_utmz (1)', purpose: 'Cookie analytics.js identifiant la source de visite.', duration: 'Persistant' },
        { name: '_utmb (1)', purpose: 'Cookie analytics.js gérant les sessions.', duration: 'Persistant' },
        { name: '_utmt (1)', purpose: 'Cookie analytics.js régulant le taux de requêtes.', duration: 'Persistant' },
        { name: '_utmc (1)', purpose: 'Cookie analytics.js fonctionnant avec _utmb.', duration: 'Persistant' },
        { name: '__zlcmid (2)', purpose: 'Identifiant permettant de maintenir une session de chat.', duration: 'Persistant' },
      ],
      note1Bold: '(1) Cookies Google Analytics :',
      note1Text: 'mesurent le trafic du site (visites, durée, provenance). Consultez les paramètres de confidentialité Google pour les désactiver.',
      note2Bold: '(2) Cookies Zopim :',
      note2TextBefore: 'utilisés pour le chat en ligne. Plus d’informations sur',
      note2TextAfter: '(nous ne sommes pas responsables du contenu des sites tiers).',
      note3Bold: '(3) Cookies AddThis :',
      note3TextBefore: 'partage sur les réseaux sociaux. Plus d’informations sur',
      note3TextAfter: '.',
      note4Bold: '(4) Cookies Twitter :',
      note4TextBefore: 'partage sur Twitter/X. Plus d’informations sur',
      note4TextAfter: '.',
      browserIntro: 'Vous pouvez restreindre, bloquer ou supprimer les cookies dans les réglages de votre navigateur :',
      browserLinks: [
        { prefix: 'Plus d’informations pour Explorer / Edge', linkText: 'cliquez ici', href: 'https://support.microsoft.com/fr-fr/windows/supprimer-et-g%C3%A9rer-les-cookies-168dab11-0753-043d-7c16-ede5947fc64d' },
        { prefix: 'Plus d’informations pour Firefox', linkText: 'cliquez ici', href: 'https://support.mozilla.org/fr/kb/protection-renforcee-contre-pistage-firefox-ordinateur' },
        { prefix: 'Plus d’informations pour Opera', linkText: 'cliquez ici', href: 'https://help.opera.com/en/latest/web-preferences/#cookies' },
        { prefix: 'Plus d’informations pour Google Chrome', linkText: 'cliquez ici', href: 'https://support.google.com/chrome/answer/95647?hl=fr' },
        { prefix: 'Plus d’informations pour Safari', linkText: 'cliquez ici', href: 'https://support.apple.com/fr-fr/guide/safari/sfri11471/mac' },
      ],
    },
  },

  en: {
    pageTitles: {
      inici: 'Home | PreparadorsEsportius S.A. — Rally Engineering & FIA',
      cataleg: 'Catalog | PreparadorsEsportius S.A.',
      quisom: 'About Us | PreparadorsEsportius S.A.',
      blog: 'FIA Tech Blog | PreparadorsEsportius S.A.',
      contacte: 'Contact & Workshop | PreparadorsEsportius S.A.',
    },
    toast: {
      addedToCartSuffix: 'added to cart',
    },
    cartPrefill: {
      header: 'FIA Quote Request for the following selected accessories:',
      homolPrefix: 'Homol:',
      footer: 'Please send us stock availability at the Montmeló workshop and a final quote.',
    },
    disclaimerBanner: {
      badge: 'Student Academic Project',
      beforeHighlight: 'This web platform is a',
      highlight: 'fictional test simulation',
      afterHighlight: 'created for university/student learning purposes. It conducts no real commercial activity.',
      companyTag: 'PreparadorsEsportius S.A. (Fictional)',
      closeAria: 'Close academic notice',
      closeTitle: 'Close notice',
    },
    navbar: {
      subtitle: 'FIA Homologations & ECU Remapping',
      links: {
        inici: 'Home',
        cataleg: 'Catalog',
        quisom: 'About Us',
        blog: 'Blog',
        contacte: 'Contact',
      },
      downloadCatalogFull: 'Download Catalog',
      downloadCatalogShort: '2026 Catalog',
      cart: 'Cart',
      cartTitle: 'View Cart',
      cartAria: 'FIA products cart',
      menuAria: 'Navigation menu',
      emergencyLine: 'Rally Emergency Line: +34 670 123 456',
      languageAria: 'Select page language',
    },
    hero: {
      h1Part1: 'Rally Engineering &',
      h1Highlight: 'FIA Homologated',
      h1Part2: 'Accessories',
      introBeforeBrand: 'At',
      introMid: 'we turn motorsport passion into pure performance on tarmac and gravel. We are official distributors of FIA-homologated safety gear, manufacturers of multipoint roll cages for technical passports, and specialists in',
      introBold: 'high-precision 4WD dynamometer ECU remapping',
      ecuTitle: 'We also perform ECU / TCU engine remapping',
      ecuBodyBefore: 'We develop bespoke calibrations on our',
      ecuBodyBold: 'synchronized 4x4 dynamometer',
      ecuBodyAfter: '(Stage 1, Stage 2, selectable multimaps, Anti-Lag / ALS, Launch Control, and traction limiters) to extract maximum performance from your rally or street car.',
      ctaCatalog: 'Explore Homologated Catalog',
      ctaDyno: 'Book Remap & Dyno',
      ctaBulletins: 'FIA Bulletins',
      trust1: 'Valid FIA certificates',
      trust2: 'Before/after dyno graph',
      trust3: 'Service park spares support',
      stats: [
        { value: '+22', label: 'Years of Experience', detail: 'Founded in 2004 next to Circuit de Barcelona-Catalunya' },
        { value: '100%', label: 'FIA Certification', detail: 'Every component carries valid homologation papers and hologram tags' },
        { value: '+540', label: 'Prepared Vehicles', detail: 'From single-make cups to WRC2 and National Championships' },
        { value: '24/48h', label: 'Stage Assistance', detail: 'Mobile official spare parts truck right inside the service park' },
      ],
      dynoBadge1: 'SAMPLE REMAP STAGE 1',
      dynoBadge2: 'SAMPLE REMAP STAGE 2',
      dynoBadge3: 'SAMPLE REMAP STAGE 3',
      telemetryTitle: 'OBD2 TELEMETRY',
      boostSuffix: 'BOOST',
      modelLabel: 'Model:',
      stockLabel: 'Stock:',
      afterLabel: 'After:',
      clickHint: 'Click each option to compare the stages',
      stageTabs: { stage1: 'Stage 1', stage2: 'Stage 2 (Rally)', stage3: 'Stage 3 Pro' },
      metricBefore: 'Before (Stock)',
      metricAfter: 'Now (Remap)',
      metricTorque: 'Torque After',
      dynoFooter: 'Measured and verified in real time on our synchronized 4x4 dynamometer.',
    },
    about: {
      title: 'About Us: Passion, Science & Safety in Rallying',
      subtitleBefore: 'Founded in 2004 beside the corners of Circuit de Barcelona-Catalunya,',
      subtitleAfter: 'was born with a clear mission: bringing WRC safety and engineering standards to every driver, co-driver, and rally team.',
      storyTitle: 'We help you perfect your rally car',
      storyP1: 'We are not just an accessories reseller. We are an active motorsport squad of mechanical engineers, chassis builders, and service-park technicians working side by side with you on the stages.',
      storyP2: 'We analyze real stage behavior to fine-tune every key element: 4WD dyno ECU mapping, tarmac/gravel suspension valving and alignment, corner-weighting, braking upgrades, and structural lightening.',
      storyP3: 'We exclusively supply and fit traceable FIA safety gear and parts tailored to your chassis so you gain confidence, traction, and precious tenths from SS1 to parc fermé.',
      teamPhotoTitle: 'This is us: our active rally competition team',
      teamPhotoDescBefore: 'Technicians, track engineers, and drivers from',
      teamPhotoDescAfter: 'inside the service park with our rally car, bringing direct stage experience to your build in Montmeló.',
      teamLocation: 'Technical Base: Circuit de Barcelona-Catalunya, Montmeló',
      certEyebrow: 'Official Accreditations & Core Capabilities',
      certHeading: 'FIA Homologation, 4x4 Electronics & Certified Workshop',
      certCards: [
        {
          tag: 'RALLY MOTORSPORT · FIA 2026/2027',
          title: 'Next-Generation FIA Homologated Gear',
          desc: 'We supply certified 2026/2027 safety gear meeting the strictest passive and active standards: carbon seats (FIA 8855-2021 up to 42G), 6-point harnesses (FIA 8853-2016), and Novec 1230 automatic fire systems (FIA 8865-2015).',
          bullets: [
            'Holographic FIA label and traceable serial number',
            'Official validity up to 10 years for WRC, ERC & S-CER',
          ],
        },
        {
          tag: 'ECU REMAPPING · 4X4 DYNO',
          title: 'Real-Time Custom ECU Calibration',
          desc: 'Our electronics department builds custom ECU & TCU maps on our synchronized 4x4 dyno (up to 1,200 HP), ensuring thermal reliability and genuine horsepower and torque gains.',
          bullets: [
            'Stage 1, Stage 2 & Stage 3 multimap (Tarmac / Gravel)',
            'Anti-Lag System (ALS), Launch Control & before/after graph',
          ],
        },
        {
          tag: 'CERTIFIED WORKSHOP · APPENDIX J ART. 253',
          title: 'Roll Cage Fabrication & Technical Passport',
          desc: 'We are accredited for CAD design, mandrel bending, and TIG welding of multipoint 25CrMo4 chromoly roll cages, strictly complying with FIA Appendix J Article 253.',
          bullets: [
            'Certified welder dossier and non-destructive weld testing',
            'Full Technical Passport processing with FCA & RFEDA',
          ],
        },
      ],
      pillarsHeading: 'The Four Pillars of Our Motorsport Commitment',
      values: [
        {
          title: 'Absolute Regulatory Rigor',
          desc: 'We know every line of FIA Appendix J and the latest technical bulletins. Zero surprises at pre-event scrutineering.',
        },
        {
          title: 'Competition Engineering',
          desc: '1,200 HP 4WD dynamometer, laser chassis alignment, and high-precision TIG-welded roll cage fabrication.',
        },
        {
          title: 'Direct Service-Park Support',
          desc: 'Own service trucks present at major tarmac and gravel rallies with immediate homologated spare parts.',
        },
        {
          title: 'Tailored Consulting',
          desc: 'We help both privateer crews and top teams optimize their budget while meeting maximum safety standards.',
        },
      ],
      auditedLabel: 'Audited annually',
      facilitiesHeading: 'Cutting-Edge Facilities & Equipment',
      facilities: [
        {
          title: 'Synchronized 4x4 Dynamometer',
          description: 'High-precision roller dyno rated up to 1,200 HP and 1,400 Nm torque, featuring dynamic load simulation and high-pressure cooling.',
          tag: '1,200 HP · ECU Calibration',
        },
        {
          title: 'Chassis Structures & TIG Welding Dept.',
          description: 'Certified workshop for mandrel bending and TIG welding of 25CrMo4 roll cages built to FIA Appendix J specifications.',
          tag: '25CrMo4 · Technical Certificate',
        },
        {
          title: 'Mobile Stage Assistance Unit',
          description: 'Fully equipped service trucks stationed inside regional, national, and international rally service parks with immediate stock.',
          tag: '24h Race Support',
        },
      ],
      availableTeams: 'Available for teams',
      priorBooking: 'Prior booking',
      teamHeading: 'Specialized Engineering Team',
      teamSubtitle: 'Engineers and technicians trained directly under FIA technical regulations.',
      teamMembers: [
        {
          name: 'Marc Rovira',
          role: 'Chief FIA Homologation Engineer',
          experience: '18 years of WRC and ERC experience',
          badge: 'Certified Inspector',
        },
        {
          name: 'Carles Fontanals',
          role: 'Chassis & Roll Cage Specialist',
          experience: 'Over 300 competition cages welded',
          badge: 'Accredited TIG Welder',
        },
        {
          name: 'Laura Soler',
          role: 'Head of Active Safety & Fire Systems',
          experience: 'Specialist in Novec suppression & telemetry',
          badge: 'FIA 8865 Certified',
        },
      ],
    },
    blog: {
      eyebrow: 'News & FIA Regulations',
      title: 'Technical Engineering Blog',
      subtitle: 'In-depth analysis of the latest FIA regulatory updates, rally car build guides, and preventive safety maintenance advice.',
      badge2026: 'Homologated Technical Bulletins 2026',
      readArticle: 'Read article',
      closeArticleAria: 'Close article',
      authorPrefix: 'Author:',
      officialRefLabel: 'Official Reference Document:',
      publishedBy: 'Published by the Engineering Dept. of PreparadorsEsportius S.A.',
      closeReading: 'Close reader',
      posts: [
        {
          id: 'normativa-fia-8855-2021',
          title: 'FIA 8855-2021 Update: Requirements & Lifespan of Rally Bucket Seats',
          date: 'October 14, 2026',
          readTime: '5 min read',
          category: 'FIA Regulations',
          authorName: 'Marc Rovira',
          authorRole: 'Chief FIA Homologation Engineer',
          summary: 'A breakdown of the 10-year validity introduced by 8855-2021 seats and dynamic 42G lateral impact testing.',
          content: [
            'The FIA introduced the 8855-2021 standard to dramatically raise structural seat integrity during severe side impacts and rollovers.',
            'Unlike the older 8855-1999 standard (5-year validity), 8855-2021 extends service life up to 10 calendar years provided there is no impact damage.',
            'Key points during technical scrutineering:',
            '1. Side mounts must be the exact brackets tested by the manufacturer with that seat model.',
            '2. Additional drilled holes or non-homologated adapters are strictly forbidden.',
            '3. Head restraints (HANS / FHR wings) are mandatory across Rally2, Rally3, and Rally4 classes.',
            'At PreparadorsEsportius S.A., we provide full cockpit inspection before every event.',
          ],
          fiaDocRef: 'FIA Technical Bulletin No. 2026-08 / Safety Appendix J',
        },
        {
          id: 'passaport-tecnic-rally4',
          title: 'How to Process an FIA Technical Passport for a Rally4 Car Step by Step',
          date: 'September 28, 2026',
          readTime: '7 min read',
          category: 'Competition Prep',
          authorName: 'Carles Fontanals',
          authorRole: 'Head of Workshop & Chassis Geometry',
          summary: 'Every step from Appendix J roll cage fabrication to minimum weight checks, air restrictor measurement, and sealing.',
          content: [
            'The technical passport is your rally car’s official sporting identity. Without it, scrutineers will not allow you to start.',
            'Essential steps when building a competition shell:',
            '1. CAD design and fabrication of the safety cage to FIA Appendix J Art. 253.',
            '2. Certified welder certificate and ultrasonic/X-ray inspection of structural joints.',
            '3. Minimum weight verification per manufacturer homologation sheet (1,080 kg with crew for Rally4).',
            '4. Installation of fire suppression and master cut-off switches with official FIA exterior decals (red E and blue lightning bolt).',
            'Our engineering department handles the entire ASN/federation paperwork so your car arrives race-ready.',
          ],
          fiaDocRef: 'FCA / RFEDA Homologation Guide 2026',
        },
        {
          id: 'manteniment-extincio-novec',
          title: 'Maintenance & Periodic Inspection Protocol for Novec 1230 Fire Systems',
          date: 'September 10, 2026',
          readTime: '4 min read',
          category: 'Race Safety',
          authorName: 'Laura Soler',
          authorRole: 'Active Safety Systems Specialist',
          summary: 'Why Novec clean-agent gas replaced traditional foam and how to avoid scrutineering penalties for expired cylinders.',
          content: [
            'Novec 1230 automatic clean-agent suppression systems (FIA 8865-2015) have become the benchmark across all FIA classes.',
            'Key benefits include knockdown in under 3 seconds, zero corrosive residue on electronics or engines, and lighter cylinder weight.',
            'Critical checks performed in our workshop:',
            '- Temperature-compensated pressure gauge inspection.',
            '- Electrical firing box battery and harness continuity LED check.',
            '- Nozzle alignment inspection toward exhaust manifolds and cockpit pedal box.',
            '- Official sealing and FIA QR verification sticker.',
          ],
          fiaDocRef: 'FIA Standard 8865-2015 Regulations Bulletin',
        },
      ],
    },
    catalog: {
      eyebrowPrefix: 'Official Technical Catalog ·',
      eyebrowSuffix: 'car models + Universal FIA Gear)',
      title: 'Comparative Rally & Competition Catalog',
      subtitlePart1: 'We offer',
      subtitleStrong1: '2 real market options',
      subtitlePart2: 'per section: an',
      subtitleStrong2: 'Accessible / Clubman',
      subtitlePart3: 'option and a',
      subtitleStrong3: 'Pro / Top Competition',
      subtitlePart4: 'option. Mechanical parts fit specific vehicles, whereas driver safety & fire gear (suits, boots, gloves, helmets & extinguishers) is',
      subtitleStrong4: 'universal FIA',
      carsPlusUniversal: 'cars + Universal FIA',
      twoOptionsPerSection: '2 options/section',
      productsCountSuffix: 'products',
      searchPlaceholder: 'Search product, brand (Sparco, Öhlins, Braid...), car or FIA standard...',
      tierTabs: { tots: '2 Options (Compare)', estandar: 'Accessible', pro: 'Pro Top' },
      sortAria: 'Sort products',
      sortOptions: {
        default: 'Sort: Pairs (Accessible vs Pro)',
        priceAsc: 'Price: Low to High',
        priceDesc: 'Price: High to Low',
        nameAsc: 'Alphabetical (A-Z)',
      },
      productTypeLabel: 'Product type',
      allSectionsLabel: 'All sections',
      selectCategoryAria: 'Select product type',
      universalFiaBadge: 'Universal FIA',
      universalFiaNoCar: 'Universal FIA · Vehicle independent',
      vehicleLabel: 'Vehicle',
      allCarsAndUniversal: 'All cars & universal',
      selectVehicleAria: 'Select vehicle',
      streetFilters: { tots: 'All uses', street: 'Road Legal', race: 'Competition Only' },
      universalHint: 'Race suits, Boots/Gloves, Helmets/HANS & Fire Systems are universal and selectable in the Product type dropdown.',
      noResults: '0 results found',
      showingWord: 'Showing',
      ofWord: 'of',
      productsWord: 'products',
      resetFilters: 'Reset filters',
      prevPageAria: 'Previous page',
      nextPageAria: 'Next page',
      pageShort: 'Page',
      universalBannerTitle: 'Universal FIA Equipment:',
      universalBannerBody: 'This category (Suits, Boots & Gloves, Helmets/HANS or Fire Systems) does not depend on car model and fits any competition vehicle.',
      optionPro: 'Pro Option',
      optionAccessible: 'Accessible Option',
      vsAccessibleSuffix: 'vs accessible',
      inStockFast: 'In stock · Fast',
      madeToOrder: 'Built to order',
      applicationLabel: 'Application:',
      compatShortLabel: 'Fitment:',
      universalFiaShort: 'Universal FIA',
      fiaStandardLabel: 'FIA Spec:',
      streetItvShort: 'Use / Road:',
      streetLegalYes: 'Road legal',
      raceOnlyLabel: 'Race only',
      shippingShort: 'Ship.:',
      specsBtn: 'Tech Sheet',
      downloadPdfBtn: 'Download PDF',
      generatingPdf: 'Generating...',
      addToCartBtn: 'Add to cart',
      addedBtn: 'Added',
      emptySearchMessage: 'No products found matching these filters.',
      showAllPrefix: 'Show all',
      showAllSuffix: 'products',
      prevBtn: 'Previous',
      nextBtn: 'Next',
      ctaTitle: 'Want to combine Clubman and Pro parts within your season budget?',
      ctaDesc: 'Our engineers help you decide where to invest (suspension, brakes, FIA 8855-2021 safety) for Peugeot 106/205, Audi Quattro, Escort, Subaru, Fabia RS, Peugeot 208, Hyundai i20, and Renault Clio.',
      ctaButton: 'Ask an Engineer',
      categories: {
        backets: { label: 'Bucket Seats', shortDesc: 'FIA monocoque seats & dedicated mounts' },
        gabies: { label: 'Roll Cages', shortDesc: '25CrMo4 & Fe45 weld-in or bolt-in cages' },
        llantes: { label: 'Rally Wheels', shortDesc: 'Tarmac, gravel & snow with exact PCD' },
        volants: { label: 'Steering Wheels & Hubs', shortDesc: 'Alcantara, suede & quick-release bosses' },
        monos: { label: 'Race Suits & Nomex', shortDesc: 'Multilayer suits & fireproof underwear' },
        sabates: { label: 'Boots & Gloves', shortDesc: 'Fireproof footwear & high-grip gloves' },
        cascs: { label: 'Helmets & FHR/HANS', shortDesc: 'Intercom helmets & neck restraint systems' },
        escapes: { label: 'Exhausts & Manifolds', shortDesc: 'Stainless/Inconel systems, HJS FIA cats' },
        suspensio: { label: 'Suspension & Dampers', shortDesc: '1, 2 & 3-way tarmac and gravel coilovers' },
        frens: { label: 'Brakes & Pads', shortDesc: 'Monoblock calipers, floating discs & handbrakes' },
        extincio: { label: 'Fire Systems & Safety', shortDesc: 'Novec 1230, cut-offs, polycarbonate & straps' },
        electronica: { label: 'Electronics, ECU & Intercom', shortDesc: 'Standalone ECUs, dashes, tripmasters & radio' },
      },
      universalVehicle: { name: 'Universal FIA (Vehicle independent)', era: 'Driver & Safety' },
    },
    technicalModal: {
      fiaStandardPrefix: 'FIA Standard:',
      refPrefix: 'Ref:',
      closeAria: 'Close window',
      zoomAriaPrefix: 'Enlarge photo of',
      zoomTitle: 'Click to enlarge photo',
      validityLabel: 'Homologation Validity',
      weightLabel: 'Verified Weight',
      compatLabel: 'Confirmed Fitment',
      disciplinesLabel: 'Recommended Disciplines',
      specsHeading: 'Technical Specifications',
      materialsHeading: 'Materials & Construction',
      logisticsHeading: 'Logistics & Delivery',
      shippingCostLabel: 'Shipping cost',
      freeFromPrefix: 'Free >',
      deliveryTimeLabel: 'Estimated lead time',
      carrierLabel: 'Carrier',
      closeBtn: 'Close',
      downloadPdfBtn: 'Download Tech PDF',
      generatingPdf: 'Generating PDF...',
      addToCartBtn: 'Add to Cart',
    },
    lightbox: {
      closeAria: 'Close enlarged photo',
      closeBtn: 'Close',
    },
    cartDrawer: {
      title: 'Cart',
      singularItem: 'component selected',
      pluralItems: 'components selected',
      closeAria: 'Close drawer',
      emptyTitle: 'Your cart is empty',
      emptyDesc: 'Add accessories or rally parts from the catalog to build your technical quote list.',
      exploreCatalog: 'Explore Catalog',
      removeTitle: 'Remove',
      minusTitle: 'Decrease quantity',
      plusTitle: 'Increase quantity',
      subtotal: 'Estimated subtotal',
      vat: 'Statutory VAT (21%)',
      totalEstimate: 'Estimated Total',
      clearBtn: 'Clear',
      clearTitle: 'Clear selection',
      proceedBtn: 'Proceed with Form',
      disclaimer: 'Non-binding estimate. Validated by our engineering team.',
    },
    contact: {
      eyebrow: 'Direct Support for Teams & Drivers',
      title: 'Contact & Operational Services',
      subtitle: 'Get in touch with our engineering department for parts orders, scrutineering queries, or full chassis preparation.',
      hqBadge: 'Headquarters & Motorsport Workshop',
      hqSubtitle: 'Technical facilities accredited by FCA and RFEDA.',
      addressLabel: 'Office & Workshop Address',
      addressLines: [
        'Carrer del Motorsport, Nau 14',
        'Polígon Industrial Circuit de Catalunya',
        '08160 Montmeló, Barcelona (Spain)',
      ],
      copiedAddress: 'Address copied to clipboard',
      copyAddress: 'Copy full address',
      phonesLabel: 'Technical Support Phones',
      officePhoneLabel: 'Main Office:',
      emergencyPhone: 'Service Park Emergency: +34 670 123 456 (24h race days)',
      emailLabel: 'Corporate Email',
      hoursLabel: 'Opening Hours',
      hoursLine1Before: 'Monday to Friday:',
      hoursLine1Bold: '08:00 - 19:30 h',
      hoursLine1After: '(non-stop)',
      hoursLine2: 'Weekends: On-event rally support per official FCA/RFEDA/WRC calendar.',
      mapTitle: 'Strategic Location',
      mapBadge: '2 min from Circuit',
      mapDesc: 'Motorsport Sector Montmeló · Direct C-17 / AP-7 access',
      formTitle: 'Operational Request & Orders Form',
      formSubtitle: 'Fill in your details to receive a reply from the lead engineer within 24 business hours.',
      successBadge: 'Request Logged Successfully',
      successThanks: 'Thank you,',
      ticketCodeLabel: 'Technical Ticket ID:',
      regDateLabel: 'Timestamp:',
      teamLabel: 'Team / Entrant:',
      summaryLabel: 'Operational Inquiry Summary:',
      successDesc: 'Your inquiry has been sent to our engineering desk. A homologation engineer will contact you shortly.',
      downloadPdf: 'Download Receipt PDF',
      generatingPdf: 'Generating PDF...',
      sendAnother: 'Send another inquiry',
      fieldName: 'Full Name',
      placeholderName: 'e.g. Jordi Solà i Roca',
      fieldCompany: 'Company / Team / Entrant',
      placeholderCompany: 'e.g. Escuderia Osona / RallyTeam BCN',
      fieldEmail: 'Email Address',
      placeholderEmail: 'team@motorsport.cat',
      fieldPhone: 'Contact Phone',
      placeholderPhone: '+34 600 000 000',
      fieldCategory: 'Category / Class',
      disciplines: [
        { value: 'Rally2', label: 'Rally2 / R5 (FIA WRC2)' },
        { value: 'Rally4', label: 'Rally4 (Regional / ERC)' },
        { value: 'Rally5', label: 'Rally5 (Promotion Cups)' },
        { value: 'Grup N / A', label: 'Group N / Group A / N5' },
        { value: 'Historics', label: 'Historics Pre-90 / Pre-2000' },
        { value: 'Regularitat', label: 'Regularity Sport' },
        { value: 'Altres', label: 'Hillclimb / Circuit / Off-Road' },
      ],
      fieldRequestType: 'Request Subject',
      requestTypes: [
        { value: 'Comanda Accessoris FIA', label: 'Order of FIA Homologated Accessories' },
        { value: 'Assessorament Tècnic', label: 'Custom Technical Consulting' },
        { value: 'Reprogramació ECU Banc 4x4', label: '4x4 Dyno ECU Remapping (Stage 1 / Stage 2)' },
        { value: 'Fabricació Arc Annex J', label: 'Roll Cage Fabrication (Appendix J)' },
        { value: 'Passaport Tècnic', label: 'FCA/RFEDA Technical Passport Processing' },
        { value: 'Banc de Potència', label: '4x4 Dyno Session Booking' },
        { value: 'Assistència a Ral·li', label: 'On-Event Rally Mechanical Support' },
      ],
      fieldInquiry: 'Detailed Operational Inquiry',
      placeholderInquiry: 'Describe your vehicle specs, planned rally calendar, required FIA homologation refs, or any technical questions...',
      consentBeforeTerms: 'I have read the',
      termsLink: 'Terms of Use',
      consentBetween: 'and the',
      privacyLink: 'Privacy/Confidentiality',
      consentAfter: 'conditions and I accept them.',
      submitBtn: 'Send Inquiry to Engineering Team',
      submittingBtn: 'Sending Inquiry...',
      errorDefault: 'Could not submit the form. Please try again in a moment.',
      errorConnection: 'Connection error while submitting. Please check your internet connection and retry.',
      cartSummaryTitle: 'Selected Products to Confirm',
      cartSummarySubtitle: 'Review your items, descriptions, and quantities before confirming your request.',
      cartItemsSingular: 'item',
      cartItemsPlural: 'items',
      addMoreProducts: 'Add more products',
      removeItemAria: 'Remove product',
      subtotalLabel: 'Products subtotal (excl. VAT):',
      vatLabel: 'VAT (21%):',
      totalLabel: 'Estimated total (incl. VAT):',
      commentsLabel: 'Additional Comments',
      optionalTag: '(Optional)',
      commentsPlaceholder: 'If you want to leave any additional comments (vehicle specs, rally dates, workshop installation, etc.), write them here...',
      confirmOrderBtn: 'Confirm Order & Submit Request',
      confirmedProductsTitle: 'Confirmed Products:',
      additionalCommentsTitle: 'Additional Comments:',
      noAdditionalComments: 'No additional comments.',
      qtyLabel: 'Quantity',
      operatingWarningTitle: 'Operating Warning & Technical Verification Notice',
      operatingWarningP1: 'Upon confirming and submitting this order request, our engineering department will contact you to request your vehicle registration / technical specification sheet (V5C/ITV or FIA Technical Passport and chassis VIN) in order to formally verify and confirm exact component compatibility.',
      operatingWarningP2: 'This submission constitutes a technical pre-reservation request and does not trigger any automatic charge or binding dispatch commitment until PreparadorsEsportius S.A. verifies live stock availability, manufacturer lead times, and regulatory compliance.',
      operatingWarningP3: 'Once documentary compatibility has been approved, you will receive formal order confirmation and the corresponding proforma invoice. Competition equipment must be fitted by qualified motorsport technicians in accordance with FIA Appendix J.',
    },
    assessoramentModal: {
      title: 'Technical Consulting Request',
      subtitle: 'Tell us about your rally build and receive direct guidance from our engineers on FIA homologation, chassis, and setup.',
      closeAria: 'Close technical advice',
      successBadge: 'Advice Requested',
      successThanks: 'Thank you,',
      refLabel: 'Reference:',
      dateLabel: 'Timestamp:',
      areaLabel: 'Technical area:',
      vehicleLabel: 'Vehicle:',
      successDesc: 'We have received your technical consulting inquiry. A specialist engineer for your class will reply within 24 business hours.',
      downloadPdf: 'Download Receipt PDF',
      generatingPdf: 'Generating PDF...',
      closeBtn: 'Close',
      fieldName: 'Full Name',
      placeholderName: 'e.g. Marc Vilalta',
      fieldEmail: 'Email Address',
      placeholderEmail: 'driver@team.cat',
      fieldPhone: 'Contact Phone',
      placeholderPhone: '+34 600 000 000',
      fieldVehicle: 'Vehicle / Rally Model',
      placeholderVehicle: 'e.g. Peugeot 208 Rally4 / GR Yaris',
      fieldDiscipline: 'Category / Class',
      disciplines: [
        { value: 'Rally2', label: 'Rally2 / R5 (FIA WRC2)' },
        { value: 'Rally4', label: 'Rally4 (Regional / ERC)' },
        { value: 'Rally5', label: 'Rally5 (Promotion Cups)' },
        { value: 'Grup N / A', label: 'Group N / Group A / N5' },
        { value: 'Historics', label: 'Historics Pre-90 / Pre-2000' },
        { value: 'Regularitat', label: 'Regularity Sport' },
        { value: 'Altres', label: 'Hillclimb / Circuit / Other' },
      ],
      fieldArea: 'Consulting Area',
      areas: [
        { value: 'Preparació Integral / Xassís', label: 'Full Preparation / Chassis' },
        { value: 'Suspensions i Geometries', label: 'Suspension & Geometry' },
        { value: 'Reprogramació ECU i Banc 4x4', label: 'ECU Remapping & 4x4 Dyno' },
        { value: 'Homologació FIA i Verificacions', label: 'FIA Homologation & Scrutineering' },
        { value: 'Selecció Gamma Accessible vs Pro', label: 'Accessible vs Pro Range Selection' },
        { value: 'Arcs de Seguretat Annex J', label: 'Appendix J Roll Cages' },
      ],
      fieldMessage: 'What would you like to improve or ask?',
      placeholderMessage: 'Share your goals, rough budget, surface (tarmac/gravel), or technical questions...',
      engineerNote: 'Direct reply from a rally engineer.',
      submitBtn: 'Request Advice',
      submittingBtn: 'Sending...',
      errorDefault: 'Could not send the consulting request. Please try again.',
      errorConnection: 'Connection error while sending. Please check your connection and retry.',
    },
    flipbook: {
      docTitle: '2026 Digital Catalog | PreparadorsEsportius S.A.',
      toolbarSubtitle: '2026 Competition Digital Catalog',
      searchPlaceholder: 'Search product, brand or SKU...',
      searchNoResults: 'No matching product in catalog',
      indexBtn: 'Index',
      thumbnailsBtn: 'Pages Grid',
      singlePageMode: '1 Page',
      bookSpreadMode: 'Book View',
      zoomInAria: 'Zoom in',
      zoomOutAria: 'Zoom out',
      downloadPdfBtn: 'Download PDF',
      generatingPdf: 'Generating PDF...',
      fullscreenAria: 'Toggle fullscreen',
      closeBtn: 'Close Catalog',
      closeAria: 'Close digital catalog viewer',
      firstPageAria: 'First page (Cover)',
      prevPageAria: 'Previous page',
      nextPageAria: 'Next page',
      lastPageAria: 'Last page (Back Cover)',
      pageWord: 'Page',
      ofWord: 'of',
      coverBadge: 'OFFICIAL COMPETITION EDITION · 2026',
      coverTitle: 'GENERAL RALLY & FIA CATALOG 2026',
      coverSubtitle: 'FIA-homologated safety gear, Appendix J roll cages, chassis, brakes, exhausts and motorsport electronics.',
      coverTagline: 'MONTMELÓ · CIRCUIT DE BARCELONA-CATALUNYA',
      coverStats: [
        { label: 'FIA References', value: '248' },
        { label: 'Tech Chapters', value: '12' },
        { label: 'Vehicles + Universal', value: '13' },
        { label: 'Price List', value: '2026' },
      ],
      coverOpenBtn: 'Open Catalog & Flip Pages',
      brandsFeaturedLabel: 'Official Distributed Brands',
      editorialTag: 'TECHNICAL OVERVIEW · MONTMELÓ 2026',
      editorialTitle: 'Rally Engineering & FIA-Homologated Supply',
      editorialP1: 'Since 2004 beside Circuit de Barcelona-Catalunya, PreparadorsEsportius S.A. sources and validates every competition part under 2026 FIA Appendix J standards and technical bulletins.',
      editorialP2: 'This editorial catalog gathers all 248 official references in our technical warehouse for modern rally cars, promotion cups, FIA historics, and full driver/co-driver safety gear.',
      editorialPillarsTitle: 'Technical Pillars & Workshop Services',
      editorialPillars: [
        {
          title: 'Valid FIA Homologations',
          desc: '8855-2021 seats (10-year validity), 8853-2016 harnesses, Novec 1230 suppression and Appendix J Art. 253 cages.',
        },
        {
          title: 'Stock & 24/48h Dispatch',
          desc: 'Express shipping from Montmeló plus mobile spares support inside the rally service park.',
        },
      ],
      dynoSummaryTitle: 'Synchronized 4WD Dyno Cell (1,200 HP)',
      dynoSummaryDesc: 'Custom Stage 1, 2 & 3 ECU/TCU calibrations with Anti-Lag (ALS), Launch Control and dyno printouts.',
      indexEyebrow: 'TABLE OF CONTENTS · 2026 EDITION',
      indexTitle: 'Catalog Index',
      indexSubtitle: 'Click any chapter or page number to jump directly to that section of the book.',
      coverEntryLabel: 'Official 2026 Front Cover',
      editorialEntryLabel: 'Overview & FIA Guide',
      indexEntryLabel: 'Table of Contents',
      backCoverEntryLabel: 'Back Cover & Contact',
      chapterPrefix: 'Chapter',
      refsWord: 'items',
      pageShort: 'P.',
      runningHeaderRight: 'PREPARADORS ESPORTIUS S.A. · 2026 PRICELIST',
      runningFooterNote: 'Indicative prices excl. VAT · Stock & installation in Montmeló',
      vatExclNote: 'excl. VAT',
      refPrefix: 'REF.',
      backCoverTag: 'TECHNICAL HQ & OFFICIAL DISTRIBUTION',
      backCoverTitle: 'Your Motorsport Engineering Team Trackside',
      backCoverSubtitle: 'FIA homologation consulting, Montmeló workshop installation, rally stage service and 24/48h express dispatch.',
      backCoverAddressLabel: 'Central Workshop & 4WD Dyno',
      backCoverAddress: 'Carrer del Motorsport, Nau 14 · 08160 Montmeló (Barcelona)',
      backCoverHoursLabel: 'Workshop & Parts Hours',
      backCoverHours: 'Mon–Fri: 08:30–13:30 & 15:00–19:30 · Sat: 09:00–13:00',
      backCoverContactLabel: 'Direct Desk & Rally Emergency',
      backCoverPhone: 'Workshop Tel: +34 938 456 789',
      backCoverEmergency: 'Stage Support: +34 670 123 456',
      backCoverEmail: 'contacte@preparadorsesportius.cat',
      backCoverWeb: 'www.preparadorsesportius.cat',
      backCoverCerts: 'FIA 8855-2021 · FIA 8853-2016 · FIA 8865-2015 · Appendix J Art. 253 · ISO 9001',
      backCoverEditionCode: 'DIGITAL EDITION 2026 · REF. PE-CAT-2026',
      backCoverDisclaimer: 'Student academic simulation with no real commercial activity.',
    },
    footer: {
      studentTitle: 'Student Academic Project Notice',
      studentDesc: 'This is a fictional test website built exclusively for academic learning and frontend engineering evaluation (React + Tailwind CSS).',
      viewDeclaration: 'View Academic Declaration',
      brandTagline: 'S.A. · Motorsport & FIA Homologation',
      brandDesc: 'Specialists in FIA-homologated safety gear distribution, Appendix J Art. 253 roll cage fabrication, and 4WD dyno tuning for competition rally cars.',
      badgeIso: 'ISO 9001 TECHNICAL',
      sectionsTitle: 'Site Sections',
      sectionLabels: {
        inici: 'Home',
        cataleg: 'Catalog',
        quisom: 'About Us',
        blog: 'Blog & Bulletins',
        contacte: 'Contact & Workshop',
      },
      officeTitle: 'Office & Support',
      address: 'Carrer del Motorsport 14, 08160 Montmeló (Barcelona)',
      hours: 'Hours: Mon–Fri 08:00 - 19:30 h',
      newsletterTitle: 'FIA Technical Bulletins',
      newsletterDesc: 'Receive instant alerts on homologation updates, seat expiration dates, and rally regulation changes.',
      newsletterPlaceholder: 'your-email@team.cat',
      newsletterBtn: 'Subscribe to Tech Bulletins',
      newsletterSending: 'Sending...',
      newsletterSuccessPrefix: '✓ Subscribed! Ref:',
      newsletterDownloadPdf: 'Download Receipt PDF',
      newsletterGeneratingPdf: 'Generating PDF...',
      newsletterErrorDefault: 'Could not complete subscription. Please try again.',
      newsletterErrorConnection: 'Connection error while subscribing.',
      legalNotice: 'Legal Notice (Fictional)',
      privacyPolicy: 'Privacy Policy',
      cookiePolicy: 'Cookie Policy',
      studentNotice: 'Student Notice',
      copyright: '© 2026 PreparadorsEsportius S.A. — Demo site for student academic project.',
    },
    cookieBanner: {
      ariaLabel: 'Cookie consent notice',
      title: 'Cookie Consent Notice',
      descBefore: 'This website uses technical cookies and local storage to preserve your quote cart and language preferences. You can accept or review our',
      policyLink: 'Cookie Policy',
      rejectBtn: 'Reject',
      essentialBtn: 'Essential only',
      acceptBtn: 'Accept cookies',
    },
    legalModals: {
      closeAria: 'Close',
      closeBtn: 'Got it, close',
      estudiantil: {
        title: 'Student Academic Project Declaration',
        boxTitle: 'Strictly Academic Use Notice',
        boxBody: 'This website is a practical student exercise developed for frontend web engineering training with React and Tailwind CSS.',
        pBeforeBrand: '',
        pAfterBrand: 'is a fictional brand created solely to simulate a corporate motorsport e-commerce and FIA-homologated parts portal.',
        bullets: [
          'No real monetary transactions or binding orders are processed.',
          'Prices, SKUs, and spec sheets are illustrative based on public motorsport regulations.',
          'No personal data is collected or sold to third parties for advertising.',
          'References to FIA, RFEDA, or FCA are purely contextual for educational simulation.',
        ],
      },
      avisLegal: {
        title: 'Fictional Legal Notice (Academic Environment)',
        p1: 'In accordance with information society regulations (LSSI), this web portal is an educational demonstration.',
        companyLabel: 'Company Name:',
        companyValue: 'PreparadorsEsportius S.A. (Fictional)',
        nifLabel: 'Tax ID / CIF:',
        nifValue: 'A-08998877 (Academic sample)',
        addressLabel: 'Registered Office:',
        addressValue: 'Carrer del Motorsport 14, 08160 Montmeló (Barcelona)',
        contactLabel: 'Contact:',
        p2: 'Design and code belong to the student author for training purposes.',
      },
      privacitat: {
        title: 'Fictional Privacy Policy',
        p1: 'In compliance with EU GDPR 2016/679:',
        p2: 'Information entered in contact forms and quote tools is processed as a functional demonstration and is not stored in commercial sales databases.',
        p3: 'You may exercise any access, rectification, or erasure request via our contact form.',
      },
      cookies: {
        title: 'Cookie Policy',
        p1: 'This website uses strictly necessary technical cookies and browser LocalStorage to preserve your quote cart and UI preferences.',
        p2: 'No third-party tracking or behavioral advertising cookies are used. You can clear browser storage at any time.',
      },
    },
    termsModal: {
      title: 'Terms of Use',
      closeAria: 'Close terms of use',
      closeBtn: 'Got it, close',
      introBeforeBrand: 'is an online store and technical platform owned by',
      introMid: 'Tax ID:',
      introAfter: '(Registered in the Barcelona Mercantile Registry, headquartered at Carrer del Motorsport, Nau 14, Polígon Industrial Circuit de Catalunya, 08160 Montmeló), dedicated to selling FIA-homologated and competition accessories, exhaust systems, and rally parts. Our goal is to deliver top-tier motorsport equipment from leading manufacturers.',
      paymentTitle: 'Payment Methods',
      paymentItems: [
        'Bank transfer.',
        'Cash deposit at any BBVA branch.',
        'Bizum.',
        'Installment financing over 3, 6, or 12 months.',
        'Cash on Delivery (30% advance deposit required).',
        'Secure PayPal checkout (www.paypal.es).',
        'Credit/Debit cards: VISA, MASTERCARD...',
      ],
      howToOrderTitle: 'How do I place an order?',
      howToOrderSteps: [
        'Select your product(s).',
        'Add items to the quote/shopping cart.',
        'Confirm items and quantities.',
        'Choose shipping method.',
        'Choose payment method.',
        'Confirm all details and accept terms.',
        'Complete checkout and receive confirmation by email.',
      ],
      howToOrderHelp: 'If you have any questions at any step, contact us by email or through our Contact form.',
      conditionsTitle: 'General Terms & Conditions',
      promo1: '* Promo code B.FRIDAY applies only to orders over €200, cannot be applied retroactively, and grants a single €20 discount per order.',
      promo2: '* Temporary free-shipping promotions apply exclusively to mainland deliveries.',
      clauses: [
        '1- All item prices include VAT and are updated regularly (at least every 24h) based on manufacturer pricing, freight, and demand.',
        '2- Bodywork and composite panels are supplied unpainted.',
        '3- Placing an order confirms full understanding of the item specifications.',
        '4- Items priced at €0 or €999,999 require prior consultation to quote per vehicle model.',
        '5.1- PayPal processing fees (3.5% of order value) are borne by the buyer upon cancellation or return.',
        '6.1- PayPal refund fees (3.5% of order value) on cancelled orders are borne by the buyer.',
        '7- Returns: Items must be unused and in original packaging, shipped by private courier with receipt confirmation to our Montmeló workshop within 14 calendar days. Defective or wrong items must be reported within 48 hours with photos and engraved SKU before any installation. No returns accepted based on exhaust sound level, and workshop labor is never reimbursed.',
        '8- Unless stated, trims, grilles, or vehicles shown in photos are not included.',
        '9- Imported or backordered parts may experience extended lead times without delay compensation.',
        '10- Product appearance may vary slightly due to manufacturer updates.',
        '11- Parts not explicitly marked road/MOT legal are for competition use only. Street-legal modifications since 14/01/2013 require a conformity report (not included).',
        '12- Refused deliveries forfeit any COD deposit or incur return shipping plus a 30% handling penalty.',
        '13- Courier COD surcharges are paid by the buyer.',
        '14- Post-2005 vehicles may require cutting/adapting OEM exhaust sections or brackets; email underside photos to contacte@preparadorsesportius.cat beforehand.',
        '15- Warranties: Manufacturer warranty (1–2 years) subject to engraved codes, photos, and factory inspection. Excludes misuse, race crashes, and fitting costs.',
        '16- Sport exhausts and friction/suspension parts require 2–3 weeks of thermal bedding-in to reach final sound/behavior.',
        '17- Shipments to Ceuta, Melilla, Canary Islands & outside Spain: customs borne by buyer, manual freight quote, and VAT deducted manually for non-EU territories.',
        '18- Transit damage must be reported by email and to the carrier within 24 hours with photos, without fitting or altering the item.',
        '19- Fitting/removal labor, vehicle downtime, or workshop fees are never covered.',
        '20- Custom/bespoke orders requiring vehicle specs (Appendix J cages, custom ECU maps) carry a 50% cancellation fee and are non-returnable.',
        '21- All website prices valid except typographical errors.',
        '22- Oversized (>1 × 0.5 × 0.5 m) or heavy (>30 kg) shipments may not qualify for COD and require custom shipping quotes.',
        '23- We reserve the right to cancel orders for objective reasons (discontinued items, stockouts, missing car info) with a 100% refund.',
        '24- Governing Law & Jurisdiction: Spanish law and the Courts of Barcelona.',
        '25- Severability: Invalidity of any single clause does not invalidate the remaining terms.',
        '26- Privacy and confidentiality are governed by our mandatory Privacy & Confidentiality Policy.',
      ],
      contactTitle: 'Contact',
      contactIntro: 'For any questions or inquiries, reach PreparadorsEsportius S.A. via:',
      contactBullets: [
        'Email: contacte@preparadorsesportius.cat',
        'Through the Contact page form on our website',
        'Phone: +34 938 456 789 (Race Emergency: +34 670 123 456)',
      ],
      contactOutro: 'Send us any suggestions—we are always happy to improve our service!',
    },
    privacyModal: {
      title: 'Confidentiality & Cookie Policy',
      closeAria: 'Close privacy and confidentiality',
      closeBtn: 'Got it, close',
      introBold: 'Visitor notice regarding data records and consent for automated personal data processing:',
      introText1: 'regarding personal data provided in forms on www.preparadorsesportius.cat (online store owned by PreparadorsEsportius S.A., Tax ID A-08998877, Barcelona Mercantile Registry, Carrer del Motorsport, Nau 14, Polígon Industrial Circuit de Catalunya, 08160 Montmeló), we comply with EU Regulation 2016/679 (GDPR) and applicable data protection laws,',
      introText2: 'informing users that submitted details are processed solely upon acceptance of these terms.',
      whoTitle: 'Who is the Data Controller?',
      whoBody: 'www.preparadorsesportius.cat (online store and motorsport workshop owned by PreparadorsEsportius S.A., Tax ID: A-08998877, Montmeló, Barcelona).',
      purposeTitle: 'Why do we process your personal data?',
      purposeBody: 'PreparadorsEsportius S.A. processes your data for invoicing, shipping and delivery, technical services, 4x4 dyno ECU remaps or homologations, order reservations, availability alerts, payments, and claims handling.',
      rightsTitle: 'What are your rights and how can you exercise them?',
      rightsBold: 'Rights of access, rectification, erasure, portability, restriction, and objection:',
      rightsBody1: 'you may exercise your rights by emailing contacte@preparadorsesportius.cat with a copy of a valid ID document.',
      rightsBody2: 'PreparadorsEsportius S.A. commits to strict confidentiality and will never share data with third parties without prior consent.',
      retentionTitle: 'How long do we retain your data?',
      retentionP1: 'For the duration of our contractual/commercial relationship, until erasure is requested, and for statutory legal retention periods.',
      securityBold: 'Security:',
      securityText: 'PreparadorsEsportius S.A. applies technical safeguards compliant with GDPR to prevent unauthorized access or loss. Users remain responsible for safeguarding their own access credentials.',
      truthBold: 'Data accuracy:',
      truthText: 'clients are responsible for providing accurate and up-to-date information.',
      legitimationTitle: 'Legal Basis & Retention',
      legitimationBody: 'Processing is based on user consent given by accepting these Conditions and the Terms of Use at www.preparadorsesportius.cat.',
      cookiesTitle: 'Cookie Policy',
      cookiesIntro: 'This website uses first-party and third-party cookies for navigation and analytics:',
      ownCookiesTitle: 'Essential first-party cookies',
      thirdCookiesTitle: 'Third-party cookies',
      tableHeaders: { cookie: 'COOKIE', purpose: 'PURPOSE', duration: 'DURATION', domain: 'DOMAIN' },
      ownCookiesRows: [
        { name: 'OsCsid', purpose: 'Session identifier required to browse the website.', duration: 'Session' },
        { name: 'CookiesDirective', purpose: 'Stores cookie consent preference and timestamp.', duration: 'Permanent' },
      ],
      thirdCookiesRows: [
        { name: '_utma (1)', purpose: 'analytics.js (Universal Analytics) cookie used to distinguish visitors.', duration: 'Persistent' },
        { name: '_utmz (1)', purpose: 'analytics.js cookie identifying visit traffic source.', duration: 'Persistent' },
        { name: '_utmb (1)', purpose: 'analytics.js cookie managing user sessions.', duration: 'Persistent' },
        { name: '_utmt (1)', purpose: 'analytics.js cookie throttling request rate.', duration: 'Persistent' },
        { name: '_utmc (1)', purpose: 'analytics.js cookie operating alongside _utmb.', duration: 'Persistent' },
        { name: '__zlcmid (2)', purpose: 'User identifier used to keep a support chat session open.', duration: 'Persistent' },
      ],
      note1Bold: '(1) Google Analytics Cookies:',
      note1Text: 'track website traffic (visits, duration, referral source, approximate location). Check Google Privacy settings to disable them.',
      note2Bold: '(2) Zopim Cookies:',
      note2TextBefore: 'used for live chat support. More details at',
      note2TextAfter: '(we are not responsible for third-party website content).',
      note3Bold: '(3) AddThis Cookies:',
      note3TextBefore: 'used for social sharing. More details at',
      note3TextAfter: '.',
      note4Bold: '(4) Twitter Cookies:',
      note4TextBefore: 'used for Twitter/X sharing. More details at',
      note4TextAfter: '.',
      browserIntro: 'You can restrict, block, or delete cookies through your browser settings:',
      browserLinks: [
        { prefix: 'More information for Explorer / Edge', linkText: 'click here', href: 'https://support.microsoft.com/en-us/windows/manage-cookies-in-microsoft-edge-view-allow-block-delete-and-use-168dab11-0753-043d-7c16-ede5947fc64d' },
        { prefix: 'More information for Firefox', linkText: 'click here', href: 'https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop' },
        { prefix: 'More information for Opera', linkText: 'click here', href: 'https://help.opera.com/en/latest/web-preferences/#cookies' },
        { prefix: 'More information for Google Chrome', linkText: 'click here', href: 'https://support.google.com/chrome/answer/95647?hl=en' },
        { prefix: 'More information for Safari', linkText: 'click here', href: 'https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac' },
      ],
    },
  },
};
