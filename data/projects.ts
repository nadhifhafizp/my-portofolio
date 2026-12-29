export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  objective: string;
  solution: string;
  techStack: string[];
  category: "Web" | "Video";
  categoryLabel: string;
  accent: "lime" | "blush" | "sky" | "lilac";
  link?: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: 8,
    title: "Workshop Daisha",
    subtitle: "PT Bridgestone Tire Indonesia",
    description:
      "Enterprise PWA for factory workshop and daisha fleet operations, unifying KPI analytics, unit repairs, preventive maintenance (PM), section requests, spare parts inventory, and role-based user access.",
    objective:
      "Centralize daily factory workshop monitoring and fleet maintenance workflows into a single installable dashboard accessible to maintenance admins and operators.",
    solution:
      "Built a modular 6-domain Progressive Web App covering KPI tracking, repair queues, scheduled PM pick-ups, modification requests, warehouse stock mutations, and RBAC account management.",
    techStack: ["Next.js", "Tailwind CSS", "PWA", "RBAC"],
    category: "Web",
    categoryLabel: "Enterprise PWA",
    accent: "blush",
    image: "/images/projects/dashboard-kpi-bridgestone.jpeg",
  },
  {
    id: 9,
    title: "TembusASN",
    subtitle: "CPNS 2026 CAT Exam Prep Platform",
    description:
      "Focused CPNS 2026 preparation platform featuring 14 SKD pillars, 15 SKB formations, automated HOTS drills (including visual Raven 3x3 matrices), 110-question CAT simulations, and national rankings.",
    objective:
      "Help CPNS candidates practice under realistic 100-minute CAT exam conditions aligned with KepmenPANRB No. 674/2026 while getting instant HOTS feedback.",
    solution:
      "Built an interactive drill and tryout platform with live TIU matrix previews, timed 110-question scoring (up to 550 max score), real-time activity tracking, and national leaderboards.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Interactive CAT"],
    category: "Web",
    categoryLabel: "EdTech Web App",
    accent: "sky",
    link: "https://tembusasn.vercel.app/",
    image: "/images/projects/tembus-asn.png",
  },
  {
    id: 1,
    title: "Anti-Neck AR",
    subtitle: "Web AR Therapy",
    description:
      "Acupressure point recommendation system using AHP decision modeling with real-time 3D Augmented Reality guidance in the browser.",
    objective:
      "Help users relieve mild neck stiffness by guiding them directly to recommended acupressure points without installing a native mobile app.",
    solution:
      "Combined Analytic Hierarchy Process (AHP) scoring with React-Three-Fiber and AR.js inside Next.js for instant camera-based 3D overlays.",
    techStack: ["Next.js", "React-Three-Fiber", "AR.js", "AHP"],
    category: "Web",
    categoryLabel: "Web AR & Health",
    accent: "lime",
    link: "https://anti-neck.vercel.app",
    image: "/images/projects/web-ar.jpeg",
  },
  {
    id: 2,
    title: "Desa Sukalaksana",
    subtitle: "Village Information Portal",
    description:
      "Public village profile and community information portal built for the KKN program with fast page loads and clean Google search indexing.",
    objective:
      "Give residents and visitors an accessible digital hub for village profiles, public updates, and local potentials.",
    solution:
      "Engineered a lightweight, mobile-first Next.js and Tailwind CSS site structured for SEO discoverability and low-bandwidth access.",
    techStack: ["Next.js", "Tailwind CSS", "SEO"],
    category: "Web",
    categoryLabel: "Civic Web",
    accent: "blush",
    link: "https://desa-sukalaksana-bekasi.vercel.app",
    image: "/images/projects/web-desa.jpeg",
  },
  {
    id: 3,
    title: "Gridify",
    subtitle: "Esports Bracket Generator",
    description:
      "Interactive tournament bracket platform supporting single elimination, double elimination, and round-robin esports formats.",
    objective:
      "Eliminate manual spreadsheet work for community tournament organizers who need instant bracket generation and match tracking.",
    solution:
      "Built modular bracket state logic and responsive match trees in Next.js and Tailwind CSS for quick setup across desktop and mobile.",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    category: "Web",
    categoryLabel: "Web App",
    accent: "sky",
    link: "https://gridify-one.vercel.app/",
    image: "/images/projects/gridify.jpeg",
  },
  {
    id: 7,
    title: "Snaporia Booth",
    subtitle: "Online Korean-Style Photobooth",
    description:
      "Browser-based aesthetic photobooth featuring 80+ viral frames, real-time camera filters, sound effects, and instant HD photostrip PNG & motion GIF downloads.",
    objective:
      "Deliver a fun, zero-signup photobooth experience directly in the browser without requiring server uploads or native app installs.",
    solution:
      "Engineered 100% client-side camera capture, live filter preview, frame compositing, and instant PNG/animated GIF rendering right on the device.",
    techStack: ["Next.js", "Tailwind CSS", "Canvas API", "WebRTC"],
    category: "Web",
    categoryLabel: "Interactive Web App",
    accent: "lilac",
    link: "https://snaporia-photobooth.vercel.app/",
    image: "/images/projects/snaporia.jpeg",
  },
  {
    id: 4,
    title: "Podcast Santai #01",
    subtitle: "TikTok Story Highlight",
    description:
      "Short-form vertical podcast cut with tight narrative pacing and dynamic animated subtitles crafted for TikTok viewer retention.",
    objective:
      "Distill long-form podcast discussions into a punchy vertical hook that captures attention in the first three seconds.",
    solution:
      "Edited rhythmic jump cuts, visual pacing cues, and legible kinetic captions in CapCut tailored for mobile-first viewing.",
    techStack: ["CapCut", "Video Editing", "Motion Captions"],
    category: "Video",
    categoryLabel: "Short-Form Video",
    accent: "lilac",
    link: "https://www.tiktok.com/@podcastsantai/video/7361401233963289874",
    image: "/images/projects/video1.jpeg",
  },
  {
    id: 5,
    title: "Podcast Santai #02",
    subtitle: "TikTok Story Highlight",
    description:
      "Retention-focused podcast highlight reel balancing crisp dialogue cuts, clean framing, and expressive typography overlays.",
    objective:
      "Keep storytelling momentum intact while condensing key moments into a shareable vertical format.",
    solution:
      "Applied structured beat-by-beat trimming, audio leveling, and readable subtitle timing in CapCut.",
    techStack: ["CapCut", "Video Editing", "Story Pacing"],
    category: "Video",
    categoryLabel: "Short-Form Video",
    accent: "lime",
    link: "https://www.tiktok.com/@podcastsantai/video/7365472087311502598",
    image: "/images/projects/video2.jpeg",
  },
  {
    id: 6,
    title: "Podcast Santai #03",
    subtitle: "TikTok Story Highlight",
    description:
      "Dynamic highlight clip engineered around conversational hooks, clean visual transitions, and mobile-safe caption hierarchy.",
    objective:
      "Deliver clear takeaway moments that perform well organically on short-form feeds without visual clutter.",
    solution:
      "Crafted tight comedic and narrative timing with clean kinetic subtitles and balanced vertical composition.",
    techStack: ["CapCut", "Video Editing", "Retention Edit"],
    category: "Video",
    categoryLabel: "Short-Form Video",
    accent: "blush",
    link: "https://www.tiktok.com/@podcastsantai/video/7361964284886174981",
    image: "/images/projects/video3.jpeg",
  },
];
