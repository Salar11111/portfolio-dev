export const PERSON = {
  name: 'M. Abu Bakar Salar',
  initials: 'MABS',
  title: 'Full-stack developer',
  location: 'Gujrat, Pakistan',
  hero: 'I build role-based web apps and dashboards with Next.js, TypeScript, and the MERN stack.',
  bio: 'Based in Gujrat, Pakistan. I design and ship full applications, from the interface through the API to the database.',
  bio2: 'Most of the work is management portals and role-based systems: four-role school and hospital apps, practice dashboards, and workspace-scoped permissions. I care about the boundary between what a user can see and what the server lets them do.',
  email: 'muhammadabubakarsalar@gmail.com',
  mailto: 'mailto:muhammadabubakarsalar@gmail.com',
  github: 'https://github.com/Salar11111',
  githubLabel: 'github.com/Salar11111',
  linkedin: 'https://www.linkedin.com/in/muhammadabubakarsalar',
  linkedinLabel: 'linkedin.com/in/muhammadabubakarsalar',
  twitter: 'https://x.com/SalarDoesWeb',
  instagram: 'https://www.instagram.com/salardoeswebstuff/',
  availability: 'Open to work',
};

export type ProjectShot = {
  src: string;
  alt: string;
};

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  outcome: string;
  accent: string;
  tags: string[];
  description: string;
  github: string;
  live?: string;
  liveNote?: string;
  image?: ProjectShot;
  shots?: ProjectShot[];
};

export const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'Harbor School',
    subtitle: 'School management for four roles',
    year: 'Sep 2026',
    role: 'Full-stack',
    outcome: 'Live demo · four role-scoped workspaces',
    accent: '#1C1814',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind CSS'],
    description:
      'One campus app for administrators, teachers, students, and parents. Admins manage people and academic structure, teachers take attendance and fill the gradebook, and students and parents see only their own progress. Password hashing, rate limiting, and server-side authorization keep each role inside its lane.',
    github: 'https://github.com/Salar11111/SMS-01-',
    live: 'https://harbor-sms.vercel.app',
    liveNote:
      'The public landing currently shows empty school counters. The admin dashboard screenshot is from the seeded project.',
    image: {
      src: '/projects/harbor-school.png',
      alt: 'Harbor School management suite landing page',
    },
    shots: [
      {
        src: '/projects/harbor-dashboard.jpg',
        alt: 'Harbor School admin dashboard with seeded school records',
      },
    ],
  },
  {
    id: '02',
    title: 'TaskForge',
    subtitle: 'Workspace for tasks, sprints, and teams',
    year: 'Nov 2026',
    role: 'Full-stack',
    outcome: '32 unit tests and 11 end-to-end tests',
    accent: '#14181C',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'SQLite', 'Tailwind CSS'],
    description:
      'A workspace for planning tasks, projects, and sprints. Teams get a drag-and-drop board, comments, workload views, and role-based access scoped to each workspace.',
    github: 'https://github.com/Salar11111/TaskForge',
    image: {
      src: '/projects/taskforge.png',
      alt: 'TaskForge dashboard with task status, priority, and project progress',
    },
    shots: [
      {
        src: '/projects/taskforge-board.png',
        alt: 'TaskForge kanban board with tasks in To Do, In Progress, Review, and Done',
      },
    ],
  },
  {
    id: '03',
    title: 'Meridian Health',
    subtitle: 'Multi-role hospital portal',
    year: 'Sep 2026',
    role: 'Full-stack',
    outcome: 'Patient, doctor, nurse, and admin views',
    accent: '#141916',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'MongoDB'],
    description:
      'A hospital portal where patients, physicians, nurses, and administrators share one product. Care, charting, pharmacy, and billing stay connected, using seeded demo records only.',
    github: 'https://github.com/Salar11111/HMS-01',
    image: {
      src: '/projects/meridian.png',
      alt: 'Meridian Health nursing dashboard with ward census and lab orders',
    },
    shots: [
      {
        src: '/projects/meridian-admin.png',
        alt: 'Meridian Health administration dashboard with billing, wards, and occupancy',
      },
    ],
  },
  {
    id: '04',
    title: 'Shaheen Law',
    subtitle: 'Practice management for a law firm',
    year: 'Nov 2026',
    role: 'Full-stack',
    outcome: 'Public site, client portal, and staff dashboard',
    accent: '#18161C',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'SQLite'],
    description:
      'A practice-management demo for a Pakistani law firm. Visitors can read about the chambers, clients can follow their own matters, and staff work from a dashboard for cases, hearings, and invoices.',
    github: 'https://github.com/Salar11111/LawFirm-01',
    image: {
      src: '/projects/shaheen.png',
      alt: 'Shaheen Law Associates public homepage',
    },
    shots: [
      {
        src: '/projects/shaheen-portal.png',
        alt: 'Shaheen Law client portal overview',
      },
      {
        src: '/projects/shaheen-dashboard.png',
        alt: 'Shaheen Law staff dashboard with cases, revenue, and practice mix',
      },
    ],
  },
  {
    id: '05',
    title: 'Lumen',
    subtitle: 'MERN social feed from the CodeAlpha internship',
    year: 'Dec 2026',
    role: 'Full-stack',
    outcome: 'Posts, follows, comments, and alerts',
    accent: '#141816',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    description:
      'A small social app where signed-in people can post, edit, and delete their own posts, like, comment, follow other accounts, and open a public profile. A post can include one photo. Likes, comments, replies, and follows show up under Alerts.',
    github: 'https://github.com/Salar11111/CodeAlpha_SocialMedia',
    image: {
      src: '/projects/lumen-feed.png',
      alt: 'Lumen feed with composer, posts, and people suggestions',
    },
  },
  {
    id: '06',
    title: 'Atelier & Oak',
    subtitle: 'MERN storefront from the CodeAlpha internship',
    year: 'Dec 2026',
    role: 'Full-stack',
    outcome: 'Cart, wishlist, orders, and an admin desk',
    accent: '#16141C',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    description:
      'A full-stack shop for shoes and clothing. Shoppers can browse, save a wishlist, and place a demo order. An admin can manage products and mark orders as shipped.',
    github: 'https://github.com/Salar11111/CodeAlpha_EcommerceStore',
    image: {
      src: '/projects/atelier.png',
      alt: 'Atelier and Oak shop page with product filters and listings',
    },
    shots: [
      {
        src: '/projects/atelier-product.png',
        alt: 'Atelier and Oak product detail page for a Chelsea boot',
      },
    ],
  },
];

