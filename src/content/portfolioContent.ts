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