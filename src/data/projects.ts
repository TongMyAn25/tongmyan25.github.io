// Project facts. Descriptive text is maintained in src/i18n/en.ts and vi.ts.
export interface Project {
  slug: string
  group: boolean
  academic: boolean
  tech: string[]
  repo: string | null
  demo: string | null
}

export const projects: Project[] = [
  {
    slug: 'neu-store',
    group: true,
    academic: true,
    tech: ['Python', 'Flask', 'SQLite', 'SQLAlchemy', 'Flask-Login', 'Flask-WTF', 'Bootstrap 5', 'Jinja2', 'HTML', 'CSS', 'JavaScript'],
    repo: null,
    demo: null,
  },
  {
    slug: 'blood-donation-system',
    group: true,
    academic: true,
    tech: ['UML', 'Figma', 'SQL Server (proposed)', 'MongoDB (proposed)', 'HTML/CSS/JavaScript (interface prototype)'],
    repo: null,
    demo: null,
  },
  {
    slug: 'personal-portfolio',
    group: false,
    academic: false,
    tech: ['React', 'TypeScript', 'Vite', 'React Router', 'CSS', 'Git', 'GitHub', 'GitHub Pages'],
    repo: 'https://github.com/TongMyAn25/tongmyan25.github.io',
    demo: 'https://tongmyan25.github.io/',
  },
]
