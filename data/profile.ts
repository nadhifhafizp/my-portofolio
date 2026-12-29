export interface NavLink {
  name: string;
  href: string;
}

export interface ServiceItem {
  id: "web" | "backend" | "iot" | "creative";
  title: string;
  description: string;
  color: "lime" | "lavender" | "butter" | "coral";
  targetHref: "#web-work" | "#video-work";
}

export interface ExperiencePhoto {
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  summary: string;
  link?: string;
  photos?: ExperiencePhoto[];
}

export interface SocialLink {
  id: "linkedin" | "github" | "instagram" | "email";
  label: string;
  href: string;
}

export interface SkillItem {
  name: string;
  category: string;
  description: string;
  usedIn: string[];
}

export const navLinks: NavLink[] = [
  { name: "About", href: "#about" },
  { name: "Work", href: "#work" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export const profile = {
  shortName: "Nadhif Hafiz Pradiptya",
  fullName: "Nadhif Hafiz Pradiptya",
  pronouns: "He/Him",
  edition: "2027 Edition",
  roleBadge: "Full-Stack Developer",
  tagline:
    "I build web products, IoT systems, and visual stories that are fast, scalable, and thoughtfully crafted.",
  location: "Karawang, Indonesia",
  email: "nadhifhafiz@gmail.com",
  gmailComposeUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=nadhifhafiz@gmail.com&su=Project%20Inquiry",
  githubHandle: "github.com/nadhifhafizp",
  githubUrl: "https://github.com/nadhifhafizp",
  linkedinHandle: "linkedin.com/in/nadhif-pradiptya",
  linkedinUrl: "https://www.linkedin.com/in/nadhif-pradiptya/",
  avatar: "/images/profile/profile.jpeg",
  aboutText:
    "I'm an Informatics undergraduate at UNSIKA and full-stack developer who enjoys turning ideas into practical web, AR, and IoT applications. Alongside writing clean architecture in Next.js and Golang, I hold BNSP certifications in Video Editing and Graphic Design.",
  mottoLines: ["Code.", "Create.", "Elevate."],
  services: [
    {
      id: "web",
      title: "Web Development",
      description:
        "Responsive, fast web applications engineered with Next.js, React, and Tailwind CSS.",
      color: "lime",
      targetHref: "#web-work",
    },
    {
      id: "backend",
      title: "Backend & APIs",
      description:
        "Structured RESTful APIs, databases, and server logic with Golang, Laravel, and Supabase.",
      color: "butter",
      targetHref: "#web-work",
    },
    {
      id: "iot",
      title: "Web AR & IoT",
      description:
        "Browser-based 3D Augmented Reality (R3F, AR.js) and connected ESP32/MQTT prototypes.",
      color: "lavender",
      targetHref: "#web-work",
    },
    {
      id: "creative",
      title: "Video & Visual Design",
      description:
        "BNSP-certified short-form video clipping, kinetic captions, and crisp visual craft.",
      color: "coral",
      targetHref: "#video-work",
    },
  ] satisfies ServiceItem[],
  experience: [
    {
      period: "2026 (2.5 Months)",
      role: "Statistical Partner & Field Enumerator (Sensus Ekonomi 2026)",
      organization: "Statistics Indonesia (Badan Pusat Statistik / BPS)",
      summary:
        "Partnered with BPS as a field enumerator (Petugas Pencacah Lapangan) for the 2026 Economic Census over 2.5 months, conducting on-site business interviews, structured data verification, and accurate field reporting.",
      photos: [
        {
          src: "/images/experience/bps-se2026-1.jpg",
          alt: "On-site Economic Census 2026 interview with respondent and BPS team",
          objectPosition: "50% 50%",
        },
        {
          src: "/images/experience/bps-se2026-2.jpg",
          alt: "Field enumeration duty wearing official Petugas Sensus Ekonomi vest",
          objectPosition: "50% 55%",
        },
        {
          src: "/images/experience/bps-se2026-3.jpg",
          alt: "Official BPS Sensus Ekonomi 2026 field partner uniform",
          objectPosition: "50% 60%",
        },
      ],
    },
    {
      period: "2024",
      role: "Fullstack Golang & AI Cohort",
      organization: "Ruang Guru (Kampus Merdeka MSIB)",
      summary:
        "Completed intensive independent study covering Go backend engineering, RESTful services, and practical AI integration.",
      link: "https://drive.google.com/file/d/17wSOPCVvPqa0AH3gAwG-26eUDmYaZqYj/view",
    },
    {
      period: "2023 - Present",
      role: "Freelance Web Developer & Video Clipper",
      organization: "Independent Projects",
      summary:
        "Built interactive web apps (Anti-Neck AR, Gridify) and edited short-form TikTok podcast highlights focused on pacing and viewer retention.",
    },
    {
      period: "2023",
      role: "Web Developer (Community Program)",
      organization: "KKN Desa Sukalaksana, Bekasi",
      summary:
        "Designed and shipped the official village profile and community information website with clean SEO structure.",
    },
  ] satisfies ExperienceItem[],
  education: {
    institution: "Universitas Singaperbangsa Karawang (UNSIKA)",
    logo: "/images/brand/unsika.png",
    degree: "Bachelor of Informatics (S1 Informatika)",
    status: "Final Year Undergraduate",
    summary:
      "Completing undergraduate studies in Informatics with hands-on software engineering experience spanning full-stack web development (Ruang Guru MSIB), applied IoT prototypes (ESP32/MQTT), and browser-based 3D Augmented Reality.",
  },
  skills: [
    {
      name: "Next.js",
      category: "Full-Stack Web",
      description:
        "Primary framework for building fast, SEO-friendly web apps with App Router, server/client boundaries, image optimization, and Progressive Web App setups.",
      usedIn: ["Workshop Daisha", "TembusASN", "Anti-Neck AR", "Snaporia Booth", "Gridify"],
    },
    {
      name: "React",
      category: "Frontend UI",
      description:
        "Component-driven UI engineering for interactive flows such as tournament bracket trees, timed CAT drills, live camera previews, and modular dashboards.",
      usedIn: ["Workshop Daisha", "TembusASN", "Gridify", "Snaporia Booth"],
    },
    {
      name: "TypeScript",
      category: "Language & Safety",
      description:
        "End-to-end type safety across UI props, project schemas, bracket state machines, and exam scoring logic to catch bugs early during development.",
      usedIn: ["TembusASN", "Gridify", "Personal Portfolio"],
    },
    {
      name: "Tailwind CSS",
      category: "Styling & Design Systems",
      description:
        "Utility-first styling for responsive mobile-to-desktop layouts, custom design tokens, editorial aesthetics, and consistent visual hierarchy.",
      usedIn: ["Workshop Daisha", "TembusASN", "Desa Sukalaksana", "Snaporia Booth"],
    },
    {
      name: "Golang",
      category: "Backend Engineering",
      description:
        "Structured server-side development, RESTful API design, and backend service logic trained intensively through the Kampus Merdeka MSIB program.",
      usedIn: ["Ruang Guru MSIB (Fullstack Golang & AI)"],
    },
    {
      name: "Laravel",
      category: "Backend & Web Apps",
      description:
        "MVC web architecture, relational database migrations, authentication, and structured backend APIs for rapid full-stack delivery.",
      usedIn: ["Academic & Full-Stack Web Projects"],
    },
    {
      name: "Supabase",
      category: "Backend-as-a-Service",
      description:
        "Postgres-backed persistence, authentication, and real-time data workflows for modern web applications without heavy infrastructure boilerplate.",
      usedIn: ["Full-Stack Web & Realtime Prototypes"],
    },
    {
      name: "Three.js / R3F",
      category: "3D Web Graphics",
      description:
        "Declarative 3D rendering inside React using React-Three-Fiber to visualize interactive anatomical guides and spatial elements right in the browser.",
      usedIn: ["Anti-Neck AR"],
    },
    {
      name: "AR.js",
      category: "Web Augmented Reality",
      description:
        "Lightweight browser-based Augmented Reality tracking that overlays 3D acupressure guidance over live camera feeds without requiring native app installs.",
      usedIn: ["Anti-Neck AR"],
    },
    {
      name: "ESP32 / MQTT",
      category: "IoT & Hardware",
      description:
        "Microcontroller programming and lightweight publish/subscribe telemetry messaging to connect physical sensors with web monitoring dashboards.",
      usedIn: ["Applied IoT Prototypes (UNSIKA)"],
    },
    {
      name: "Git",
      category: "Version Control",
      description:
        "Clean branching, commit history management, and collaborative deployment workflows integrated with GitHub and Vercel.",
      usedIn: ["All Software Projects"],
    },
    {
      name: "CapCut",
      category: "Video Editing",
      description:
        "Short-form vertical editing focused on 3-second hooks, tight jump-cut pacing, audio leveling, and kinetic captions for high viewer retention.",
      usedIn: ["BNSP Video Editor", "Podcast Santai TikTok Clips"],
    },
    {
      name: "Wireshark",
      category: "Networking Analysis",
      description:
        "Packet inspection and network traffic diagnostics used to verify protocol behavior and troubleshoot connected IoT/web communication.",
      usedIn: ["Informatics & IoT Networking Lab"],
    },
    {
      name: "Graphic Design",
      category: "Visual Craft",
      description:
        "Layout hierarchy, typography pairing, color balance, and visual composition backed by national BNSP certification for both UI and social assets.",
      usedIn: ["BNSP Junior Graphic Designer", "UI & Visual Assets"],
    },
  ] satisfies SkillItem[],
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nadhif-pradiptya/",
    },
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/nadhifhafizp",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/nadhifhafizz/",
    },
    {
      id: "email",
      label: "Email via Gmail",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=nadhifhafiz@gmail.com&su=Project%20Inquiry",
    },
  ] satisfies SocialLink[],
};
