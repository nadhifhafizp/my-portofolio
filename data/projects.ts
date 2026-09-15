export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  category: 'Web Development' | 'Creative';
  link: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Web AR Terapi Pegal Ringan',
    description: 'Sistem rekomendasi titik pijat menggunakan metode AHP dengan visualisasi 3D berbasis Augmented Reality menggunakan React-Three-Fiber dan AR.js.',
    techStack: ['Next.js', 'R3F', 'AR.js'],
    category: 'Web Development',
    link: 'https://anti-neck.vercel.app', 
    image: '/web-ar.jpeg'
  },
  {
    id: 2,
    title: 'Website Desa Sukalaksana',
    description: 'Sistem informasi dan profil desa yang dikembangkan untuk program KKN agar mudah diakses dan terindeks dengan baik di Google.',
    techStack: ['Next.js', 'Tailwind CSS'],
    category: 'Web Development',
    link: 'https://desa-sukalaksana-bekasi.vercel.app', 
    image: '/web-desa.jpeg'
  },
  {
    id: 3,
    title: 'Gridify - Bracket Esports Generator',
    description: 'Platform Pembuatan bracket turnamen esports yang interaktif dan mudah digunakan, memungkinkan pengguna untuk membuat dan mengelola turnamen dengan berbagai format seperti single elimination, double elimination, dan round-robin.',
    techStack: ['Next.js', 'Tailwind CSS'],
    category: 'Web Development',
    link: 'https://gridify-one.vercel.app/',
    image: '/gridify.jpeg'
  },
  {
    id: 4,
    title: 'Podcast Santai - Story Highlight Clip',
    description: 'Video podcast pendek dengan editing dinamis dan subtitle interaktif untuk meningkatkan engagement penonton di TikTok. Fokus pada pemotongan momen penting agar pesan tersampaikan secara singkat dan menarik.',
    techStack: ['CapCut', 'Video Editing'],
    category: 'Creative',
    link: 'https://www.tiktok.com/@podcastsantai/video/7361401233963289874',
    image: '/video1.jpeg'
  },
  {
    id: 5,
    title: 'Podcast Santai - Story Highlight Clip',
    description: 'Video podcast pendek dengan editing dinamis dan subtitle interaktif untuk meningkatkan engagement penonton di TikTok. Fokus pada pemotongan momen penting agar pesan tersampaikan secara singkat dan menarik.',
    techStack: ['CapCut', 'Video Editing'],
    category: 'Creative',
    link: 'https://www.tiktok.com/@podcastsantai/video/7365472087311502598',
    image: '/video2.jpeg'
  },
  {
    id: 6,
    title: 'Podcast Santai - Story Highlight Clip',
    description: 'Video podcast pendek dengan editing dinamis dan subtitle interaktif untuk meningkatkan engagement penonton di TikTok. Fokus pada pemotongan momen penting agar pesan tersampaikan secara singkat dan menarik.',           
    techStack: ['CapCut', 'Video Editing'],
    category: 'Creative',
    link: 'https://www.tiktok.com/@podcastsantai/video/7361964284886174981',
    image: '/video3.jpeg'
  }
];

export const webProjects = projects.filter(p => p.category === 'Web Development');
export const videoProjects = projects.filter(p => p.category === 'Creative');