export const SKILLS = [
  {
    group: 'Frontend',
    line: 'Interfaces built to feel quiet, fast, and legible on every screen.',
    items: ['React', 'Next.js', 'TypeScript'],
    also: ['JavaScript', 'Tailwind CSS'],
  },
  {
    group: 'Backend',
    line: 'REST APIs, auth boundaries, and server-side checks that hold up.',
    items: ['Node.js', 'Express', 'REST APIs'],
  },
  {
    group: 'Data',
    line: 'Schemas and queries shaped around the workflows people actually use.',
    items: ['MongoDB', 'Prisma', 'SQLite'],
  },
  {
    group: 'Tools',
    line: 'Versioned, deployed, and easy to pick up where I left off.',
    items: ['Git', 'GitHub', 'Vercel'],
  },
];

export type Fact = {
  value: string;
  label: string;
  href?: string;
  external?: boolean;
};

export const FACTS: Fact[] = [
  { value: '2023', label: 'shipping web apps' },
  { value: '4', label: 'role-based systems', href: '#projects' },
  { value: '25', label: 'public repositories', href: PERSON.github, external: true },
  { value: 'Open to freelance and roles', label: 'availability' },
];

export const COURSE = {
  role: 'MERN Stack, Web Designer & Developer',
  place: 'ITT Hub, Gujrat',
  line: 'Finished the MERN stack course and kept shipping full-stack projects with public code on GitHub.',
};

export const EXPERIENCE = [
  {
    role: 'Web Developer Intern',
    place: 'LabNex',
    years: 'Oct 2026 — Now',
    line: 'Work on the Next.js admin, client, and corporate portals for a laboratory information system, including auth, reports, and attendance.',
  },
  {
    role: 'Freelance Full-Stack Developer',
    place: 'Self-employed',
    years: '2023 — Now',
    line: 'Selected work on this page: Harbor School, TaskForge, Meridian Health, Shaheen Law, Lumen, and Atelier & Oak.',
  },
  {
    role: 'MERN Intern',
    place: 'CodeAlpha',
    years: 'Dec 2026',
    line: 'Built Atelier & Oak, a MERN storefront, and Lumen, a MERN social feed with posts, follows, comments, and alerts.',
  },
];
