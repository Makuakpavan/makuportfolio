export type Stop = {
  name: string
  note: string
  current?: boolean
}

export type Project = {
  id: string
  kind: string
  title: string
  href?: string
  body: string
  build: string
  links?: { label: string; href: string }[]
  status: { label: string; live?: boolean }
}

export const profile = {
  name: 'Maku Akpavan',
  fullName: 'Maku Paul Akpavan',
  eyebrow: 'Full-stack developer, open to worldwide Opportunities !!!',
  headline:
    'I build software that moves people, parcels, and money across the world.',
  sub: 'Six of my last eight projects were logistics, mobility or payments products. I build full-stack products with React and TypeScript interfaces, Node or Django APIs, and Naira handled properly.',
  email: 'makuakpavan021@gmail.com',
}

// export const stops: Stop[] = [
//   { name: 'Jos, Plateau State', note: 'Home base, West Africa Time' },
//   { name: 'nHub Nigeria', note: 'Full-stack developer intern, April–October 2026' },
//   { name: 'University of Jos', note: 'B.Sc. Computer Science, 2027' },
//   { name: 'Open to remote', note: 'Available now, any timezone', current: true },
// ]

// export const stops: Stop[] = [
//   { name: 'Jos, Plateau State', note: 'Home base, West Africa Time' },
//   { name: 'nHub Nigeria', note: 'Full-stack developer intern, April–October 2026' },
//   { name: 'University of Jos', note: 'B.Sc. Computer Science, 2027' },
//   { name: 'Open to remote', note: 'Available now, any timezone', current: true },
// ]


export const stops: Stop[] = [
  { name: 'Milton-Parc, Montreal, QC H2X, Canada.', note: 'Home base, Eastern Timezone' },
  { name: 'McGill University', note: 'B.Sc. Computer Science, 2021' },
  { name: 'Seidat Oy', note: 'Senior Web Developer, 2021–2022' },
  { name: 'Scalyx', note: 'Full-Stack & AI Developer, 2022–Present' },
  { name: 'Open to remote', note: 'Available now, any timezone', current: true },
];


// export const experience = [
//   {
//     role: 'Full-stack developer intern',
//     organization: 'nHub Nigeria',
//     period: 'April 2026 – October 2026',
//   },
// ]


export const experience = [
  {
    role: 'Full-Stack & AI Developer',
    organization: 'Scalyx',
    period: '2022 – Present',
    // highlights: [
    //   'Lead full-stack development and delivery of modern web applications, including luxury e-commerce platforms such as Sophia Fiori.',
    //   'Build responsive storefronts using Next.js and modern frontend technologies.',
    //   'Develop Python-powered backend services and application functionality.',
    //   'Design and implement administrative dashboards, content management systems (CMS), and internal operational tools.',
    //   'Design, develop, and integrate production-grade Large Language Model (LLM) features and Retrieval-Augmented Generation (RAG) systems.',
    //   'Develop AI-driven automation solutions to improve operational workflows and reduce repetitive manual processes.',
    //   'Integrate frontend applications with backend services and external APIs while applying software engineering best practices.',
    // ],
  },
  {
    role: 'Senior Web Developer',
    organization: 'Seidat Oy',
    period: '2021 – 2022',
    // highlights: [
    //   'Delivered scalable application features within an Nx monorepo development environment.',
    //   'Developed and maintained web application functionality using Meteor.js, React, and TypeScript.',
    //   'Built frontend features with an emphasis on maintainability, reusable components, and application performance.',
    //   'Integrated third-party services, including Pipedrive, to extend application capabilities and support business workflows.',
    //   'Participated in code reviews, contributed to application architecture, and helped maintain code quality and resolve technical issues.',
    // ],
  },
];

