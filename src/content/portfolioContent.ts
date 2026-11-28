export type NavItem = { id: string; label: string; href: string };

export type SelectorCard = {
  id: string;
  title: string;
  verticalLabel: string;
};

export type HeroLine = {
  id: string;
  text: string;
  wireframe?: boolean;
  offset?: "soft" | "strong";
};

export type WorkItem = {
  id: string;
  title: string;
  tags: string[];
  description: string;
  image: string;
  href: string;
  span?: "tall" | "wide" | "default";
};

export type Metric = { value: string; label: string };

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type ExternalLink = { label: string; href: string };

export type ExperienceRole = {
  id: string;
  company: string;
  title: string;
  employment: string;
  dates: string;
  duration: string;
  location: string;
  summary: string;
  projects?: string[];
  skills: string[];
  current?: boolean;
};

export const portfolioContent = {
  wordmark: "MUHAMMAD ALI",
  portrait: "/images/ali-portrait.jpg",
  role: "Full Stack Developer · UX Engineer · UX/UI Designer",
  location: "Manchester, United Kingdom",
  lang: { active: "EN", other: "UR" } as const,

  nav: [
    { id: "work", label: "Work", href: "#work" },
    { id: "about", label: "About", href: "#about" },
    { id: "process", label: "Process", href: "#process" },
    { id: "proof", label: "Proof", href: "#proof" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "voices", label: "Voices", href: "#voices" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  activeNavId: "work",

  hero: {
    lines: [
      { id: "l1", text: "FROM" },
      { id: "l2", text: "THE" },
      { id: "l3", text: "SCREEN", wireframe: true },
      { id: "l4", text: "TO", offset: "soft" },
      { id: "l5", text: "THE", offset: "strong" },
      { id: "l6", text: "SERVER" },
    ] satisfies HeroLine[],
    subline:
      "Eight years in IT, shipping web and mobile products end to end — interface, interaction, and the logic that keeps it running. Design-led engineering from Manchester, remote across the UK.",
  },

  signalLabels: ["RESEARCH", "WIREFRAME", "BUILD", "SHIP"],

  selectorCards: [
    { id: "01", title: "Full stack", verticalLabel: "CODE" },
    { id: "02", title: "UX / UI", verticalLabel: "FLOW" },
    { id: "03", title: "WordPress", verticalLabel: "SITES" },
    { id: "04", title: "Mobile apps", verticalLabel: "TOUCH" },
    { id: "05", title: "Brand & ads", verticalLabel: "REACH" },
  ] satisfies SelectorCard[],

  intro: {
    heading: "DESIGN-LED ENGINEERING",
    body:
      "I started in computer science and taught myself UX because shipping software without caring how it feels wastes everyone's time. At Spadasoft I build full stack products with an AI-focused team; before that I redesigned most of Rezaid's web presence, cut clutter out of flows at ThinkGeniux, and ran freelance builds for couriers, fintech, rental apps, and commerce startups. I own work solo or inside a squad — wireframes, prototypes, front end, deployment.",
  },

  work: {
    eyebrow: "SELECTED WORK",
    sectionTitle: "Live products",
  items: [
      {
        id: "wawcd",
        title: "WAWCD",
        tags: ["Full stack", "Marketing site", "SaaS"],
        description:
          "WhatsApp-centred automation product site — feature blocks, pricing, and signup paths tuned for teams comparing workflow tools.",
        image: "/images/wawcd.png",
        href: "https://wawcd.com/",
        span: "tall",
      },
      {
        id: "clarity",
        title: "Clarity · Clear Path to Cash",
        tags: ["UX", "Dashboard", "Finance"],
        description:
          "Cash clarity experience for founders — dense financial signals in a layout that still reads like a story, not a spreadsheet dump.",
        image: "/images/clearpathtocash.png",
        href: "https://clarity.clearpathtocash.com/",
        span: "default",
      },
      {
        id: "tournated",
        title: "Tournated",
        tags: ["Web app", "Sports", "Operations"],
        description:
          "Tournament operations hub — registration, brackets, and organiser controls built for recurring event staff, not one-off demos.",
        image: "/images/tournated.png",
        href: "https://tournated.com/",
        span: "wide",
      },
      {
        id: "gymzen",
        title: "GymZen Growth Hub",
        tags: ["React", "Dashboard", "Fitness"],
        description:
          "Gym operator dashboard on Vercel — membership KPIs, campaign snapshots, and growth views for owners who live in the numbers.",
        image: "/images/gymzn.png",
        href: "https://gymzen-growth-hub-mvew.vercel.app/dashboard",
        span: "default",
      },
    ] satisfies WorkItem[],
  },

  experience: {
    eyebrow: "CAREER",
    sectionTitle: "Experience",
    roles: [
      {
        id: "spadasoft",
        company: "Spadasoft",
        title: "Full Stack Developer",
        employment: "Full-time",
        dates: "Nov 2023 – Present",
        duration: "3 yrs 1 mo",
        location: "United Kingdom · Remote",
        summary:
          "Ship full stack software with an AI-forward product team — interface work, APIs, and deployment on live products.",
        skills: ["Software development", "Artificial intelligence", "Full stack", "Remote delivery"],
        current: true,
      },
      {
        id: "freelance",
        company: "Muhammad Ali · uxui",
        title: "Experienced Freelancer",
        employment: "Self-employed",
        dates: "Jun 2018 – Present",
        duration: "8 yrs 6 mos",
        location: "Manchester, United Kingdom",
        summary:
          "End-to-end UX/UI, front end, WordPress, Google Business Profile, and Google Ads for clients who need design and build in one handoff.",
        projects: [
          "TFL · Same-day courier website",
          "SAC · Premium auto-care WordPress site",
          "CRental · Car rental mobile app",
          "Cloffy · Social clothing commerce app",
        ],
        skills: ["UX/UI", "WordPress", "Google Ads", "Project management"],
        current: true,
      },
      {
        id: "datatheta",
        company: "DataTheta",
        title: "Full Stack Engineer",
        employment: "Part-time",
        dates: "Apr 2021 – Oct 2023",
        duration: "2 yrs 7 mos",
        location: "United Kingdom · Remote",
        summary:
          "Built and maintained MEAN-stack features and infrastructure for distributed product work.",
        skills: ["MEAN stack", "Software infrastructure", "APIs"],
      },
      {
        id: "rezaid",
        company: "Rezaid Global",
        title: "UX/UI Designer",
        employment: "Full-time",
        dates: "Sep 2022 – Mar 2023",
        duration: "7 mos",
        location: "Manchester, United Kingdom",
        summary:
          "Rebuilt most of the company site, shipped a design system that cut delivery time, and owned flows for web and mobile stakeholders.",
        projects: [
          "Rezaid Film Management · production agency system",
          "Syria Relief · earthquake response site",
          "Holy Land Dates · e-commerce storefront",
        ],
        skills: ["Wireframing", "Design systems", "Team collaboration"],
      },
      {
        id: "thinkgeniux-design",
        company: "ThinkGeniux",
        title: "UX/UI Designer",
        employment: "Full-time",
        dates: "Jan 2022 – Aug 2022",
        duration: "8 mos",
        location: "Lahore, Pakistan",
        summary:
          "Cut 35% of noise from user flows, shipped Figma prototypes, and paired daily with developers on handoff.",
        projects: ["Ejoyy · home services", "Remotejob · remote hiring", "Foodbakery · food delivery"],
        skills: ["Figma", "Prototyping", "Flow design"],
      },
      {
        id: "thinkgeniux-fe",
        company: "ThinkGeniux",
        title: "Frontend Web Developer",
        employment: "Internship",
        dates: "Dec 2018 – Apr 2019",
        duration: "5 mos",
        location: "Lahore, Pakistan",
        summary:
          "Improved UI implementation and site performance while learning agile delivery on client builds.",
        skills: ["Bootstrap", "Front end", "Agile"],
      },
      {
        id: "soothmedia",
        company: "Soothmedia Technologies",
        title: "Researcher",
        employment: "Full-time",
        dates: "2013 – 2015",
        duration: "2 yrs",
        location: "Rahim Yar Khan, Pakistan",
        summary:
          "Market and competitor research for access-control and biometrics software; gathered requirements and fed strategy recommendations.",
        skills: ["Market research", "Requirements", "Teamwork"],
      },
    ] satisfies ExperienceRole[],
  },

  metrics: [
    { value: "8.5", label: "Years in IT & product" },
    { value: "80%", label: "Company site rebuilt at Rezaid" },
    { value: "50%", label: "Faster delivery after design system" },
    { value: "35%", label: "Less noise in user flows" },
  ] satisfies Metric[],

  testimonials: [
    {
      quote:
        "Muhammad is a rockstar UX/UI designer — smooth user experiences, fresh ideas that pop, and he turns complex problems into simple, usable interfaces. A cool, collaborative partner on any design project.",
      name: "Muhammad Mohsin",
      role: "Creative Graphic Designer · Digital & motion",
    },
  ] satisfies Testimonial[],

  links: [
    { label: "Behance", href: "https://www.behance.net/aliuxui" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammadalich069" },
    { label: "Zaap", href: "https://zaap.bio/aliuxui" },
  ] satisfies ExternalLink[],

  education: "MSc Computer Science, Distinction · University of Huddersfield",

  contact: {
    heading: "HIRE OR COLLABORATE",
    body:
      "Open to full-time, contract, and freelance — product design, front end, WordPress, or the full stack. Tell me what you are building and when you need it live.",
    email: "ali.uxui69@gmail.com",
    cta: "Draft email",
  },

  footer: {
    year: new Date().getFullYear(),
    note: "Spadasoft · Remote UK · MSc Huddersfield",
  },
};