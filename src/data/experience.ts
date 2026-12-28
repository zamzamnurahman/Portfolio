import type { Lang, Localized } from "../i18n/ui";

export interface Experience {
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM". Leave undefined for a current position ("Present"). */
  end?: string;
  company: string;
  /** Square logo in public/img/logo. */
  logo: string;
  role: Localized;
  location?: Localized;
  points: Localized[];
}

export interface ExperienceGroup {
  title: Localized;
  items: Experience[];
}

// Source: CV 2026. Newest first within each group.
export const experienceGroups: ExperienceGroup[] = [
  {
    title: { en: "Work", id: "Pekerjaan" },
    items: [
      {
        start: "2024-06",
        company: "PT Sarana Digital Ritel",
        logo: "/img/logo/sarana-digital-ritel.webp",
        role: { en: "Mobile Developer", id: "Mobile Developer" },
        location: { en: "Bandung, Indonesia", id: "Bandung, Indonesia" },
        points: [
          {
            en: "Develop and maintain a white-label mobile booking engine used by 59 hotels on iOS and Android from a single codebase.",
            id: "Mengembangkan dan memelihara mobile booking engine white-label yang digunakan 59 hotel di iOS dan Android dari satu codebase.",
          },
          {
            en: "Built a configuration-based architecture: each hotel is customised through its API service configuration, so new hotels can be added without a separate codebase.",
            id: "Membangun arsitektur berbasis konfigurasi: tiap hotel disesuaikan lewat konfigurasi service API-nya, sehingga hotel baru bisa ditambahkan tanpa codebase terpisah.",
          },
          {
            en: "Turn UI/UX designs into responsive screens with smooth interactions.",
            id: "Mengimplementasikan desain UI/UX menjadi tampilan yang responsif dengan interaksi yang mulus.",
          },
          {
            en: "Integrate backend APIs and work with the design, backend and QA teams so features match their specifications.",
            id: "Mengintegrasikan API backend dan berkolaborasi dengan tim desain, backend, dan QA agar fitur sesuai spesifikasi.",
          },
          {
            en: "Set up CI/CD pipelines that automate builds and releases to the Google Play Store and Apple App Store.",
            id: "Menyiapkan pipeline CI/CD untuk mengotomatiskan build dan publikasi rilis ke Google Play Store dan Apple App Store.",
          },
          {
            en: "Fully responsible for the app listings on both stores, including metadata, screenshots and review submissions.",
            id: "Bertanggung jawab penuh atas listing aplikasi di kedua store, termasuk metadata, screenshot, dan pengajuan review.",
          },
        ],
      },
      {
        start: "2024-01",
        end: "2024-04",
        company: "PT Berani Digital Indonesia",
        logo: "/img/logo/berani-digital.webp",
        role: { en: "Mobile Software Engineer", id: "Mobile Software Engineer" },
        location: { en: "Jakarta (Hybrid), Indonesia", id: "Jakarta (Hybrid), Indonesia" },
        points: [
          {
            en: "Implemented new features in the company's mobile app as part of the development team.",
            id: "Mengimplementasikan fitur baru pada aplikasi mobile perusahaan sebagai bagian dari tim pengembang.",
          },
          {
            en: "Took part in code reviews and technical discussions with other developers.",
            id: "Terlibat dalam code review dan diskusi teknis bersama developer lain.",
          },
        ],
      },
    ],
  },
  {
    title: { en: "Training and programs", id: "Pelatihan dan program" },
    items: [
      {
        start: "2023-07",
        end: "2023-12",
        company: "Generasi GIGIH 3.0 by GoTo",
        logo: "/img/logo/goto.webp",
        role: { en: "Mobile Engineering Track", id: "Mobile Engineering Track" },
        points: [
          {
            en: "Completed an intensive Android development program with an Android app as the capstone project.",
            id: "Menyelesaikan program intensif pengembangan Android dengan capstone project berupa aplikasi Android.",
          },
        ],
      },
      {
        start: "2023-01",
        end: "2023-07",
        company: "Bangkit Academy by Google, GoTo & Traveloka",
        logo: "/img/logo/bangkit.webp",
        role: { en: "Machine Learning Path", id: "Machine Learning Path" },
        points: [
          {
            en: "Studied machine learning with Python and TensorFlow, with a team capstone project on an environmental problem.",
            id: "Mempelajari machine learning dengan Python dan TensorFlow; capstone project tim untuk masalah lingkungan.",
          },
        ],
      },
    ],
  },
  {
    title: { en: "Education", id: "Pendidikan" },
    items: [
      {
        start: "2020-09",
        end: "2025-10",
        company: "Institut Teknologi Garut",
        logo: "/img/logo/itg.webp",
        role: { en: "Bachelor of Informatics", id: "Sarjana Informatika" },
        points: [{ en: "GPA 3.65 / 4.00", id: "IPK 3,65 / 4,00" }],
      },
    ],
  },
];

/** Flat list of every entry. */
export const experience: Experience[] = experienceGroups.flatMap((g) => g.items);

/** e.g. "Jun 2024 – Sekarang" */
export function formatPeriod(item: Experience, lang: Lang, present: string): string {
  const month = (value: string) =>
    new Intl.DateTimeFormat(lang, { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}-01`));
  return `${month(item.start)} – ${item.end ? month(item.end) : present}`;
}
