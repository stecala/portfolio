export default {
  meta: {
    title: 'Stefano Calarota — Full Stack Web Developer',
    description:
      'Full stack web developer a Sion (VS), in Svizzera. Angular, React, Vue.js, TypeScript e Python, con un’attenzione particolare alla UX/UI.',
  },
  nav: {
    about: 'Chi sono',
    skills: 'Competenze',
    projects: 'Progetti',
    experience: 'Esperienza',
    contact: 'Contatti',
    language: 'Lingua',
    main: 'Navigazione principale',
  },
  hero: {
    eyebrow: 'Full Stack Web Developer · Sion (VS)',
    greeting: 'Ciao, mi chiamo',
    role: 'Sono un Full Stack Web Developer.',
    intro:
      'Dal 2022 lavoro nello sviluppo web con diversi framework, con un’attenzione particolare al design UX/UI. La mia esperienza comprende lo sviluppo di soluzioni front-end e back-end su misura per clienti italiani e internazionali.',
    ctaContact: 'Contattami',
    ctaExperience: 'Vedi l’esperienza',
  },
  about: {
    title: 'Chi sono',
    photoAlt: 'Ritratto di Stefano Calarota',
    lead: 'Prima dei 30 anni ho svolto diversi lavori: sono entrato nel mondo del lavoro subito dopo le superiori, esplorando strade diverse senza una vera vocazione. Ho poi deciso di iscrivermi al Master in Web Development di Boolean per approfondire gli studi e intraprendere una carriera nell’informatica.',
    p2: 'Da allora ho fatto esperienza nello sviluppo web, prima in una web agency e poi in un’azienda leader nell’elaborazione dati e nella consulenza.',
    p3: 'Sono sempre stato attratto dalla tecnologia e dall’informatica, ma ho coltivato anche una grande passione per la fotografia e la post-produzione, soprattutto con Adobe Photoshop e Lightroom. Amo in particolare la fotografia naturalistica, che mi permette di esprimere la mia creatività e il mio amore per la natura e la fauna selvatica. In questo campo posso dire con orgoglio di essere un buon autodidatta.',
    p4: 'Vivo a Sion (VS), dove mi sono trasferito da poco per motivi familiari, e cerco una posizione come sviluppatore web in zona.',
  },
  skills: {
    title: 'Competenze',
    frontend: 'Frontend',
    backend: 'Backend',
    languages: 'Lingue',
    soft: 'Soft skill',
    groups: {
      social: 'Relazionali',
      personal: 'Personali',
      methodical: 'Metodologiche',
    },
    softItems: {
      teamwork: 'Lavoro di squadra',
      communication: 'Comunicazione',
      leadership: 'Leadership',
      empathy: 'Empatia',
      motivation: 'Motivazione',
      creativeThinking: 'Pensiero creativo',
      timeManagement: 'Gestione del tempo',
      willingness: 'Voglia di migliorare',
      presentation: 'Presentazione',
      analytical: 'Capacità analitiche',
      newTech: 'Adattamento alle nuove tecnologie',
    },
    langs: {
      italian: { name: 'Italiano', level: 'Madrelingua' },
      english: {
        name: 'Inglese',
        level: 'Livello avanzato (B2), acquisito a scuola e migliorato durante sei mesi in Spagna',
      },
      spanish: {
        name: 'Spagnolo',
        level: 'Livello avanzato in ascolto e lettura (B2), acquisito alle superiori e ripreso vivendo sei mesi a Girona',
      },
      french: { name: 'Francese', level: 'Quasi B1, attualmente frequento un corso di francese' },
    },
  },
  experience: {
    title: 'Esperienza lavorativa',
    companyLink: 'Sito dell’azienda',
    jobs: {
      iconsulting: {
        role: 'Business Analytics Specialist',
        mode: 'Completamente da remoto',
        p1: 'Mi occupavo di sviluppare dashboard interattive e applicazioni web che comunicavano con il back-end tramite API REST. Ogni soluzione era su misura per le esigenze del cliente e realizzata con tecnologie moderne.',
        p2: 'Ho lavorato a progetti per clienti, tra gli altri, dei settori automotive e della fornitura di energia, supportandoli nello sviluppo di soluzioni interne per l’analisi dei dati e la valutazione delle prestazioni di componenti e prodotti, oltre che di interfacce rivolte ai loro clienti.',
        p3: 'Per i progetti front-end più complessi ho usato soprattutto Angular e React, mentre per quelli più piccoli Vue.js, sempre su una solida base TypeScript. Il back-end era di solito sviluppato in Python con le librerie più adatte.',
        p4: 'La posizione era completamente da remoto e tutto il flusso di lavoro era gestito con metodologie agile, integrando i singoli task nel team e ottimizzando gli sprint che scandivano lo sviluppo del progetto.',
      },
      netrising: {
        role: 'Full Stack Web Developer',
        mode: 'In sede',
        p1: 'Ho lavorato principalmente come sviluppatore full stack, seguendo sia clienti locali sia account di alto profilo, e ho sviluppato anche il sito dell’agenzia.',
        p2: 'Qui mi sono avvicinato per la prima volta a WordPress, per poi specializzarmi in Angular. Per i clienti storici e più prestigiosi dell’agenzia ho lavorato soprattutto con JavaScript e Ionic, ottimizzando i loro gestionali interni.',
        p3: 'In linea con l’approccio collaborativo dell’agenzia, ho lavorato a stretto contatto con i team di grafica e fotografia, sviluppando soluzioni creative per le interfacce visive rivolte ai clienti.',
        p4: 'Anche se la maggior parte del lavoro si svolgeva in sede, ho adottato metodologie agile, integrando i singoli task nel team e ottimizzando gli sprint del progetto.',
      },
    },
  },
  projects: {
    title: 'Progetti',
    visit: 'Visita il sito',
    items: {
      photoPortfolio: {
        kind: 'Progetto personale · 2026',
        title: 'Portfolio fotografico',
        summary: 'Un sito multilingue per la mia fotografia naturalistica e di eventi, progettato e sviluppato da zero. Le foto sono mie.',
        highlights: ['Angular 21 con rendering lato server: ogni pagina è prerenderizzata in francese, inglese e italiano, con URL localizzati.', 'Una pipeline in Python trasforma gli export di Lightroom in immagini AVIF in cinque dimensioni, legge dati EXIF e didascalie e rimuove i dati GPS prima della pubblicazione.', 'Caricamento delle immagini adattivo con anteprime sfocate, una galleria filtrabile e un journal con note dal campo.'],
        imageAlt: 'Home page del portfolio fotografico: uno stormo di storni in volo dietro il titolo',
      },
    },
  },
  contact: {
    title: 'Mettiamoci in contatto!',
    text: 'Ora che hai la mia attenzione, seguimi sui social o scrivimi direttamente via e-mail.',
    button: 'Scrivimi un’e-mail',
    social: 'Social',
  },
  footer: {
    built: 'Realizzato con Vue 3 e Vite',
    top: 'Torna su',
  },
}