export const projects: Project[] = [
  {
    id: "unipulse",
    kind: "Campus social platform",
    title: "UniPulse",
    href: "https://unipulse-frontend-2.vercel.app",
    body: "A social network scoped to a single campus, so students only see posts, events and listings from their own institution. It has a campus feed, anonymous posts that pass through admin approval, real-time chat, a marketplace and a follow system with notifications. Four roles: student, verified student, institution admin, super admin.",
    build:
      "Frontend in React, TypeScript and Tailwind on Vercel. Backend in Express and MongoDB Atlas with Socket.IO for chat, Redis on Upstash for caching, Cloudinary for uploads and JWT for auth, deployed on Render.",
    links: [
      { label: "Live site", href: "https://unipulse-frontend-2.vercel.app" },
      {
        label: "Backend repo",
        href: "https://github.com/Makuakpavan/UNIPULSE-BACKEND",
      },
    ],
    status: { label: "Live", live: true },
  },
  {
    id: "movora",
    kind: "Movie discovery app",
    title: "Movora",
    href: "https://movora-theta.vercel.app/",
    body: "A movie app built for quick discovery and browsing, with trending titles, rich movie details, and a clean experience for finding something to watch. The focus was on making the interface feel fast, intuitive and enjoyable without overwhelming the user.",
    build:
      "React, Vite and Tailwind with a responsive UI, movie search and detail views, and a smooth browsing flow designed for entertainment-focused discovery.",
    links: [{ label: "Live site", href: "https://movora-theta.vercel.app/" }],
    status: { label: "Live", live: true },
  },
  {
    id: "assettique",
    kind: "Luxury asset marketplace",
    title: "Assettique",
    href: "https://assettique.vercel.app",
    body: 'A premium marketplace for luxury vehicles and land in Nigeria and across Africa. Buyers browse high-end cars and property and use AI Match, a chat assistant that turns plain-language requests like "an SUV in Lagos under ₦300M" into recommendations from real listings. Sellers get secure accounts and a guided listing wizard, and can only edit or remove their own listings.',
    build:
      "Next.js 14 (App Router), TypeScript, Tailwind and Framer Motion, deployed on Vercel. PostgreSQL on Supabase via Prisma, Supabase Auth for sign-up, email confirmation and password reset, and OpenAI (GPT-5.6 Sol) for AI Match, with conversation memory and a custom matcher for budgets, locations and car brands.",
    links: [
      { label: "Live site", href: "https://assettique.vercel.app" },
      {
        label: "Repo",
        href: "https://github.com/Makuakpavan/assettique",
      },
    ],
    status: { label: "Live", live: true },
  },
  {
    id: "taskflow",
    kind: "Student productivity app",
    title: "TaskFlow",
    href: "https://taskflow-8g2ilm.v2.appdeploy.ai/",
    body: "A student task management app designed to help students organise academic assignments, courses and deadlines in one place. It features a dashboard with task statistics, task creation and editing, priority and status tracking, course management, upcoming deadlines and progress analytics. Students can search and filter tasks to stay organised and monitor their academic workload.",
    build:
      "Frontend built with React 19, TypeScript, Vite and custom CSS, with Lucide React icons. Backend API built using the AppDeploy SDK with authenticated task and course endpoints and platform database storage. Includes task and course CRUD operations, validation and user-specific data access. Deployed on AppDeploy.",
    links: [
      { label: "Live site", href: "https://taskflow-8g2ilm.v2.appdeploy.ai/" },
    ],
    status: { label: "Live", live: true },
  },
  {
    id: "eventsphere",
    kind: "Event discovery & ticketing platform",
    title: "EventSphere",
    href: "https://eventsphere-five-sigma.vercel.app/",
    body: "An event platform where people discover concerts, meetups and experiences, book tickets, and where hosts can publish and manage their own events. The focus was on making discovery feel effortless and checkout feel safe, from finding an event to walking in with a ticket on your phone.",
    build:
      "Next.js and Supabase with secure authentication, Paystack and Stripe payments, QR-code tickets, transactional email through Resend, and browser push notifications for event updates.",
    links: [{ label: "Live site", href: "https://eventsphere-five-sigma.vercel.app/" }],
    status: { label: "Live", live: true },
  },

  // {
  //   id: "unipulse",
  //   kind: "Student campus connection platform",
  //   title: "UniPulse",
  //   href: "https://unipulse-kktcea.v2.appdeploy.ai/",
  //   body: "A student-focused campus platform designed to connect students and improve campus engagement. It features student profiles, a campus social feed for sharing posts and updates, campus events, student communities, a marketplace for buying and selling items, and group chat. The platform aims to help students discover campus activities, interact with other students, share information, and access useful student services in one place.",
  //   build:
  //     "Frontend built with React, TypeScript, Vite and custom UI components. Backend API built using the AppDeploy SDK with authenticated endpoints and platform database storage. Includes student profile management, campus posts, event management, marketplace listings, community membership and campus group messaging. Progressive Web App support includes an app manifest, service worker and static asset caching. Deployed on AppDeploy.",
  //   links: [
  //     {
  //       label: "Live site",
  //       href: "https://unipulse-kktcea.v2.appdeploy.ai/",
  //     },
  //   ],
  //   status: { label: "Live", live: true },
  // },

  {
    id: "dropsync",
    kind: "Proof of delivery",
    title: "DropSync",
    href: "https://drop-sync-liart.vercel.app/",
    body: "A delivery platform under the Waybill Logistics brand, covering the full journey from marketing site to daily operations: a company and driver login split, signup with email verification, then an operations dashboard with overview, deliveries, live tracking and settings.",
    build:
      "React, Tailwind and React Router with lucide-react icons, on a dark slate and amber design system with a navbar that changes state on scroll.",
    links: [
      { label: "Live site", href: "https://drop-sync-liart.vercel.app/" },
    ],
    status: { label: "Live", live: true },
  },
  {
    id: "soundpro",
    kind: "Audio gear & electronics storefront",
    title: "SoundPro",
    href: "https://soundpro-virid.vercel.app/",
    body: "A modern audio equipment storefront built for browsing headphones, studio monitors, and acoustic gear with clear specification comparisons and instant cart updates. Designed around fast product discovery, clean visual hierarchy, and a friction-free checkout flow.",
    build:
      "Next.js, TypeScript, and Tailwind CSS with responsive product filtering, persistent cart state management, and dynamic product detail views.",
    links: [{ label: "Live site", href: "https://soundpro-virid.vercel.app/" }],
    status: { label: "Live", live: true },
  },
  {
    id: "velourthreads",
    kind: "Luxury fashion & apparel e-commerce",
    title: "Velour Threads",
    href: "https://velourthreads.vercel.app/",
    body: "An editorial fashion storefront showcasing curated collections, seasonal lookbooks, and size-aware inventory browsing. Built to balance high-contrast visual storytelling with fast page transitions and an intuitive shopping bag experience.",
    build:
      "Next.js, React, and Tailwind CSS with collection filtering, variant and size selection, and optimized image delivery.",
    links: [{ label: "Live site", href: "https://velourthreads.vercel.app/" }],
    status: { label: "Live", live: true },
  },
  {
    id: "carapp",
    kind: "Automotive marketplace & vehicle booking",
    title: "CarApp",
    href: "https://carapp-phi.vercel.app/",
    body: "A vehicle discovery and booking platform enabling users to compare models, filter by specs and pricing, and reserve rentals or test drives seamlessly. Focused on structured search filters and clear availability states across desktop and mobile.",
    build:
      "React, TypeScript, and Tailwind CSS with multi-criteria vehicle filtering, interactive booking flows, and responsive fleet cards.",
    links: [{ label: "Live site", href: "https://carapp-phi.vercel.app/" }],
    status: { label: "Live", live: true },
  },
  {
    id: "personal-ledger",
    kind: "Personal finance & expense tracker",
    title: "Personal Ledger",
    href: "https://personal-ledger-sigma.vercel.app/",
    body: "A personal finance dashboard for logging income, categorizing expenses, and monitoring cash flow trends at a glance. Built to keep daily transaction entry fast while surfacing clear monthly breakdowns and budget balances.",
    build:
      "Next.js, TypeScript, and Tailwind CSS with real-time balance calculations, category analytics, and structured transaction history.",
    links: [{ label: "Live site", href: "https://personal-ledger-sigma.vercel.app/" }],
    status: { label: "Live", live: true },
  },
];

