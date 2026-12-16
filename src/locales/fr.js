export default {
  meta: {
    title: 'Stefano Calarota — Développeur web full stack',
    description:
      'Développeur web full stack basé à Sion (VS), en Suisse. Angular, React, Vue.js, TypeScript et Python, avec un accent sur l’UX/UI.',
  },
  nav: {
    about: 'À propos',
    skills: 'Compétences',
    projects: 'Projets',
    experience: 'Expérience',
    contact: 'Contact',
    language: 'Langue',
    main: 'Navigation principale',
  },
  hero: {
    eyebrow: 'Développeur web full stack · Sion (VS)',
    greeting: 'Bonjour, je m’appelle',
    role: 'Je suis développeur web full stack.',
    intro:
      'Depuis 2022, je travaille dans le développement web avec différents frameworks, en mettant l’accent sur le design UX/UI. Mon expérience professionnelle comprend le développement de solutions front-end et back-end sur mesure pour des clients italiens et internationaux.',
    ctaContact: 'Me contacter',
    ctaExperience: 'Voir mon parcours',
  },
  about: {
    title: 'À propos',
    photoAlt: 'Portrait de Stefano Calarota',
    lead: 'Avant mes 30 ans, j’ai exercé plusieurs métiers : je suis entré dans le monde du travail juste après le lycée, en explorant différentes voies sans véritable vocation. J’ai ensuite suivi le Master en développement web de Boolean pour approfondir mes études et me lancer dans l’informatique.',
    p2: 'Depuis, j’ai acquis de l’expérience en développement web, d’abord dans une agence web, puis dans une entreprise de premier plan spécialisée dans le traitement de données et le conseil.',
    p3: 'J’ai toujours été attiré par la technologie et l’informatique, mais j’ai aussi développé une vraie passion pour la photographie et la post-production, notamment avec Adobe Photoshop et Lightroom. J’aime particulièrement la photographie de nature, qui me permet d’exprimer ma créativité et mon attachement à la nature et à la faune. Dans ce domaine, je peux dire avec fierté que je suis un bon autodidacte.',
    p4: 'J’habite actuellement à Sion (VS), où je me suis installé récemment pour des raisons familiales, et je cherche un poste de développeur web dans la région.',
  },
  skills: {
    title: 'Compétences',
    frontend: 'Frontend',
    backend: 'Backend',
    languages: 'Langues',
    soft: 'Savoir-être',
    groups: {
      social: 'Relationnelles',
      personal: 'Personnelles',
      methodical: 'Méthodologiques',
    },
    softItems: {
      teamwork: 'Travail d’équipe',
      communication: 'Communication',
      leadership: 'Leadership',
      empathy: 'Empathie',
      motivation: 'Motivation',
      creativeThinking: 'Pensée créative',
      timeManagement: 'Gestion du temps',
      willingness: 'Volonté de progresser',
      presentation: 'Présentation',
      analytical: 'Esprit d’analyse',
      newTech: 'Adaptation aux nouvelles technologies',
    },
    langs: {
      italian: { name: 'Italien', level: 'Langue maternelle' },
      english: {
        name: 'Anglais',
        level: 'Niveau avancé (B2), acquis à l’école et perfectionné pendant six mois en Espagne',
      },
      spanish: {
        name: 'Espagnol',
        level: 'Niveau avancé en compréhension orale et écrite (B2), acquis au lycée et rafraîchi pendant six mois à Gérone',
      },
      french: { name: 'Français', level: 'Presque B1, je suis actuellement un cours de français' },
    },
  },
  experience: {
    title: 'Expérience professionnelle',
    companyLink: 'Site de l’entreprise',
    jobs: {
      iconsulting: {
        role: 'Business Analytics Specialist',
        mode: 'Entièrement à distance',
        p1: 'J’étais chargé de développer des tableaux de bord interactifs et des applications web communiquant avec le back-end via des API REST. Chaque solution était adaptée aux besoins du client et réalisée avec des technologies modernes.',
        p2: 'J’ai travaillé sur des projets pour des clients, notamment des secteurs de l’automobile et de la fourniture d’énergie, en les accompagnant dans le développement de solutions internes d’analyse de données et d’évaluation des performances de leurs composants et produits, ainsi que d’interfaces destinées à leurs propres clients.',
        p3: 'Pour les projets front-end les plus complexes, j’utilisais surtout Angular et React, et Vue.js pour les projets plus petits, toujours sur une base solide en TypeScript. Le back-end était généralement développé en Python avec les bibliothèques adaptées.',
        p4: 'Le poste était entièrement à distance et tout le flux de travail était géré selon des méthodes agiles, en intégrant les tâches individuelles au sein de l’équipe et en optimisant les sprints qui structuraient le projet.',
      },
      netrising: {
        role: 'Développeur web full stack',
        mode: 'Sur site',
        p1: 'J’ai travaillé principalement comme développeur web full stack, pour des clients locaux comme pour des comptes importants, et j’ai aussi développé le site de l’agence.',
        p2: 'C’est là que j’ai découvert WordPress, avant de me spécialiser en Angular. Pour les clients historiques et les plus prestigieux de l’agence, je travaillais surtout avec JavaScript et Ionic, en optimisant leurs logiciels de gestion internes.',
        p3: 'Fidèle à l’approche collaborative de l’agence, je travaillais en étroite collaboration avec les équipes graphisme et photo, en développant des solutions créatives pour les interfaces visuelles destinées aux clients.',
        p4: 'Bien que la plupart du travail se fasse sur site, j’ai pu adopter des méthodes agiles, en intégrant les tâches individuelles au sein de l’équipe et en optimisant les sprints du projet.',
      },
    },
  },
  projects: {
    title: 'Projets',
    visit: 'Voir le site',
    items: {
      photoPortfolio: {
        kind: 'Projet personnel · 2026',
        title: 'Portfolio photo',
        summary: 'Un site multilingue pour ma photographie de nature et d’événements, conçu et développé de A à Z. Les photos sont aussi de moi.',
        highlights: ['Angular 21 avec rendu côté serveur : chaque page est prégénérée en français, anglais et italien, avec des URL localisées.', 'Un pipeline Python transforme mes exports Lightroom en images AVIF en cinq tailles, lit les données EXIF et les légendes, et supprime les données GPS avant publication.', 'Chargement d’images adaptatif avec aperçus flous, une galerie filtrable et un journal de terrain.'],
        imageAlt: 'Page d’accueil du portfolio photo : une nuée d’étourneaux en vol derrière le titre',
      },
    },
  },
  contact: {
    title: 'Restons en contact !',
    text: 'Maintenant que j’ai votre attention, n’hésitez pas à me suivre sur les réseaux sociaux ou à m’écrire directement par e-mail.',
    button: 'M’écrire un e-mail',
    social: 'Réseaux sociaux',
  },
  footer: {
    built: 'Réalisé avec Vue 3 et Vite',
    top: 'Retour en haut',
  },
}
