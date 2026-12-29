export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  link: string;
}

export const certificates: Certificate[] = [
  {
    id: 1,
    title: "Fullstack Golang & AI: Principles to Practical Apps",
    issuer: "Ruang Guru (Kampus Merdeka)",
    date: "2024",
    link: "https://drive.google.com/file/d/17wSOPCVvPqa0AH3gAwG-26eUDmYaZqYj/view",
  },
  {
    id: 2,
    title: "BNSP Certified Video Editor",
    issuer: "National Professional Certification Agency (BNSP)",
    date: "2023",
    link: "https://drive.google.com/file/d/1k9mK83eBjaTsYuslTCNLj9KSp2PTZn7E/view?usp=sharing",
  },
  {
    id: 3,
    title: "BNSP Certified Junior Graphic Designer",
    issuer: "National Professional Certification Agency (BNSP)",
    date: "2023",
    link: "https://drive.google.com/file/d/17qRzoQYyP_1JfrqkKgXLL364LkZAhC_2/view?usp=drive_link",
  },
];