export const alsoBuilt = [
  {
    name: 'GrowLearn',
    text: 'an AI-assisted learning platform scaffolded end to end in TypeScript, using TanStack Query for server state, Zustand for client state, Radix UI for accessible primitives, and Zod with React Hook Form for validation.',
  },
  {
    name: 'Expense Tracker',
    text: 'a full-stack money app in React, Express and MongoDB with JWT auth. Amounts are stored in kobo as integers and formatted to Naira at the edge, so floating-point rounding never touches the balance.',
  },
]

export const stackGroups = [
  {
    title: 'Web interfaces',
    note: 'Where I spend most of my time.',
    items: [
      'React and TypeScript',
      'Next.js',
      'Tailwind CSS',
      'Vite',
      'React Router',
      'Framer Motion',
      'Recharts',
    ],
  },
  {
    title: 'Backend',
    note: 'Enough to design the API I need instead of waiting for one.',
    items: [
      'Node.js and Express',
      'Django REST Framework',
      'Spring Boot, Java 17',
      'MongoDB and PostgreSQL',
      'JWT and role-based access',
      'Socket.IO and Redis',
      'REST design, Swagger docs',
    ],
  },
  {
    title: 'Shipping',
    note: 'Getting it off my machine and in front of people.',
    items: [
      'Git and GitHub',
      'Vercel and Render',
      'Docker',
      'MongoDB Atlas, Upstash',
      'Cloudinary',
      'Ubuntu Linux, daily driver',
    ],
  },
]

