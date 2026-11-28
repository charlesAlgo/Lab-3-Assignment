/**
 * seed-data.js - the portfolio content that used to be hard-coded in
 * client/src/data/portfolioData.js. Since Assignment 3 the Projects and
 * Education pages read from MongoDB, so this file is only used by seed.js to
 * fill an empty database. After seeding, the admin manages everything from the
 * site itself.
 */

export const OWNER = { firstname: 'Charles', lastname: 'Shalua', email: 'charlesshalua01@gmail.com' }

export const projects = [
  {
    ...OWNER,
    title: 'Alton Electric – AI Drawing Takeoff',
    completion: new Date('2026-08-30'),
    image: 'images/project-1.svg',
    role: 'Engineer on a team of six, building ElectricBid Pro',
    description:
      "I built the part of Alton Electric's estimating app that reads electrical drawings. It sorts the pages, reads each sheet one small section at a time, counts each device once and drafts the count for the estimator to approve.",
    outcome:
      'I hand-counted a real sheet (39 devices) to test it. The shipped nine-section setting over-counted by 58%, while four sections came within about 1%, so we changed the default before release. Alton’s estimators report that a takeoff now takes 5–10 minutes instead of 2–3 hours.',
    technologies: ['JavaScript', 'Node.js', 'Electron', 'PDFium (WebAssembly)', 'Vision AI model'],
  },
  {
    ...OWNER,
    title: 'Alton Electric – ElectricBid Pro Release & Quality',
    completion: new Date('2026-09-04'),
    image: 'images/project-2.svg',
    role: 'Engineer – data integrity, CI, testing and release',
    description:
      'Beyond the AI work, I helped make ElectricBid Pro safe to hand to real estimators: keeping data in sync across machines, building the CI pipeline, acceptance testing and preparing the release.',
    outcome:
      '37 pull requests opened and 36 merged (about 16,400 lines) with 29 test suites. Version 1.0.0 shipped on 4 Sep 2026 and is in use on Alton’s live bids.',
    technologies: ['JavaScript', 'Node.js', 'PostgreSQL', 'GitHub Actions', 'Electron Builder'],
  },
  {
    ...OWNER,
    title: 'Data-Life Tech – Agency Website & Booking System',
    completion: new Date('2026-10-15'),
    image: 'images/project-3.svg',
    role: 'Founder and sole engineer',
    description:
      'The website for my AI engineering agency, data-life.tech. It is built around a simple path for contractors: a free audit form, an emailed report and a booked 30-minute call.',
    outcome:
      'The booking system is live: every booking is verified, saved to the database and announced by Slack and email. The public site is in pre-launch while the audit form is finished.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'],
  },
]

export const qualifications = [
  {
    ...OWNER,
    title: 'Advanced Diploma in Software Engineering and AI',
    institution: 'Centennial College',
    startYear: '2025',
    endYear: '2028 (expected)',
    completion: new Date('2028-04-30'),
    description:
      'Industry placement (summer 2026): engineer on the six-person team that built ElectricBid Pro for Alton Electric.',
  },
  {
    ...OWNER,
    title: 'Claude Code in Action Certificate',
    institution: 'Anthropic',
    startYear: 'Completed',
    endYear: 'Completed',
    completion: new Date('2026-06-01'),
    description: 'Professional certificate in building software with Claude Code.',
  },
  {
    ...OWNER,
    title: 'Google Data Analytics Professional Certificate',
    institution: 'Google, via Coursera',
    startYear: 'Completed',
    endYear: 'Completed',
    completion: new Date('2025-06-01'),
    description: 'Data cleaning, analysis and visualisation with spreadsheets, SQL and dashboards.',
  },
]

export const contacts = [
  {
    firstname: 'Densley',
    lastname: 'Thomas',
    email: 'densley@altonelectric.example',
    message: 'Following up on the estimating system rollout.',
  },
]
