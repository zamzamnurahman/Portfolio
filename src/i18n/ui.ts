export const languages = {
  en: "English",
  id: "Indonesia",
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

/** Content that differs per language. */
export type Localized = Record<Lang, string>;

export const ui = {
  en: {
    "meta.title": "Zamzam Nurahman | Mobile Software Engineer",
    "meta.description":
      "Portfolio of Zamzam Nurahman, a mobile software engineer building Android, iOS and Flutter apps.",

    "nav.projects": "Projects",
    "nav.stack": "Stack",
    "nav.experience": "Experience",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.switch": "Switch language",
    "nav.dark": "Dark mode",

    "hero.cta.primary": "See my projects",
    "hero.cta.secondary": "Get in touch",
    "hero.connect": "Connect",

    "projects.title": "Projects",
    "projects.subtitle": "Apps I have designed and built, from e-commerce to health and point of sale.",
    "projects.read": "View details",

    "project.back": "All projects",
    "project.about": "About the project",
    "project.problem": "Problem",
    "project.solution": "Solution",
    "project.role": "My role",
    "project.process": "Challenges and solutions",
    "project.flow": "How it is used",
    "project.decisions": "Technical decisions",
    "project.alternatives": "Also considered",
    "project.outcome": "The result",
    "project.lessons": "What I learned",
    "project.visit": "Open the project",
    "project.next": "Next project",
    "project.imageAlt": "Screens from {title}",

    "stack.title": "Technology stack",
    "stack.subtitle": "The languages, frameworks and tools I work with.",

    "experience.title": "Experience",
    "experience.subtitle": "Where I have worked, learned and built things.",
    "experience.present": "Present",

    "about.title": "A little about me",

    "contact.title": "Let's build something.",
    "contact.subtitle":
      "Have a project, an idea or just want to say hello? Send me a message and I will get back to you.",
    "contact.name": "Full name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.trap": "Leave this field empty",
    "contact.send": "Send message",
    "contact.sending": "Sending…",
    "contact.success": "Thank you! Your message has been sent.",
    "contact.error": "Something went wrong. Please try again or reach me on social media.",

    "footer.built": "Built with",
    "footer.and": "and",
    "footer.top": "Back to top",

    "404.title": "Page not found",
    "404.body": "The page you are looking for does not exist.",
    "404.home": "Back to home",
  },
  id: {
    "meta.title": "Zamzam Nurahman | Mobile Software Engineer",
    "meta.description":
      "Portfolio Zamzam Nurahman, mobile software engineer yang membangun aplikasi Android, iOS, dan Flutter.",

    "nav.projects": "Proyek",
    "nav.stack": "Teknologi",
    "nav.experience": "Pengalaman",
    "nav.about": "Tentang",
    "nav.contact": "Kontak",
    "nav.switch": "Ganti bahasa",
    "nav.dark": "Mode gelap",

    "hero.cta.primary": "Lihat proyek",
    "hero.cta.secondary": "Hubungi saya",
    "hero.connect": "Terhubung",

    "projects.title": "Proyek",
    "projects.subtitle": "Aplikasi yang saya rancang dan bangun, dari e-commerce hingga kesehatan dan kasir.",
    "projects.read": "Lihat detail",

    "project.back": "Semua proyek",
    "project.about": "Tentang proyek",
    "project.problem": "Masalah",
    "project.solution": "Solusi",
    "project.role": "Peran saya",
    "project.process": "Tantangan dan solusi",
    "project.flow": "Alur penggunaan",
    "project.decisions": "Keputusan teknis",
    "project.alternatives": "Pilihan lain",
    "project.outcome": "Hasil",
    "project.lessons": "Pelajaran",
    "project.visit": "Buka proyek",
    "project.next": "Proyek berikutnya",
    "project.imageAlt": "Tampilan layar {title}",

    "stack.title": "Teknologi",
    "stack.subtitle": "Bahasa, framework, dan tools yang saya kuasai.",

    "experience.title": "Pengalaman",
    "experience.subtitle": "Tempat saya bekerja, belajar, dan membangun sesuatu.",
    "experience.present": "Sekarang",

    "about.title": "Sedikit tentang saya",

    "contact.title": "Mari bangun sesuatu.",
    "contact.subtitle":
      "Punya proyek, ide, atau sekadar ingin menyapa? Kirim pesan dan saya akan segera membalas.",
    "contact.name": "Nama lengkap",
    "contact.email": "Email",
    "contact.message": "Pesan",
    "contact.trap": "Biarkan kolom ini kosong",
    "contact.send": "Kirim pesan",
    "contact.sending": "Mengirim…",
    "contact.success": "Hatur nuhun! Pesan Anda sudah terkirim.",
    "contact.error": "Terjadi kesalahan. Silakan coba lagi atau hubungi saya lewat media sosial.",

    "footer.built": "Dibuat dengan",
    "footer.and": "dan",
    "footer.top": "Kembali ke atas",

    "404.title": "Halaman tidak ditemukan",
    "404.body": "Halaman yang Anda cari tidak ada.",
    "404.home": "Kembali ke beranda",
  },
} as const;

export type UIKey = keyof (typeof ui)[typeof defaultLang];

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** Project page path: "/projects/<slug>/" or "/id/projects/<slug>/". */
export function projectPath(lang: Lang, slug: string): string {
  return `${homePath(lang)}projects/${slug}/`;
}

/** Home path for a language: "/" for the default language, "/id/" otherwise. */
export function homePath(lang: Lang): string {
  return lang === defaultLang ? "/" : `/${lang}/`;
}

export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "id" : "en";
}