// export const aboutParagraphs = [
//   "I'm Maku Akpavan, a full-stack developer in Jos, Plateau State. I'm in my final years of a Computer Science degree at the University of Jos.",
//   'Most of what I build is for African teams, and that shapes the work more than it sounds like it should. Currency has to be stored in kobo and formatted in Naira. Deliveries happen at addresses that are not in any database. Connections drop halfway through an upload. Those constraints are why I keep ending up in logistics, mobility and fintech, and why I care about the parts of a product that only show up under real conditions.',
//   'I also sell React templates, because building something once and shipping it to strangers teaches you things that a private repo never will: what documentation people actually need, and where they get stuck.',
//   "Right now I'm looking for remote full-stack work, contract or full time. If you're building for a market that the standard tooling wasn't designed for, that's the work I want.",
// ]

// export const facts = [
//   {
//     label: 'Studying',
//     value: 'B.Sc. Computer Science, University of Jos, expected 2021',
//   },
//   // { label: 'Based in', value: 'Jos, Plateau State, Nigeria (WAT, UTC+1)' },
//   { label: 'Based in', value: 'Milton-Parc, Montreal, QC, Canada (EST, UTC-5)' }
//   {
//     label: 'Available for',
//     value: 'Remote contract and full-time full-stack roles',
//   },
//   { label: 'Focus areas', value: 'Logistics, mobility, fintech, e-commerce' },
// ]

export const aboutParagraphs = [
  "I'm Maku Akpavan, a Full-Stack & AI Developer based in Milton-Parc, Montreal, QC. With a B.Sc. in Computer Science from McGill University (2021) and engineering experience at Seidat Oy and Scalyx, I specialize in building scalable web applications and production-grade AI systems.",
  'My work spans luxury e-commerce storefronts with Next.js and Python, internal CMS and operational tooling, and integrating Large Language Models (LLMs) and RAG pipelines to automate complex business workflows.',
  'Alongside full-stack product delivery, I focus on AI training, LLM evaluation, data annotation, and AI response assessment—applying software engineering rigor to how models are tested, refined, and deployed in real-world environments.',
  "Right now I'm open to remote, freelance, contract, and full-time opportunities across software engineering, AI evaluation, and technology research.",
];

export const facts = [
  {
    label: 'Education',
    value: 'B.Sc. Computer Science, McGill University, Montreal, QC (2021)',
  },
  {
    label: 'Based in',
    value: 'Milton-Parc, Montreal, QC H2X, Canada (EST, UTC-5)',
  },
  {
    label: 'Languages',
    value: 'English',
  },
  {
    label: 'Work preferences',
    value: 'Remote, freelance, contract, and full-time opportunities',
  },
  {
    label: 'Focus areas',
    value: 'Full-stack web, LLM evaluation, AI training & RAG systems, technology research',
  },
  {
    label: 'Portfolio',
    value: 'https://makuportfolio.vercel.app',
  },
];

export const elsewhere = [
  { label: 'GitHub', href: 'https://github.com/Makuakpavan' },
  // {
  //   label: 'LinkedIn',
  //   href: 'https://www.linkedin.com/in/maku-akpavan-a6222a400',
  // },
  { label: 'Previous portfolio', href: 'https://maku-akpavanport.vercel.app' },
]
