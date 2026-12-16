export default {
  meta: {
    title: 'Stefano Calarota — Full Stack Web Developer',
    description:
      'Full stack web developer based in Sion (VS), Switzerland. Angular, React, Vue.js, TypeScript and Python, with a focus on UX/UI.',
  },
  nav: {
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    contact: 'Contact',
    language: 'Language',
    main: 'Main navigation',
  },
  hero: {
    eyebrow: 'Full Stack Web Developer · Sion (VS)',
    greeting: 'Hi, my name is',
    role: "I'm a Full Stack Web Developer.",
    intro:
      'Since 2022, I have been working in web development using a range of frameworks, with a particular focus on UX/UI design. My professional experience includes developing tailored front- and back-end solutions for both Italian and international clients.',
    ctaContact: 'Get in touch',
    ctaExperience: 'See my experience',
  },
  about: {
    title: 'About me',
    photoAlt: 'Portrait of Stefano Calarota',
    lead: "Before my 30s I held several job roles: I entered the world of work right after high school, exploring different paths without a clear aspiration. I then enrolled in Boolean's Master in Web Development program to refine my studies and pursue a career in IT.",
    p2: 'Since then, I have gained experience in web development, first working for a web agency and later for a leading company specializing in data processing and consulting.',
    p3: "I've always been drawn to technology and computer science, but I've also cultivated a strong passion for photography and post-production, especially with Adobe Photoshop and Lightroom. I'm particularly enthusiastic about nature photography, which lets me express my creativity and my appreciation for the natural world and wildlife. On this side, I can proudly say I'm a pretty good self-taught learner.",
    p4: "I currently live in Sion (VS), where I recently relocated for family reasons, and I'm now looking for a position as a web developer in the area.",
  },
  skills: {
    title: 'Skills',
    frontend: 'Frontend',
    backend: 'Backend',
    languages: 'Languages',
    soft: 'Soft skills',
    groups: {
      social: 'Social',
      personal: 'Personal',
      methodical: 'Methodical',
    },
    softItems: {
      teamwork: 'Teamwork',
      communication: 'Communication',
      leadership: 'Leadership',
      empathy: 'Empathy',
      motivation: 'Motivation',
      creativeThinking: 'Creative thinking',
      timeManagement: 'Time management',
      willingness: 'Willingness to improve',
      presentation: 'Presentation',
      analytical: 'Analytical skills',
      newTech: 'Dealing with new technologies',
    },
    langs: {
      italian: { name: 'Italian', level: 'Native' },
      english: {
        name: 'English',
        level: 'Advanced (B2), acquired at school and improved during six months in Spain',
      },
      spanish: {
        name: 'Spanish',
        level: 'Advanced in listening and reading (B2), from high school and refreshed living six months in Girona',
      },
      french: { name: 'French', level: 'Almost B1, currently attending a French course' },
    },
  },
  experience: {
    title: 'Work experience',
    companyLink: 'Company website',
    jobs: {
      iconsulting: {
        role: 'Business Analytics Specialist',
        mode: 'Fully remote',
        p1: "I was responsible for developing interactive dashboards and web applications that communicated with the back end via REST APIs. Each solution was tailored to the client's needs and built with modern, state-of-the-art technologies.",
        p2: 'I worked on projects for clients in the automotive and energy-supply sectors, among others, supporting them with internal solutions for data analysis and performance evaluation of their components and products, as well as external customer-facing interfaces.',
        p3: 'For the more complex front-end projects I mainly relied on Angular and React, while for smaller ones I used Vue.js, all on a solid TypeScript foundation. The back end was usually built with Python and suitable libraries.',
        p4: 'The position was fully remote, and the whole workflow was managed with agile practices, integrating individual tasks within the team and optimizing the sprints that structured the project.',
      },
      netrising: {
        role: 'Full Stack Web Developer',
        mode: 'On site',
        p1: "I worked mainly as a full-stack web developer, supporting both local clients and high-profile accounts, and I also developed the company's own website.",
        p2: "This is where I first approached WordPress, before specializing in Angular. For the agency's long-standing and most prestigious clients I mainly worked with JavaScript and Ionic, optimizing their internal management software.",
        p3: "In line with the agency's collaborative approach, I worked closely with the graphic and photography teams, developing creative solutions for client-facing visual interfaces.",
        p4: 'Although most of the work was on site, I adopted agile practices, integrating individual tasks within the team and optimizing the sprints that structured the workflow.',
      },
    },
  },
  projects: {
    title: 'Projects',
    visit: 'Visit the site',
    items: {
      photoPortfolio: {
        kind: 'Personal project · 2026',
        title: 'Photography portfolio',
        summary: 'A multilingual website for my nature and event photography, designed and built from scratch. I also take the photos.',
        highlights: ['Angular 21 with server-side rendering: every page is prerendered in French, English and Italian, with localized URLs.', 'A Python pipeline turns my Lightroom exports into AVIF images in five sizes, reads EXIF data and captions, and strips GPS data before publishing.', 'Responsive image loading with blurred previews, a filterable gallery and a journal for field notes.'],
        imageAlt: 'Home page of the photography portfolio: a flock of starlings in flight behind the title',
      },
    },
  },
  contact: {
    title: "Let's get in touch!",
    text: 'Now that I have your attention, feel free to follow me on social media or contact me directly by e-mail.',
    button: 'Write me an e-mail',
    social: 'Social links',
  },
  footer: {
    built: 'Built with Vue 3 and Vite',
    top: 'Back to top',
  },
}
