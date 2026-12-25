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
  },
  {
    id: '02',
    title: 'TaskForge',
    subtitle: 'Workspace for tasks, sprints, and teams',
    year: 'Nov 2026',
    role: 'Full-stack',
    outcome: '32 unit tests and 11 end-to-end tests',
    accent: '#14181C',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind CSS'],
    description:
      'A workspace for planning tasks, projects, and sprints. Teams get a drag-and-drop board, comments, workload views, and role-based access scoped to each workspace.',
    github: 'https://github.com/Salar11111/TaskForge',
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
  },
  {
    id: '05',
    title: 'LabNex Practice',
    subtitle: 'Lab workflow for patients and results',
    year: 'Aug 2026',
    role: 'Full-stack',
    outcome: 'Orders, samples, and results in one flow',
    accent: '#1C1614',
    tags: ['Next.js', 'Prisma', 'Tailwind CSS'],
    description:
      'A learning clone of a laboratory information system. Staff sign in, register patients, move orders through samples, and deliver results behind role-based access.',
    github: 'https://github.com/Salar11111/LabNex-Practice',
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
  },
];

export const SKILLS = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs'] },
  { group: 'Data', items: ['MongoDB', 'Prisma'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Vercel'] },
];

export const FACTS = [
  { value: '2023', label: 'shipping web apps' },
  { value: '5', label: 'role-based systems' },
  { value: '6', label: 'public repositories' },
  { value: 'Open', label: 'to freelance and roles' },
];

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
    line: 'Design and build role-based web apps, dashboards, and management portals with Next.js, TypeScript, and the MERN stack.',
  },
  {
    role: 'MERN Stack, Web Designer & Developer',
    place: 'ITT Hub, Gujrat',
    years: 'Completed',
    line: 'Finished the MERN stack course and kept shipping full-stack projects with public code on GitHub.',
  },
];
