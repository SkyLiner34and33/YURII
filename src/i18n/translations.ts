import { Language, TranslationContent } from './types';

export const SUPPORTED_LANGUAGES: readonly Language[] = ['it', 'ua', 'en', 'ru'] as const;

export const LANGUAGE_LABELS: Record<Language, string> = {
  it: 'IT',
  ua: 'UA',
  en: 'EN',
  ru: 'RU',
};

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  it: {
    htmlLang: 'it',
    meta: {
      brandSubtitle: 'Consulenza Internazionale',
      skipToContent: 'Vai al contenuto principale',
      closeLabel: 'Chiudi',
      openMenuLabel: 'Apri menu di navigazione',
      closeMenuLabel: 'Chiudi menu di navigazione',
    },
    nav: {
      services: 'Servizi',
      about: 'Chi Sono',
      howItWorks: 'Come Funziona',
      faq: 'FAQ',
      contacts: 'Contatti',
      bookCta: 'Prenota',
      languageSelectorLabel: 'Seleziona lingua',
    },
    mobileDock: {
      whatsapp: 'WhatsApp',
      book: 'Prenota (40 €)',
    },
    hero: {
      eyebrow: 'Italia & Ucraina • Assistenza in 4 lingue (IT, UA, EN, RU)',
      headline: 'Burocrazia tra Italia e Ucraina, finalmente semplice e chiara.',
      subheadline:
        'Assistenza amministrativa, fiscale, linguistica e legale su misura. Ti affianco passo dopo passo su appuntamento nel mio studio a Brescia oppure comodamente online tramite Zoom e Google Meet.',
      primaryCta: 'Prenota consulenza (30 min — 40 €)',
      secondaryCta: 'Scrivimi su WhatsApp',
      formatStudio: 'Studio Via Malta 12, Brescia',
      formatZoom: 'Online su Zoom',
      formatMeet: 'Online su Google Meet',
      portraitCaptionPill: 'In Studio a Brescia • Zoom • Google Meet',
      portraitAlt: 'Viktoriya Kokolska — Consulenza Internazionale a Brescia',
    },
    quickSelector: {
      title: 'Come posso aiutarti oggi?',
      subtitle: 'Seleziona un’area per consultare subito le pratiche disponibili',
    },
    trust: [
      {
        value: '5+ Anni',
        label: "Esperienza nell'assistenza amministrativa internazionale",
      },
      {
        value: '3 Lauree',
        label: 'Giurisprudenza & Relazioni Economiche (UA) + Scienze Linguistiche (IT)',
      },
      {
        value: '4 Lingue',
        label: 'Italiano, Ucraino, Inglese e Russo',
      },
      {
        value: 'In Studio & Online',
        label: 'Brescia (Metro Bresciadue), Zoom e Google Meet',
      },
    ],
    services: {
      kicker: 'Aree di competenza',
      heading: 'Servizi di consulenza su misura',
      subheading:
        'Dalla dichiarazione dei redditi alle pratiche con l’Ucraina, ogni procedura viene seguita con chiarezza normativa e attenzione personale.',
      allTab: 'Tutti i servizi',
      whatsappAction: 'Richiedi assistenza su WhatsApp',
      bookAction: 'Prenota consulenza',
      whatsappPrefillPrefix: 'Buongiorno Viktoriya, vorrei informazioni sulla categoria:',
      categories: [
        {
          id: 'linguistic',
          shortLabel: 'Lingue & Ucraina',
          title: "Servizi linguistici, titoli di studio e pratiche con l'Ucraina",
          summary:
            'Ponte diretto tra Italia e Ucraina per titoli di studio, certificati, traduzioni e coordinamento documentale.',
          items: [
            'Riconoscimento ed equipollenza di diplomi e titoli di studio esteri',
            'Traduzioni, Apostille e Legalizzazione',
            'Accompagnamento e assistenza come interprete',
            "Reperimento di certificati e documenti dall'Ucraina",
            'Assistenza e coordinamento di pratiche legali in Ucraina',
          ],
        },
        {
          id: 'fiscal',
          shortLabel: 'Fisco & Tributi',
          title: 'Assistenza fiscale e tributaria',
          summary:
            'Adempimenti fiscali annuali, agevolazioni e supporto dedicato nei rapporti con l’Agenzia delle Entrate.',
          items: [
            'Dichiarazione dei redditi Modello 730 e Modello Redditi ex Unico',
            'Elaborazione ISEE e calcolo IMU',
            'Calcolo e compilazione modelli F24',
            'Modelli RED e ICRIC',
            'Assistenza su cartelle esattoriali e pratiche Agenzia delle Entrate',
          ],
        },
        {
          id: 'property',
          shortLabel: 'Affitti & Immobili',
          title: 'Locazioni, immobili e successioni',
          summary:
            'Gestione precisa dei contratti di locazione, documentazione catastale e adempimenti successori.',
          items: [
            "Registrazione, rinnovo, proroga e risoluzione di contratti d'affitto",
            'Visure catastali',
            'Pratiche di successione',
          ],
        },
        {
          id: 'work',
          shortLabel: 'Lavoro & Famiglia',
          title: 'Lavoro, sostegno al reddito, famiglia e bonus',
          summary:
            'Tutela del reddito e accesso guidato ai sostegni pubblici per lavoratori, neogenitori e nuclei familiari.',
          items: [
            'Domande di disoccupazione NASpI',
            'Registrazione sulla piattaforma SIISL, compilazione PAD e DID',
            'Assegno Unico e Universale',
            'Bonus nuovi nati, indennità di maternità e congedo parentale',
          ],
        },
        {
          id: 'pension',
          shortLabel: 'Pensioni & 104',
          title: 'Previdenza, pensioni e invalidità',
          summary:
            'Verifica della posizione contributiva, domande pensionistiche e pratiche di tutela socio-sanitaria.',
          items: [
            'Pratiche per la pensione',
            'Estratto conto contributivo ed estratto conto certificativo',
            'Domande di invalidità civile e indennità di accompagnamento',
            'Benefici Legge 104 e riconoscimento di disabilità, sordità e cecità',
          ],
        },
        {
          id: 'immigration',
          shortLabel: 'Immigrazione',
          title: 'Immigrazione e cittadinanza',
          summary:
            'Assistenza completa per titoli di soggiorno e percorsi di acquisizione della cittadinanza italiana.',
          items: [
            'Rilascio e rinnovo del Permesso di soggiorno',
            'Permesso di soggiorno UE per soggiornanti di lungo periodo e Carta di soggiorno',
            'Pratiche per la richiesta di Cittadinanza italiana',
          ],
        },
      ],
    },
    about: {
      kicker: 'Profilo professionale',
      heading: 'Chi Sono — Viktoriya Kokolska',
      portraitAlt: 'Viktoriya Kokolska alla scrivania del proprio studio a Brescia',
      paragraphs: [
        "Sono una professionista con cinque anni di esperienza nell'assistenza amministrativa e nella consulenza internazionale tra Italia e Ucraina. Il mio profilo si fonda su un percorso accademico multidisciplinare svolto in entrambi i Paesi, che comprende le lauree in Relazioni Economiche Internazionali e in Giurisprudenza conseguite in Ucraina, affiancate dalla laurea in Scienze Linguistiche in Italia, con indirizzo in lingua italiana e inglese.",
        'Grazie a questa formazione e alla pratica quotidiana sul campo, rappresento un punto di riferimento qualificato per chi necessita di orientarsi con sicurezza tra le procedure istituzionali, burocratiche e documentali italiane e ucraine. Il mio approccio integra rigore giuridico, padronanza linguistica e una conoscenza diretta degli ordinamenti di entrambi i Paesi.',
        'Precisione, riservatezza e aggiornamento normativo costante definiscono il mio metodo di lavoro, garantendo un affiancamento trasparente, concreto e affidabile.',
      ],
      highlights: [
        'Rigore Giuridico',
        'Padronanza in 4 Lingue',
        'Riservatezza & Precisione',
      ],
    },
    howItWorks: {
      kicker: 'Metodo di lavoro',
      heading: 'Come funziona la consulenza',
      subheading:
        'Un percorso ordinato in tre passaggi per affrontare ogni pratica con tempi certi e zero sorprese.',
      steps: [
        {
          number: '01',
          title: 'Scegli giorno, ora e modalità',
          description:
            "Prenota lo slot di 30 minuti nel calendario qui sotto indicando se preferisci l'incontro in studio a Brescia oppure online (Zoom o Google Meet).",
        },
        {
          number: '02',
          title: 'Conferma con pagamento anticipato',
          description:
            'La consulenza ha un costo di 40 €. Subito dopo la prenotazione, invia un messaggio su WhatsApp o Viber per ricevere i dati di pagamento (Bonifico, Satispay o PayPal) e confermare definitivamente lo slot.',
        },
        {
          number: '03',
          title: 'Analisi e gestione chiara',
          description:
            'Durante l’incontro valutiamo la tua pratica senza burocratese e definiamo i passi concreti e i documenti necessari fino al risultato.',
        },
      ],
      studioBannerTag: 'Lo Studio a Brescia & Consulenze Online',
      studioBannerTitle: 'Accoglienza riservata a Brescia Due, o ovunque tu sia in videochiamata',
      studioBannerCaption:
        'Un ambiente riservato e accogliente nel cuore di Brescia Due — oppure comodamente in videochiamata ovunque tu sia.',
      studioPhotoAlt: 'Interno dello studio di Viktoriya Kokolska in Via Malta 12 a Brescia',
    },
    booking: {
      kicker: 'Appuntamento individuale',
      heading: 'Prenota la tua consulenza',
      subheading:
        'Seleziona giorno e fascia oraria direttamente dal calendario. Ricevo esclusivamente su appuntamento in studio e online.',
      pricingTitle: 'Consulenza Individuale',
      priceValue: '40 €',
      durationLabel: '30 minuti',
      modesLabel: 'Modalità disponibili',
      modesValue: 'In Studio (Brescia) • Zoom • Google Meet',
      paymentNotice:
        'Prenotazione confermata a seguito del pagamento anticipato (Bonifico Bancario, Satispay o PayPal).',
      reschedulePolicy: "Spostamento gratuito fino a 24 ore prima dell'appuntamento.",
      contactsHeading: 'Contatti diretti & conferma pagamento',
      unifiedContactTitle: 'Telefono, WhatsApp & Viber',
      unifiedContactSub: 'Un unico numero per chiamate, messaggi e invio ricevuta',
      callLabel: 'Chiama',
      whatsappLabel: 'WhatsApp',
      whatsappSub: 'Canale più rapido / Invio ricevuta',
      viberLabel: 'Viber',
      viberSub: 'Messaggi e invio documenti',
      copyNumber: 'Copia numero',
      copyEmail: 'Copia email',
      copiedFeedback: 'Copiato!',
      emailLabel: 'Email',
      emailSub: 'Documentazione e richieste formali',
      calendlyFallback: 'Apri Calendly a schermo intero',
      calendlyTitle: 'Calendario prenotazioni Viktoriya Kokolska',
      calendlyLoading: 'Caricamento calendario disponibilità...',
    },
    faq: {
      kicker: 'Domande frequenti',
      heading: 'Chiarimenti prima di prenotare',
      subheading:
        'Risposte rapide su costi, modalità online, invio documenti e gestione degli appuntamenti.',
      items: [
        {
          id: 'cost-confirm',
          question: 'Quanto costa la consulenza e come si conferma la prenotazione?',
          answer:
            'La consulenza individuale dura 30 minuti e ha un costo di 40 €. Dopo aver scelto giorno e ora sul calendario, scrivi su WhatsApp o Viber per ricevere i dati di pagamento — Bonifico, Satispay o PayPal — e confermare lo slot.',
        },
        {
          id: 'online-meetings',
          question: 'Come funzionano le consulenze online su Zoom o Google Meet?',
          answer:
            'Direttamente durante la prenotazione su Calendly puoi selezionare Zoom o Google Meet: il link per la videochiamata verrà generato automaticamente e inviato alla tua email.',
        },
        {
          id: 'reschedule',
          question: "Posso spostare l'appuntamento in caso di imprevisto?",
          answer:
            "Sì, è possibile riprogrammare gratuitamente la consulenza avvisando almeno 24 ore prima dell'orario prenotato.",
        },
        {
          id: 'walk-in',
          question: 'Posso passare in ufficio senza appuntamento?',
          answer:
            'Per dedicare ad ogni pratica la massima attenzione e riservatezza, ricevo esclusivamente su appuntamento.',
        },
        {
          id: 'documents',
          question:
            "Come funziona l'invio dei documenti per traduzioni, apostille o pratiche dall'Ucraina?",
          answer:
            'Puoi inviare scansioni o foto nitide via WhatsApp, Viber o email per una valutazione preliminare; per eventuali originali concordiamo la consegna in studio o la spedizione.',
        },
        {
          id: 'languages',
          question: 'In quali lingue posso comunicare?',
          answer: 'Italiano, Ucraino, Inglese e Russo.',
        },
      ],
    },
    location: {
      kicker: 'Dove siamo',
      heading: 'Lo studio a Brescia',
      addressLabel: 'Indirizzo',
      addressValue: 'Via Malta, 12, 25124 Brescia (BS), Italia',
      landmarkNote: 'A 3 minuti a piedi dalla fermata Metro Bresciadue e Parco Tarello',
      hoursLabel: 'Ricevimento',
      hoursValue: 'Ricevo esclusivamente su appuntamento',
      directContactsLabel: 'Contatti diretti',
      openMapsCta: 'Apri in Google Maps',
      entranceCaption:
        "L'ingresso dello studio sotto il porticato di Via Malta 12 (a 3 min a piedi da Metro Bresciadue)",
      entranceAlt: 'Ingresso dello studio sotto il porticato di Via Malta 12 a Brescia',
      mapTitle: 'Mappa di Via Malta 12, 25124 Brescia BS, Italia',
    },
    footer: {
      tagline:
        'Consulenza amministrativa, fiscale, linguistica e documentale tra Italia e Ucraina. In studio a Brescia e online su Zoom e Google Meet.',
      quickLinksTitle: 'Navigazione',
      contactsTitle: 'Contatti diretti',
      legalEntityLine:
        'Viktoriya Kokolska — Consulenza Internazionale | Sede: Via Malta, 12 – 25124 Brescia (BS), Italia',
      vatPlaceholder: 'P.IVA: [In attivazione – 2027]',
      pecPlaceholder: 'PEC: [In attivazione – 2027]',
      privacyPolicy: 'Privacy Policy',
      cookiePolicy: 'Cookie Policy',
      copyright:
        '© 2026 Viktoriya Kokolska — Consulenza Internazionale. Tutti i diritti riservati.',
    },
    legal: {
      privacyTitle: 'Informativa sulla Privacy (GDPR)',
      cookieTitle: 'Cookie Policy',
      lastUpdated: 'Ultimo aggiornamento: 2026',
      privacySections: [
        {
          heading: '1. Titolare del trattamento',
          body: 'Il Titolare del trattamento dei dati personali è Viktoriya Kokolska — Consulenza Internazionale, con sede in Via Malta, 12 – 25124 Brescia (BS), Italia. Contatti: +39 338 811 8305 (Telefono, WhatsApp, Viber) — Email: cafunsicmalta@gmail.com.',
        },
        {
          heading: '2. Tipologia di dati trattati e finalità',
          body: 'I dati anagrafici, di contatto e documentali forniti volontariamente dall’interessato via Calendly, WhatsApp, Viber o email sono trattati esclusivamente per gestire la prenotazione della consulenza, rispondere alle richieste di assistenza e svolgere gli adempimenti amministrativi richiesti.',
        },
        {
          heading: '3. Servizi di terze parti integrati',
          body: 'Per agevolare la prenotazione e l’orientamento geografico, questo sito integra widget e collegamenti di terze parti: Calendly (gestione calendario appuntamenti), Google Maps (mappa della sede) e collegamenti diretti a WhatsApp e Viber. Tali fornitori trattano i dati in conformità alle rispettive informative privacy.',
        },
        {
          heading: '4. Diritti dell’interessato (Reg. UE 2016/679)',
          body: 'In qualsiasi momento è possibile esercitare i diritti di accesso, rettifica, cancellazione, limitazione e opposizione al trattamento scrivendo a cafunsicmalta@gmail.com.',
        },
      ],
      cookieSections: [
        {
          heading: '1. Cookie tecnici essenziali',
          body: 'Questo sito utilizza esclusivamente strumenti tecnici locali (come la memorizzazione della lingua selezionata nel browser) necessari a garantire una navigazione corretta e priva di tracciamento pubblicitario.',
        },
        {
          heading: '2. Widget esterni (Calendly e Google Maps)',
          body: 'Le sezioni contenenti il calendario interattivo di Calendly e la mappa di Google Maps possono impostare cookie tecnici o funzionali gestiti direttamente dai rispettivi fornitori terzi per erogare il servizio di prenotazione e visualizzazione cartografica.',
        },
        {
          heading: '3. Gestione delle preferenze',
          body: 'L’utente può gestire o disabilitare i cookie in qualsiasi momento tramite le impostazioni del proprio browser oppure utilizzare i link diretti esterni (Calendly, Google Maps, WhatsApp, Viber) presenti nella pagina.',
        },
      ],
    },
  },

  ua: {
    htmlLang: 'uk',
    meta: {
      brandSubtitle: 'Міжнародний консалтинг',
      skipToContent: 'Перейти до основного змісту',
      closeLabel: 'Закрити',
      openMenuLabel: 'Відкрити меню навігації',
      closeMenuLabel: 'Закрити меню навігації',
    },
    nav: {
      services: 'Послуги',
      about: 'Про мене',
      howItWorks: 'Як це працює',
      faq: 'Часті питання',
      contacts: 'Контакти',
      bookCta: 'Записатися',
      languageSelectorLabel: 'Оберіть мову',
    },
    mobileDock: {
      whatsapp: 'WhatsApp',
      book: 'Запис (40 €)',
    },
    hero: {
      eyebrow: 'Італія та Україна • Підтримка 4 мовами (IT, UA, EN, RU)',
      headline: 'Бюрократія між Італією та Україною — нарешті просто і зрозуміло.',
      subheadline:
        'Індивідуальний адміністративний, податковий, мовний та правовий супровід. Працюю з вами крок за кроком за попереднім записом в офісі у Брешії або зручно онлайн через Zoom та Google Meet.',
      primaryCta: 'Записатися на консультацію (30 хв — 40 €)',
      secondaryCta: 'Написати у WhatsApp',
      formatStudio: 'Офіс Via Malta 12, Брешія',
      formatZoom: 'Онлайн у Zoom',
      formatMeet: 'Онлайн у Google Meet',
      portraitCaptionPill: 'В офісі у Брешії • Zoom • Google Meet',
      portraitAlt: 'Вікторія Кокольська — Міжнародний консалтинг у Брешії',
    },
    quickSelector: {
      title: 'Чим я можу допомогти вам сьогодні?',
      subtitle: 'Оберіть напрям, щоб одразу переглянути перелік доступних послуг',
    },
    trust: [
      {
        value: '5+ років',
        label: 'Досвіду в міжнародному адміністративному супроводі',
      },
      {
        value: '3 дипломи',
        label: 'Правознавство та Міжнародні економічні відносини (UA) + Лінгвістика (IT)',
      },
      {
        value: '4 мови',
        label: 'Італійська, українська, англійська та російська',
      },
      {
        value: 'Офіс і Онлайн',
        label: 'Брешія (метро Bresciadue), Zoom та Google Meet',
      },
    ],
    services: {
      kicker: 'Напрями роботи',
      heading: 'Індивідуальні консультаційні послуги',
      subheading:
        'Від податкових декларацій в Італії до витребування документів з України — кожну справу супроводжую з юридичною точністю та людяним підходом.',
      allTab: 'Усі послуги',
      whatsappAction: 'Запитати у WhatsApp',
      bookAction: 'Записатися на консультацію',
      whatsappPrefillPrefix: 'Добрий день, Вікторіє! Мене цікавить консультація за напрямом:',
      categories: [
        {
          id: 'linguistic',
          shortLabel: 'Мови та Україна',
          title: 'Мовні послуги, дипломи та документи з України',
          summary:
            'Надійний міст між Італією та Україною у питаннях дипломів, перекладів, апостилю та документів.',
          items: [
            'Визнання та підтвердження іноземних дипломів і документів про освіту (Riconoscimento ed equipollenza)',
            'Переклади, апостиль та легалізація документів (Traduzioni, Apostille e Legalizzazione)',
            'Супровід та послуги усного перекладача в установах (Interprete)',
            'Витребування свідоцтв, довідок та дублікатів документів з України',
            'Допомога та координація юридичних процедур в Україні',
          ],
        },
        {
          id: 'fiscal',
          shortLabel: 'Податки та Фіскал',
          title: 'Податкова та фіскальна допомога',
          summary:
            'Річні податкові декларації, соціальні розрахунки та супровід у питаннях із податковою службою Італії.',
          items: [
            'Податкова декларація (Modello 730 та Modello Redditi ex Unico)',
            'Оформлення показника доходу (ISEE) та розрахунок податку на нерухомість (IMU)',
            'Розрахунок та заповнення платіжних форм (Modelli F24)',
            'Щорічні декларації пенсіонерів та отримувачів виплат (Modelli RED та ICRIC)',
            'Допомога з податковими повідомленнями та справами у податковій (Agenzia delle Entrate)',
          ],
        },
        {
          id: 'property',
          shortLabel: 'Оренда та Майно',
          title: 'Оренда, нерухомість та спадщина',
          summary:
            'Точне оформлення договорів оренди житла, кадастрових витягів та спадкових справ.',
          items: [
            "Реєстрація, поновлення, продовження та розірвання договорів оренди (Contratti d'affitto)",
            'Кадастрові витяги на нерухомість (Visure catastali)',
            'Оформлення справ про спадщину (Pratiche di successione)',
          ],
        },
        {
          id: 'work',
          shortLabel: 'Робота та Сім’я',
          title: 'Робота, підтримка доходу, сім’я та бонуси',
          summary:
            'Допомога по безробіттю та оформлення державних виплат для працівників, батьків і сімей з дітьми.',
          items: [
            'Подання заяв на допомогу по безробіттю (NASpI)',
            'Реєстрація на платформі зайнятості (SIISL), оформлення PAD та DID',
            'Єдина щомісячна допомога на дітей (Assegno Unico e Universale)',
            'Бонус при народженні дитини, декретні виплати та відпустка по догляду за дитиною',
          ],
        },
        {
          id: 'pension',
          shortLabel: 'Пенсії та 104',
          title: 'Пенсійне забезпечення та інвалідність',
          summary:
            'Перевірка страхового стажу, оформлення пенсійних справ та соціальних пільг в Італії.',
          items: [
            'Оформлення документів для призначення пенсії (Pratiche per la pensione)',
            'Витяг про сплачені внески та сертифікований стаж (Estratto conto contributivo e certificativo)',
            'Заяви на цивільну інвалідність та допомогу по догляду (Invalidità civile e accompagnamento)',
            'Пільги за Законом 104 (Legge 104) та визнання інвалідності, порушень слуху або зору',
          ],
        },
        {
          id: 'immigration',
          shortLabel: 'Імміграція',
          title: 'Імміграція та громадянство',
          summary:
            'Повний супровід отримання й продовження посвідок на проживання та подання на громадянство Італії.',
          items: [
            'Отримання та продовження посвідки на проживання (Permesso di soggiorno)',
            'Довгострокова посвідка на проживання ЄС та карта резидента (Permesso UE lungo periodo / Carta di soggiorno)',
            'Підготовка та супровід запиту на громадянство Італії (Cittadinanza italiana)',
          ],
        },
      ],
    },
    about: {
      kicker: 'Професійний профіль',
      heading: 'Про мене — Вікторія Кокольська',
      portraitAlt: 'Вікторія Кокольська за робочим столом в офісі у Брешії',
      paragraphs: [
        'Я — фахівчиня із п’ятирічним досвідом у сфері адміністративної підтримки та міжнародного консалтингу між Італією та Україною. Моя експертиза базується на міждисциплінарній академічній освіті в обох країнах: дипломах із «Міжнародних економічних відносин» та «Правознавства», здобутих в Україні, а також дипломі з «Лінгвістичних наук» (італійська та англійська мови) в Італії.',
        'Завдяки цій підготовці та щоденній практиці я є надійним орієнтиром для тих, кому потрібно впевнено розібратися в державних, бюрократичних і документальних процедурах Італії та України. Мій підхід поєднує юридичну точність, вільне володіння мовами та практичне знання правових систем обох держав.',
        'Уважність до деталей, конфіденційність і постійне оновлення знань законодавства визначають мій стиль роботи — прозорий, конкретний та орієнтований на результат.',
      ],
      highlights: [
        'Юридична точність',
        'Володіння 4 мовами',
        'Конфіденційність і відповідальність',
      ],
    },
    howItWorks: {
      kicker: 'Порядок роботи',
      heading: 'Як проходить консультація',
      subheading:
        'Зрозумілий процес у три кроки, щоб вирішити ваше питання спокійно та без зайвої плутанини.',
      steps: [
        {
          number: '01',
          title: 'Оберіть дату, час і формат',
          description:
            'Забронюйте 30-хвилинний слот у календарі нижче, вказавши зручний формат: особисто в офісі у Брешії або онлайн (Zoom чи Google Meet).',
        },
        {
          number: '02',
          title: 'Підтвердіть запис передплатою',
          description:
            'Вартість консультації — 40 €. Одразу після бронювання напишіть у WhatsApp або Viber, щоб отримати реквізити (банківський переказ, Satispay або PayPal) і остаточно підтвердити час.',
        },
        {
          number: '03',
          title: 'Чіткий аналіз і план дій',
          description:
            'Під час зустрічі розбираємо вашу ситуацію простою мовою та визначаємо конкретні кроки й перелік документів до досягнення результату.',
        },
      ],
      studioBannerTag: 'Офіс у Брешії та Онлайн-консультації',
      studioBannerTitle: 'Затишний офіс у Brescia Due — або відеозустріч із будь-якої точки світу',
      studioBannerCaption:
        'Спокійний і конфіденційний простір у серці Brescia Due — або зручна відеоконсультація, де б ви не перебували.',
      studioPhotoAlt: 'Інтер’єр офісу Вікторії Кокольської на Via Malta 12 у Брешії',
    },
    booking: {
      kicker: 'Індивідуальний запис',
      heading: 'Записатися на консультацію',
      subheading:
        'Оберіть зручний день і час у календарі. Прийом ведеться виключно за попереднім записом в офісі та онлайн.',
      pricingTitle: 'Індивідуальна консультація',
      priceValue: '40 €',
      durationLabel: '30 хвилин',
      modesLabel: 'Доступні формати',
      modesValue: 'В офісі (Брешія) • Zoom • Google Meet',
      paymentNotice:
        'Запис підтверджується після передплати (Банківський переказ, Satispay або PayPal).',
      reschedulePolicy: 'Безкоштовне перенесення зустрічі не пізніше ніж за 24 години.',
      contactsHeading: 'Прямі контакти та підтвердження оплати',
      unifiedContactTitle: 'Телефон, WhatsApp і Viber',
      unifiedContactSub: 'Єдиний номер для дзвінків, повідомлень і квитанцій',
      callLabel: 'Подзвонити',
      whatsappLabel: 'WhatsApp',
      whatsappSub: 'Найшвидший зв’язок / Надіслати квитанцію',
      viberLabel: 'Viber',
      viberSub: 'Повідомлення та надсилання документів',
      copyNumber: 'Копіювати номер',
      copyEmail: 'Копіювати email',
      copiedFeedback: 'Скопійовано!',
      emailLabel: 'Email',
      emailSub: 'Документи та офіційні звернення',
      calendlyFallback: 'Відкрити Calendly на весь екран',
      calendlyTitle: 'Календар запису Вікторії Кокольської',
      calendlyLoading: 'Завантаження календаря вільних дат...',
    },
    faq: {
      kicker: 'Часті запитання',
      heading: 'Важливі деталі перед записом',
      subheading:
        'Короткі відповіді про вартість, онлайн-зустрічі, передачу документів та перенесення запису.',
      items: [
        {
          id: 'cost-confirm',
          question: 'Скільки коштує консультація і як підтвердити запис?',
          answer:
            'Індивідуальна консультація триває 30 хвилин і коштує 40 €. Після вибору дати й часу в календарі напишіть у WhatsApp або Viber, щоб отримати реквізити для оплати (банківський переказ, Satispay або PayPal) та підтвердити слот.',
        },
        {
          id: 'online-meetings',
          question: 'Як проходять онлайн-консультації у Zoom або Google Meet?',
          answer:
            'Під час бронювання в Calendly ви одразу обираєте Zoom або Google Meet — посилання на відеодзвінок створюється автоматично й надходить на вашу електронну пошту.',
        },
        {
          id: 'reschedule',
          question: 'Чи можна перенести зустріч у разі непередбачених обставин?',
          answer:
            'Так, консультацію можна безкоштовно перенести на інший час, попередивши щонайменше за 24 години до призначеного часу.',
        },
        {
          id: 'walk-in',
          question: 'Чи можна прийти в офіс без попереднього запису?',
          answer:
            'Щоб приділити кожній справі максимум уваги й зберегти повну конфіденційність, прийом ведеться виключно за попереднім записом.',
        },
        {
          id: 'documents',
          question:
            'Як передати документи для перекладу, апостилю або процедур з України?',
          answer:
            'Для попередньої оцінки достатньо надіслати чіткі скани або фото у WhatsApp, Viber чи на email; щодо оригіналів ми узгодимо передачу в офісі або відправку поштою.',
        },
        {
          id: 'languages',
          question: 'Якими мовами можна спілкуватися?',
          answer: 'Італійською, українською, англійською та російською.',
        },
      ],
    },
    location: {
      kicker: 'Як нас знайти',
      heading: 'Офіс у Брешії',
      addressLabel: 'Адреса',
      addressValue: 'Via Malta, 12, 25124 Brescia (BS), Italia',
      landmarkNote: '3 хвилини пішки від станції метро Bresciadue та парку Tarello',
      hoursLabel: 'Графік прийому',
      hoursValue: 'Прийом виключно за попереднім записом',
      directContactsLabel: 'Прямі контакти',
      openMapsCta: 'Відкрити в Google Maps',
      entranceCaption:
        'Вхід до офісу під аркадою на Via Malta 12 (3 хвилини пішки від метро Bresciadue)',
      entranceAlt: 'Вхід до офісу під портиком на Via Malta 12 у Брешії',
      mapTitle: 'Карта: Via Malta 12, 25124 Brescia BS, Italia',
    },
    footer: {
      tagline:
        'Адміністративний, податковий, мовний та документальний консалтинг між Італією та Україною. В офісі у Брешії та онлайн у Zoom і Google Meet.',
      quickLinksTitle: 'Навігація',
      contactsTitle: 'Прямі контакти',
      legalEntityLine:
        'Viktoriya Kokolska — Consulenza Internazionale | Офіс: Via Malta, 12 – 25124 Brescia (BS), Italia',
      vatPlaceholder: 'P.IVA: [В процесі активації – 2027]',
      pecPlaceholder: 'PEC: [В процесі активації – 2027]',
      privacyPolicy: 'Політика конфіденційності',
      cookiePolicy: 'Політика Cookie',
      copyright:
        '© 2026 Viktoriya Kokolska — Consulenza Internazionale. Усі права захищено.',
    },
    legal: {
      privacyTitle: 'Політика конфіденційності (GDPR)',
      cookieTitle: 'Політика використання Cookie',
      lastUpdated: 'Останнє оновлення: 2026',
      privacySections: [
        {
          heading: '1. Контролер персональних даних',
          body: 'Контролером персональних даних є Viktoriya Kokolska — Consulenza Internazionale, адреса: Via Malta, 12 – 25124 Brescia (BS), Italia. Контакти: +39 338 811 8305 (Телефон, WhatsApp, Viber) — Email: cafunsicmalta@gmail.com.',
        },
        {
          heading: '2. Цілі обробки даних',
          body: 'Контактні та документальні дані, добровільно надані через Calendly, WhatsApp, Viber або email, використовуються виключно для організації консультації, надання відповідей на запити та виконання погоджених адміністративних процедур.',
        },
        {
          heading: '3. Сторонні сервіси на сайті',
          body: 'Для зручності запису та навігації на сайті інтегровані віджети й посилання сторонніх сервісів: Calendly, Google Maps, WhatsApp та Viber. Обробка даних цими сервісами регулюється їхніми власними політиками конфіденційності.',
        },
        {
          heading: '4. Права суб’єкта даних (Регламент ЄС 2016/679)',
          body: 'Ви маєте право в будь-який момент запросити доступ, виправлення, видалення або обмеження обробки ваших персональних даних, написавши на cafunsicmalta@gmail.com.',
        },
      ],
      cookieSections: [
        {
          heading: '1. Технічні cookie',
          body: 'Сайт використовує лише локальні технічні налаштування (наприклад, збереження обраної мови інтерфейсу) без рекламного відстеження.',
        },
        {
          heading: '2. Зовнішні віджети (Calendly та Google Maps)',
          body: 'Вбудований календар Calendly та інтерактивна карта Google Maps можуть використовувати власні технічні й функціональні cookie для коректної роботи.',
        },
        {
          heading: '3. Керування налаштуваннями',
          body: 'Ви можете будь-коли змінити налаштування cookie у вашому браузері або скористатися прямими зовнішніми посиланнями на Calendly, Google Maps, WhatsApp чи Viber.',
        },
      ],
    },
  },

  en: {
    htmlLang: 'en',
    meta: {
      brandSubtitle: 'International Consulting',
      skipToContent: 'Skip to main content',
      closeLabel: 'Close',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
    },
    nav: {
      services: 'Services',
      about: 'About Me',
      howItWorks: 'How It Works',
      faq: 'FAQ',
      contacts: 'Contact',
      bookCta: 'Book Now',
      languageSelectorLabel: 'Select language',
    },
    mobileDock: {
      whatsapp: 'WhatsApp',
      book: 'Book (€40)',
    },
    hero: {
      eyebrow: 'Italy & Ukraine • Support in 4 Languages (IT, UA, EN, RU)',
      headline: 'Italy–Ukraine bureaucracy, finally clear and straightforward.',
      subheadline:
        'Tailored administrative, tax, linguistic, and legal-document consulting. I guide you step by step by appointment at my Brescia office or conveniently online via Zoom and Google Meet.',
      primaryCta: 'Book consultation (30 min — €40)',
      secondaryCta: 'Message on WhatsApp',
      formatStudio: 'Office: Via Malta 12, Brescia',
      formatZoom: 'Online via Zoom',
      formatMeet: 'Online via Google Meet',
      portraitCaptionPill: 'In-Office Brescia • Zoom • Google Meet',
      portraitAlt: 'Viktoriya Kokolska — International Consulting in Brescia',
    },
    quickSelector: {
      title: 'How can I help you today?',
      subtitle: 'Choose a category to jump straight to the services you need',
    },
    trust: [
      {
        value: '5+ Years',
        label: 'Experience in international administrative consulting',
      },
      {
        value: '3 Degrees',
        label: 'Law & International Economic Relations (UA) + Linguistic Sciences (IT)',
      },
      {
        value: '4 Languages',
        label: 'Italian, Ukrainian, English, and Russian',
      },
      {
        value: 'Office & Online',
        label: 'Brescia (Metro Bresciadue), Zoom, and Google Meet',
      },
    ],
    services: {
      kicker: 'Practice Areas',
      heading: 'Bespoke consulting services',
      subheading:
        'From Italian tax filings to Ukrainian civil records, every procedure is handled with regulatory precision and personal care.',
      allTab: 'All Services',
      whatsappAction: 'Ask on WhatsApp',
      bookAction: 'Book consultation',
      whatsappPrefillPrefix: 'Hello Viktoriya, I would like information about:',
      categories: [
        {
          id: 'linguistic',
          shortLabel: 'Languages & Ukraine',
          title: 'Linguistic services, academic degrees & Ukraine procedures',
          summary:
            'Direct cross-border support between Italy and Ukraine for diplomas, translations, apostilles, and records.',
          items: [
            'Recognition and equivalence of foreign diplomas and degrees (Riconoscimento ed equipollenza)',
            'Translations, Apostille, and Legalization (Traduzioni, Apostille e Legalizzazione)',
            'In-person interpreting and institutional accompaniment (Interprete)',
            'Retrieval of official certificates and documents from Ukraine',
            'Assistance and coordination of legal procedures in Ukraine',
          ],
        },
        {
          id: 'fiscal',
          shortLabel: 'Tax & Fiscal',
          title: 'Tax & fiscal assistance',
          summary:
            'Annual Italian tax filings, household income assessments, and guided handling of Revenue Agency notices.',
          items: [
            'Personal income tax returns (Modello 730 & Modello Redditi ex Unico)',
            'Household means assessment (ISEE) and property tax calculation (IMU)',
            'Tax payment form calculation and preparation (Modelli F24)',
            'Annual pension and benefit declarations (Modelli RED & ICRIC)',
            'Assistance with tax bills and Italian Revenue Agency filings (Agenzia delle Entrate)',
          ],
        },
        {
          id: 'property',
          shortLabel: 'Rentals & Property',
          title: 'Rentals, real estate & inheritance',
          summary:
            'Accurate management of Italian lease registrations, land registry extracts, and estate filings.',
          items: [
            "Registration, renewal, extension, and termination of lease agreements (Contratti d'affitto)",
            'Cadastral and land registry records (Visure catastali)',
            'Inheritance and succession procedures (Pratiche di successione)',
          ],
        },
        {
          id: 'work',
          shortLabel: 'Work & Family',
          title: 'Employment, income support, family & bonuses',
          summary:
            'Unemployment claims and public benefit applications for workers, new parents, and families.',
          items: [
            'Unemployment benefit applications (NASpI)',
            'Registration on the SIISL employment platform, PAD, and DID filings',
            'Universal Child Allowance applications (Assegno Unico e Universale)',
            'Newborn bonus, maternity allowance, and parental leave filings',
          ],
        },
        {
          id: 'pension',
          shortLabel: 'Pensions & 104',
          title: 'Social security, pensions & disability',
          summary:
            'Contribution statement reviews, retirement filings, and statutory disability benefit applications.',
          items: [
            'Retirement and pension filings (Pratiche per la pensione)',
            'Contribution statement and certified contribution record (Estratto conto contributivo e certificativo)',
            'Civil disability and attendance allowance claims (Invalidità civile e accompagnamento)',
            'Law 104 benefits (Legge 104) and recognition of disability, hearing, or visual impairment',
          ],
        },
        {
          id: 'immigration',
          shortLabel: 'Immigration',
          title: 'Immigration & Italian citizenship',
          summary:
            'End-to-end document preparation for residence permits, long-term EU status, and citizenship applications.',
          items: [
            'Issuance and renewal of residence permits (Permesso di soggiorno)',
            'EU Long-Term Residence Permit and Residence Card (Permesso UE lungo periodo / Carta di soggiorno)',
            'Italian citizenship applications (Cittadinanza italiana)',
          ],
        },
      ],
    },
    about: {
      kicker: 'Professional Profile',
      heading: 'About Me — Viktoriya Kokolska',
      portraitAlt: 'Viktoriya Kokolska seated at her desk in her Brescia office',
      paragraphs: [
        'I am a consultant with five years of experience in administrative assistance and international consulting between Italy and Ukraine. My profile rests on a multidisciplinary academic background completed in both countries, combining university degrees in International Economic Relations and Law earned in Ukraine with a degree in Linguistic Sciences in Italy, specializing in Italian and English.',
        'Through this training and daily hands-on practice, I serve as a trusted point of reference for individuals navigating Italian and Ukrainian institutional, administrative, and documentary procedures. My approach combines legal rigor, multilingual mastery, and direct knowledge of both legal frameworks.',
        'Precision, confidentiality, and continuous regulatory updates define my working method—delivering transparent, practical, and dependable guidance at every step.',
      ],
      highlights: [
        'Legal Rigor',
        'Fluency in 4 Languages',
        'Confidentiality & Precision',
      ],
    },
    howItWorks: {
      kicker: 'How It Works',
      heading: 'Three clear steps from booking to clarity',
      subheading:
        'A structured, transparent consultation flow designed to save you time and remove uncertainty.',
      steps: [
        {
          number: '01',
          title: 'Choose date, time & format',
          description:
            'Select your 30-minute slot in the calendar below and indicate whether you prefer meeting at my Brescia office or online (Zoom or Google Meet).',
        },
        {
          number: '02',
          title: 'Confirm with advance payment',
          description:
            'The consultation fee is €40. Right after booking, send a quick message on WhatsApp or Viber to receive payment details (Bank Transfer, Satispay, or PayPal) and lock in your slot.',
        },
        {
          number: '03',
          title: 'Clear analysis & action plan',
          description:
            'During our session we review your case without bureaucratic jargon and outline exact next steps and required documents.',
        },
      ],
      studioBannerTag: 'Brescia Office & Online Consultations',
      studioBannerTitle: 'A quiet, welcoming office in Brescia Due—or online wherever you are',
      studioBannerCaption:
        'A private, welcoming setting in the heart of Brescia Due—or conveniently on video call wherever you are.',
      studioPhotoAlt: 'Interior of Viktoriya Kokolska office at Via Malta 12 in Brescia',
    },
    booking: {
      kicker: 'Individual Appointment',
      heading: 'Book your consultation',
      subheading:
        'Pick your preferred date and time directly on the calendar. Consultations are strictly by appointment, in-office or online.',
      pricingTitle: 'Individual Consultation',
      priceValue: '€40',
      durationLabel: '30 minutes',
      modesLabel: 'Available formats',
      modesValue: 'In-Office (Brescia) • Zoom • Google Meet',
      paymentNotice:
        'Booking is confirmed upon advance payment (Bank Transfer, Satispay, or PayPal).',
      reschedulePolicy: 'Free rescheduling up to 24 hours before your appointment.',
      contactsHeading: 'Direct channels & payment confirmation',
      unifiedContactTitle: 'Phone, WhatsApp & Viber',
      unifiedContactSub: 'One number for calls, messages & payment receipts',
      callLabel: 'Call',
      whatsappLabel: 'WhatsApp',
      whatsappSub: 'Fastest reply / Send payment receipt',
      viberLabel: 'Viber',
      viberSub: 'Messaging & document sharing',
      copyNumber: 'Copy number',
      copyEmail: 'Copy email',
      copiedFeedback: 'Copied!',
      emailLabel: 'Email',
      emailSub: 'Documents & formal inquiries',
      calendlyFallback: 'Open Calendly full screen',
      calendlyTitle: 'Viktoriya Kokolska appointment calendar',
      calendlyLoading: 'Loading available time slots...',
    },
    faq: {
      kicker: 'Frequently Asked Questions',
      heading: 'Practical answers before booking',
      subheading:
        'Everything you need to know about fees, video consultations, document checks, and rescheduling.',
      items: [
        {
          id: 'cost-confirm',
          question: 'How much does a consultation cost and how do I confirm my booking?',
          answer:
            'An individual consultation lasts 30 minutes and costs €40. After selecting your date and time on the calendar, message me on WhatsApp or Viber to receive payment details (Bank Transfer, Satispay, or PayPal) and confirm your slot.',
        },
        {
          id: 'online-meetings',
          question: 'How do online consultations on Zoom or Google Meet work?',
          answer:
            'While booking on Calendly you can directly choose Zoom or Google Meet—the video meeting link is automatically generated and sent to your email.',
        },
        {
          id: 'reschedule',
          question: 'Can I reschedule my appointment if something comes up?',
          answer:
            'Yes, you can reschedule free of charge by giving at least 24 hours notice prior to your booked slot.',
        },
        {
          id: 'walk-in',
          question: 'Can I drop by the office without an appointment?',
          answer:
            'To give every case full attention and strict confidentiality, consultations are held strictly by appointment.',
        },
        {
          id: 'documents',
          question:
            'How do I send documents for translations, apostilles, or procedures from Ukraine?',
          answer:
            'You can send clear scans or photos via WhatsApp, Viber, or email for a preliminary review; if originals are needed, we will arrange office drop-off or courier delivery.',
        },
        {
          id: 'languages',
          question: 'Which languages can we communicate in?',
          answer: 'Italian, Ukrainian, English, and Russian.',
        },
      ],
    },
    location: {
      kicker: 'Location',
      heading: 'The Brescia Office',
      addressLabel: 'Address',
      addressValue: 'Via Malta, 12, 25124 Brescia (BS), Italy',
      landmarkNote: '3 minutes on foot from Metro Bresciadue and Parco Tarello',
      hoursLabel: 'Appointments',
      hoursValue: 'Strictly by appointment only',
      directContactsLabel: 'Direct contact',
      openMapsCta: 'Open in Google Maps',
      entranceCaption:
        'Office entrance under the portico at Via Malta 12 (3 min walk from Metro Bresciadue)',
      entranceAlt: 'Entrance to the office under the portico at Via Malta 12 in Brescia',
      mapTitle: 'Map of Via Malta 12, 25124 Brescia BS, Italy',
    },
    footer: {
      tagline:
        'Administrative, tax, linguistic, and cross-border consulting between Italy and Ukraine. In-office in Brescia and online via Zoom & Google Meet.',
      quickLinksTitle: 'Navigation',
      contactsTitle: 'Direct Contact',
      legalEntityLine:
        'Viktoriya Kokolska — Consulenza Internazionale | Office: Via Malta, 12 – 25124 Brescia (BS), Italy',
      vatPlaceholder: 'VAT / P.IVA: [Pending activation – 2027]',
      pecPlaceholder: 'PEC: [Pending activation – 2027]',
      privacyPolicy: 'Privacy Policy',
      cookiePolicy: 'Cookie Policy',
      copyright:
        '© 2026 Viktoriya Kokolska — Consulenza Internazionale. All rights reserved.',
    },
    legal: {
      privacyTitle: 'Privacy Policy (GDPR)',
      cookieTitle: 'Cookie Policy',
      lastUpdated: 'Last updated: 2026',
      privacySections: [
        {
          heading: '1. Data Controller',
          body: 'The Data Controller is Viktoriya Kokolska — Consulenza Internazionale, Via Malta, 12 – 25124 Brescia (BS), Italy. Contact: +39 338 811 8305 (Phone, WhatsApp, Viber) — Email: cafunsicmalta@gmail.com.',
        },
        {
          heading: '2. Data Processed & Purpose',
          body: 'Personal, contact, and documentary information voluntarily submitted via Calendly, WhatsApp, Viber, or email is processed solely to schedule consultations, respond to inquiries, and perform requested administrative services.',
        },
        {
          heading: '3. Third-Party Widgets & Services',
          body: 'This website embeds and links to third-party services—Calendly (appointment scheduling), Google Maps (office map), WhatsApp, and Viber—which process data in accordance with their respective privacy policies.',
        },
        {
          heading: '4. Data Subject Rights (EU Reg. 2016/679)',
          body: 'You may request access, rectification, erasure, restriction, or objection regarding your personal data at any time by emailing cafunsicmalta@gmail.com.',
        },
      ],
      cookieSections: [
        {
          heading: '1. Strictly Necessary Technical Storage',
          body: 'This site only uses essential local browser storage (such as remembering your selected language) with no advertising or behavioral tracking cookies.',
        },
        {
          heading: '2. Third-Party Embeds (Calendly & Google Maps)',
          body: 'The embedded Calendly scheduler and Google Maps frame may set technical or functional cookies managed directly by their providers to deliver scheduling and map functionality.',
        },
        {
          heading: '3. Managing Preferences',
          body: 'You may manage or disable cookies anytime via your browser settings, or use the direct external links to Calendly, Google Maps, WhatsApp, and Viber provided on this page.',
        },
      ],
    },
  },

  ru: {
    htmlLang: 'ru',
    meta: {
      brandSubtitle: 'Международный консалтинг',
      skipToContent: 'Перейти к основному содержанию',
      closeLabel: 'Закрыть',
      openMenuLabel: 'Открыть меню навигации',
      closeMenuLabel: 'Закрыть меню навигации',
    },
    nav: {
      services: 'Услуги',
      about: 'Обо мне',
      howItWorks: 'Как это работает',
      faq: 'Вопросы',
      contacts: 'Контакты',
      bookCta: 'Записаться',
      languageSelectorLabel: 'Выбрать язык',
    },
    mobileDock: {
      whatsapp: 'WhatsApp',
      book: 'Запись (40 €)',
    },
    hero: {
      eyebrow: 'Италия и Украина • Поддержка на 4 языках (IT, UA, EN, RU)',
      headline: 'Бюрократия между Италией и Украиной — наконец просто и понятно.',
      subheadline:
        'Индивидуальная административная, налоговая, языковая и документальная помощь. Сопровождаю вас шаг за шагом по предварительной записи в офисе в Брешии или удобно онлайн через Zoom и Google Meet.',
      primaryCta: 'Записаться на консультацию (30 мин — 40 €)',
      secondaryCta: 'Написать в WhatsApp',
      formatStudio: 'Офис Via Malta 12, Брешия',
      formatZoom: 'Онлайн в Zoom',
      formatMeet: 'Онлайн в Google Meet',
      portraitCaptionPill: 'В офисе в Брешии • Zoom • Google Meet',
      portraitAlt: 'Виктория Кокольская — Международный консалтинг в Брешии',
    },
    quickSelector: {
      title: 'Чем я могу помочь вам сегодня?',
      subtitle: 'Выберите направление, чтобы сразу увидеть список доступных услуг',
    },
    trust: [
      {
        value: '5+ лет',
        label: 'Опыта в международном административном сопровождении',
      },
      {
        value: '3 диплома',
        label: 'Юриспруденция и Международные экономические отношения (UA) + Лингвистика (IT)',
      },
      {
        value: '4 языка',
        label: 'Итальянский, украинский, английский и русский',
      },
      {
        value: 'Офис и Онлайн',
        label: 'Брешия (метро Bresciadue), Zoom и Google Meet',
      },
    ],
    services: {
      kicker: 'Направления работы',
      heading: 'Персональные консультационные услуги',
      subheading:
        'От налоговых деклараций в Италии до истребования документов из Украины — каждую задачу веду точно, бережно и без лишней суеты.',
      allTab: 'Все услуги',
      whatsappAction: 'Написать в WhatsApp',
      bookAction: 'Записаться на консультацию',
      whatsappPrefillPrefix: 'Здравствуйте, Виктория! Меня интересует консультация по направлению:',
      categories: [
        {
          id: 'linguistic',
          shortLabel: 'Языки и Украина',
          title: 'Языковые услуги, дипломы и документы из Украины',
          summary:
            'Надёжная связь между Италией и Украиной в вопросах дипломов, переводов, апостиля и справок.',
          items: [
            'Признание и подтверждение иностранных дипломов и образования (Riconoscimento ed equipollenza)',
            'Переводы, апостиль и легализация документов (Traduzioni, Apostille e Legalizzazione)',
            'Сопровождение и услуги устного переводчика (Interprete)',
            'Истребование свидетельств, справок и документов из Украины',
            'Помощь и координация юридических процедур в Украине',
          ],
        },
        {
          id: 'fiscal',
          shortLabel: 'Налоги и Фискал',
          title: 'Налоговая и фискальная помощь',
          summary:
            'Ежегодная отчётность, расчёт льготных показателей и поддержка в работе с налоговой службой Италии.',
          items: [
            'Налоговая декларация о доходах (Modello 730 и Modello Redditi ex Unico)',
            'Оформление показателя достатка (ISEE) и расчёт налога на недвижимость (IMU)',
            'Расчёт и заполнение платёжных форм (Modelli F24)',
            'Ежегодные декларации (Modelli RED и ICRIC)',
            'Помощь с налоговыми уведомлениями и процедурами в налоговой (Agenzia delle Entrate)',
          ],
        },
        {
          id: 'property',
          shortLabel: 'Аренда и Жильё',
          title: 'Аренда, недвижимость и наследство',
          summary:
            'Аккуратное ведение договоров аренды, кадастровых выписок и наследственных процедур.',
          items: [
            "Регистрация, продление, обновление и расторжение договоров аренды (Contratti d'affitto)",
            'Кадастровые выписки на недвижимость (Visure catastali)',
            'Оформление наследственных дел (Pratiche di successione)',
          ],
        },
        {
          id: 'work',
          shortLabel: 'Работа и Семья',
          title: 'Работа, поддержка дохода, семья и бонусы',
          summary:
            'Оформление пособий по безработице и семейных выплат в Италии для работников и родителей.',
          items: [
            'Подача заявлений на пособие по безработице (NASpI)',
            'Регистрация на платформе занятости (SIISL), оформление PAD и DID',
            'Единое ежемесячное пособие на детей (Assegno Unico e Universale)',
            'Бонус при рождении ребёнка, декретные выплаты и отпуск по уходу за ребёнком',
          ],
        },
        {
          id: 'pension',
          shortLabel: 'Пенсии и 104',
          title: 'Пенсионное обеспечение и инвалидность',
          summary:
            'Проверка страхового стажа, оформление пенсии и социальных льгот по состоянию здоровья.',
          items: [
            'Оформление документов для выхода на пенсию (Pratiche per la pensione)',
            'Выписка по страховым взносам и подтверждённому стажу (Estratto conto contributivo e certificativo)',
            'Заявления на гражданскую инвалидность и пособие по уходу (Invalidità civile e accompagnamento)',
            'Льготы по Закону 104 (Legge 104) и признание инвалидности, нарушений слуха или зрения',
          ],
        },
        {
          id: 'immigration',
          shortLabel: 'Иммиграция',
          title: 'Иммиграция и гражданство',
          summary:
            'Полное сопровождение оформления и продления ВНЖ, долгосрочного статуса и гражданства Италии.',
          items: [
            'Получение и продление вида на жительство (Permesso di soggiorno)',
            'Долгосрочный ВНЖ ЕС и карта резидента (Permesso UE lungo periodo / Carta di soggiorno)',
            'Подготовка и сопровождение подачи на гражданство Италии (Cittadinanza italiana)',
          ],
        },
      ],
    },
    about: {
      kicker: 'Профессиональный профиль',
      heading: 'Обо мне — Виктория Кокольская',
      portraitAlt: 'Виктория Кокольская за рабочим столом в офисе в Брешии',
      paragraphs: [
        'Я — специалист с пятилетним опытом административной поддержки и международного консалтинга между Италией и Украиной. Моя практика опирается на междисциплинарное высшее образование в обеих странах: дипломы по «Международным экономическим отношениям» и «Юриспруденции», полученные в Украине, а также диплом по «Лингвистическим наукам» (итальянский и английский языки) в Италии.',
        'Благодаря этой базе и ежедневной практике я помогаю клиентам уверенно ориентироваться в государственных, бюрократических и документальных процедурах Италии и Украины. Мой подход объединяет юридическую строгость, свободное владение языками и прямое знание правовых систем обеих стран.',
        'Точность, конфиденциальность и постоянное отслеживание изменений законодательства определяют мой метод работы, обеспечивая прозрачную, конкретную и надёжную поддержку.',
      ],
      highlights: [
        'Юридическая точность',
        'Свободное владение 4 языками',
        'Конфиденциальность и надёжность',
      ],
    },
    howItWorks: {
      kicker: 'Как мы работаем',
      heading: 'Как проходит консультация',
      subheading:
        'Понятный порядок из трёх шагов, чтобы спокойно и системно решить ваш вопрос.',
      steps: [
        {
          number: '01',
          title: 'Выберите дату, время и формат',
          description:
            'Забронируйте 30-минутный слот в календаре ниже, указав, как вам удобнее встретиться: в офисе в Брешии или онлайн (Zoom / Google Meet).',
        },
        {
          number: '02',
          title: 'Подтвердите запись предоплатой',
          description:
            'Стоимость консультации — 40 €. Сразу после бронирования напишите в WhatsApp или Viber, чтобы получить реквизиты (банковский перевод, Satispay или PayPal) и закрепить слот.',
        },
        {
          number: '03',
          title: 'Ясный разбор и план действий',
          description:
            'На встрече разбираем вашу ситуацию без сложного канцеляризма и составляем чёткий список шагов и необходимых документов.',
        },
      ],
      studioBannerTag: 'Офис в Брешии и Онлайн-консультации',
      studioBannerTitle: 'Уютный офис в Brescia Due — или видеовстреча из любой точки мира',
      studioBannerCaption:
        'Конфиденциальная и доброжелательная обстановка в самом центре Brescia Due — или удобная видеоконсультация, где бы вы ни находились.',
      studioPhotoAlt: 'Интерьер офиса Виктории Кокольской на Via Malta 12 в Брешии',
    },
    booking: {
      kicker: 'Индивидуальная запись',
      heading: 'Записаться на консультацию',
      subheading:
        'Выберите удобный день и время прямо в календаре. Приём ведётся строго по предварительной записи в офисе и онлайн.',
      pricingTitle: 'Индивидуальная консультация',
      priceValue: '40 €',
      durationLabel: '30 минут',
      modesLabel: 'Доступные форматы',
      modesValue: 'В офисе (Брешия) • Zoom • Google Meet',
      paymentNotice:
        'Запись подтверждается после предоплаты (банковский перевод, Satispay или PayPal).',
      reschedulePolicy: 'Бесплатный перенос встречи не позднее чем за 24 часа.',
      contactsHeading: 'Прямые контакты и подтверждение оплаты',
      unifiedContactTitle: 'Телефон, WhatsApp и Viber',
      unifiedContactSub: 'Единый номер для звонков, сообщений и квитанций',
      callLabel: 'Позвонить',
      whatsappLabel: 'WhatsApp',
      whatsappSub: 'Самый быстрый ответ / Отправка квитанции',
      viberLabel: 'Viber',
      viberSub: 'Сообщения и отправка документов',
      copyNumber: 'Копировать номер',
      copyEmail: 'Копировать email',
      copiedFeedback: 'Скопировано!',
      emailLabel: 'Email',
      emailSub: 'Документы и официальные запросы',
      calendlyFallback: 'Открыть Calendly на весь экран',
      calendlyTitle: 'Календарь записи Виктории Кокольской',
      calendlyLoading: 'Загрузка календаря свободного времени...',
    },
    faq: {
      kicker: 'Частые вопросы',
      heading: 'Полезные ответы перед записью',
      subheading:
        'Кратко о стоимости, онлайн-встречах, отправке документов и переносе консультации.',
      items: [
        {
          id: 'cost-confirm',
          question: 'Сколько стоит консультация и как подтвердить запись?',
          answer:
            'Индивидуальная консультация длится 30 минут и стоит 40 €. Выбрав дату и время в календаре, напишите в WhatsApp или Viber, чтобы получить реквизиты оплаты (банковский перевод, Satispay или PayPal) и подтвердить слот.',
        },
        {
          id: 'online-meetings',
          question: 'Как проходят онлайн-консультации в Zoom или Google Meet?',
          answer:
            'При бронировании в Calendly вы сразу выбираете Zoom или Google Meet — ссылка на видеовстречу формируется автоматически и приходит на ваш email.',
        },
        {
          id: 'reschedule',
          question: 'Можно ли перенести встречу при изменении планов?',
          answer:
            'Да, консультацию можно бесплатно перенести, предупредив минимум за 24 часа до забронированного времени.',
        },
        {
          id: 'walk-in',
          question: 'Можно ли прийти в офис без записи?',
          answer:
            'Чтобы уделить каждой ситуации максимум внимания и сохранить конфиденциальность, приём ведётся исключительно по предварительной записи.',
        },
        {
          id: 'documents',
          question:
            'Как передать документы для перевода, апостиля или процедур из Украины?',
          answer:
            'Для предварительной оценки достаточно отправить чёткие сканы или фото в WhatsApp, Viber или на email; передачу оригиналов согласуем в офисе или доставкой.',
        },
        {
          id: 'languages',
          question: 'На каких языках можно общаться?',
          answer: 'Итальянский, украинский, английский и русский.',
        },
      ],
    },
    location: {
      kicker: 'Как добраться',
      heading: 'Офис в Брешии',
      addressLabel: 'Адрес',
      addressValue: 'Via Malta, 12, 25124 Brescia (BS), Italia',
      landmarkNote: '3 минуты пешком от станции метро Bresciadue и парка Tarello',
      hoursLabel: 'Приём',
      hoursValue: 'Приём исключительно по предварительной записи',
      directContactsLabel: 'Прямые контакты',
      openMapsCta: 'Открыть в Google Maps',
      entranceCaption:
        'Вход в офис под портиком на Via Malta 12 (3 минуты пешком от метро Bresciadue)',
      entranceAlt: 'Вход в офис под портиком на Via Malta 12 в Брешии',
      mapTitle: 'Карта: Via Malta 12, 25124 Brescia BS, Italia',
    },
    footer: {
      tagline:
        'Административный, налоговый, языковой и документальный консалтинг между Италией и Украиной. В офисе в Брешии и онлайн в Zoom и Google Meet.',
      quickLinksTitle: 'Навигация',
      contactsTitle: 'Прямые контакты',
      legalEntityLine:
        'Viktoriya Kokolska — Consulenza Internazionale | Офис: Via Malta, 12 – 25124 Brescia (BS), Italia',
      vatPlaceholder: 'P.IVA: [В процессе активации – 2027]',
      pecPlaceholder: 'PEC: [В процессе активации – 2027]',
      privacyPolicy: 'Политика конфиденциальности',
      cookiePolicy: 'Политика Cookie',
      copyright:
        '© 2026 Viktoriya Kokolska — Consulenza Internazionale. Все права защищены.',
    },
    legal: {
      privacyTitle: 'Политика конфиденциальности (GDPR)',
      cookieTitle: 'Политика Cookie',
      lastUpdated: 'Последнее обновление: 2026',
      privacySections: [
        {
          heading: '1. Оператор персональных данных',
          body: 'Оператором персональных данных является Viktoriya Kokolska — Consulenza Internazionale, Via Malta, 12 – 25124 Brescia (BS), Italia. Контакты: +39 338 811 8305 (Телефон, WhatsApp, Viber) — Email: cafunsicmalta@gmail.com.',
        },
        {
          heading: '2. Цели обработки данных',
          body: 'Контактные и документальные сведения, добровольно переданные через Calendly, WhatsApp, Viber или email, обрабатываются исключительно для записи на консультацию, ответа на обращения и выполнения запрошенных административных процедур.',
        },
        {
          heading: '3. Сторонние виджеты и сервисы',
          body: 'На сайте используются встроенные виджеты и ссылки сторонних сервисов: Calendly, Google Maps, WhatsApp и Viber. Обработка данных этими сервисами осуществляется согласно их собственным политикам конфиденциальности.',
        },
        {
          heading: '4. Права субъекта данных (Регламент ЕС 2016/679)',
          body: 'Вы можете в любой момент запросить доступ, исправление, удаление или ограничение обработки своих персональных данных по адресу cafunsicmalta@gmail.com.',
        },
      ],
      cookieSections: [
        {
          heading: '1. Необходимые технические настройки',
          body: 'Сайт использует только локальное техническое хранилище браузера (например, для сохранения выбранного языка) без рекламного отслеживания.',
        },
        {
          heading: '2. Сторонние виджеты (Calendly и Google Maps)',
          body: 'Встроенный календарь Calendly и интерактивная карта Google Maps могут устанавливать собственные технические и функциональные cookie для корректной работы.',
        },
        {
          heading: '3. Управление настройками',
          body: 'Вы можете в любой момент отключить или настроить cookie в параметрах браузера либо воспользоваться прямыми ссылками на Calendly, Google Maps, WhatsApp и Viber.',
        },
      ],
    },
  },
};
