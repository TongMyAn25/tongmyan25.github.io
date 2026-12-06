export const en = {
  placeholder: 'To be added',
  nav: { about: 'About', skills: 'Skills', projects: 'Projects', education: 'Education', experience: 'Experience', interests: 'Interests', contact: 'Contact' },
  hero: {
    role: 'Information Technology student · National Economics University, Hanoi',
    headline: 'Learning to build useful systems.',
    intro: 'I am a third-year IT student looking for a General IT internship. I am interested in software development, data and databases, business technology and ERP, and systems analysis.',
    viewProjects: 'View projects', contact: 'Get in touch', cvSoon: 'CV — coming soon',
    portraitAlt: 'Portrait of Tong My An',
    facts: { university: 'University', major: 'Major', year: 'Academic year', location: 'Location', objective: 'Objective' },
  },
  about: {
    title: 'About me',
    body: [
      'I am a third-year Information Technology student at National Economics University (NEU) in Hanoi, Vietnam. My interests include software development, data and databases, business technology and ERP, and systems analysis.',
      'I am looking for an IT internship where I can apply what I have learned, gain practical experience and develop my professional skills. My experience so far comes from university projects, a personal portfolio website and English and Mathematics tutoring.',
    ],
  },
  skills: {
    title: 'Technical skills',
    intro: 'Technologies and tools I have used in coursework and personal projects.',
    groups: { languages: 'Programming languages', frameworks: 'Frameworks and libraries', databases: 'Databases', web: 'Web technologies and tools' },
  },
  projects: {
    title: 'Projects',
    intro: 'Academic team projects and a personal portfolio website.',
    open: 'Read more', back: 'All projects', academic: 'Academic project', group: 'Group project', personal: 'Personal project',
    labels: {
      overview: 'Project overview', features: 'Project scope', contributions: 'My contributions',
      contribIntro: 'The tasks and responsibilities I handled within this project.',
      stack: 'Technologies and tools', links: 'Links', repo: 'Source code', demo: 'Live website', status: 'Project type', type: 'Format',
    },
    notFound: 'Project not found.',
    items: {
      'neu-store': {
        title: 'NEU STORE',
        type: 'Academic web development project',
        summary: 'A team-built e-commerce web application simulating an online store for National Economics University products.',
        overview: 'NEU STORE is an academic e-commerce web application developed by a student team. It simulates an online store for National Economics University products, including uniforms, textbooks and souvenirs.',
        features: [
          'User registration, login and profile management.',
          'Product browsing, searching, filtering and product details.',
          'Shopping cart management and order placement.',
          'Order history and order cancellation under applicable conditions.',
          'Admin management of products, categories, customers and orders.',
          'Inventory and order-status management.',
        ],
        contributions: [
          'Participated in database analysis and design with the team, helping identify entities, attributes and relationships.',
          'Contributed to database table design, including primary keys and foreign-key relationships.',
          'Used SQL and SQLAlchemy for database-related operations in the application.',
          'Collaborated with teammates on the database structure of the e-commerce system.',
          'Presented assigned parts of the project to lecturers, explaining relevant system functions and implementation details.',
        ],
      },
      'blood-donation-system': {
        title: 'Student Blood Donation Management System',
        type: 'Academic system analysis and design project',
        summary: 'A group project analysing student blood donation needs and designing a proposed management system in Hanoi.',
        overview: 'This academic project focused on analysing requirements for a blood donation management system for university students in Hanoi. The team conducted a student survey, reviewed needs and difficulties, and prepared system analysis and design documentation. The technologies listed here were studied or proposed as part of the design; this was not a completed deployed application.',
        features: [
          'Survey and analysis of student needs and barriers related to blood donation.',
          'Documentation of functional requirements and proposed system workflows.',
          'UML-based analysis and system design.',
          'Figma interface concepts for illustrating the proposed system.',
        ],
        contributions: [
          'Helped describe the problem and prepare the student survey questionnaire.',
          'Collected and synthesised 31 valid survey responses.',
          'Analysed student needs and difficulties related to participating in blood donation.',
          'Collaborated with the team on the system analysis and design report.',
        ],
      },
      'personal-portfolio': {
        title: 'Personal Portfolio Website',
        type: 'Personal web development project',
        summary: 'A bilingual English–Vietnamese portfolio website built with React and TypeScript and deployed using GitHub Pages.',
        overview: 'A personal portfolio website presenting my background, technical skills, academic projects and tutoring experience. The site supports English and Vietnamese and is deployed through GitHub Actions to GitHub Pages.',
        features: [
          'Bilingual English and Vietnamese content with a language switcher.',
          'Responsive layout for desktop and mobile screens.',
          'Dedicated project detail pages.',
          'Links to view and download English and Vietnamese CV files.',
          'Automated build and deployment with GitHub Actions.',
        ],
        contributions: [
          'Designed and developed the portfolio website using React, TypeScript and Vite.',
          'Created reusable page components and structured content for both languages.',
          'Organised project, profile and experience information in separate data files.',
          'Managed source code with Git and GitHub and configured deployment through GitHub Pages.',
        ],
      },
    },
  },
  education: { title: 'Education', degree: 'Information Technology and Digital Transformation (High-Quality Program)', school: 'National Economics University (NEU), Hanoi, Vietnam · 2024–Present' },
  experience: {
    title: 'Experience',
    items: {
      tutoring: {
        role: 'English and Mathematics Tutor',
        text: 'Provided English and Mathematics tutoring to primary and lower secondary students in Vietnamese and English. Taught Mathematics in English, explaining concepts and guiding students through problem-solving. Prepared tailored learning materials and exercises, monitored student progress, and adapted teaching methods to students’ needs.',
      },
    },
  },
  interests: {
    title: 'Career interests',
    intro: 'Areas I want to explore through an internship.',
    items: [
      { title: 'Software development', text: 'Building and improving web applications.' },
      { title: 'Data and databases', text: 'Working with structured data and database systems.' },
      { title: 'Business technology and ERP', text: 'Understanding how software supports business processes.' },
      { title: 'Systems analysis', text: 'Understanding requirements and designing systems.' },
    ],
  },
  contact: { title: 'Contact', intro: 'I am open to General IT internship opportunities.', email: 'Email', linkedin: 'LinkedIn', github: 'GitHub' },
  cv: { title: 'Curriculum Vitae', en: 'English CV', vi: 'Vietnamese CV', soon: 'Coming soon', view: 'View CV', download: 'Download CV' },
  footer: { note: 'Built with React and TypeScript.' },
}
export type Dict = typeof en;
