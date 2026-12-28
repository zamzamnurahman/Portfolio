import type { Localized } from "../i18n/ui";

/** One sub-problem and how the app answers it. */
export interface Solution {
  question: Localized;
  answer: Localized;
}

/** A technical choice: what was picked, what else was possible, and why. */
export interface Decision {
  choice: Localized;
  alternatives: Localized;
  reason: Localized;
}

export interface ProjectDetail {
  /** The problem in one sentence. */
  problem: Localized;
  /** The answer in one sentence. */
  solution: Localized;
  /** Background: who has the problem and what makes it hard. */
  context: Localized;
  solutions: Solution[];
  /** Main path through the app, in order. */
  flow: Localized[];

  // Only you can answer these. Empty ones are hidden on the live site and
  // shown as reminders in `npm run dev`.
  role?: Localized;
  decisions?: Decision[];
  outcome?: Localized;
  lessons?: Localized;
}

export interface Project {
  /** URL segment: /projects/<slug>/ */
  slug: string;
  title: string;
  kind: Localized;
  description: Localized;
  image: string;
  /** Background behind the image, picked from the app's own colours. */
  tint: string;
  tags: string[];
  /** Optional link to a repo, store page or demo. */
  link?: string;
  detail: ProjectDetail;
}

// TODO: check each project against what really happened, then fill in `role`,
// `decisions`, `outcome` and `lessons`. The current text is based on the project
// descriptions and on what the screenshots show.
export const projects: Project[] = [
  {
    slug: "ask-my-health",
    title: "Ask My Health",
    kind: { en: "Health chatbot, HACKFEST 2023", id: "Chatbot kesehatan, HACKFEST 2023" },
    description: {
      en: "A health app that started at HACKFEST 2023 by Google Developer Student Clubs (GDSC) Indonesia. Its main feature is online consultation powered by a chatbot.",
      id: "Aplikasi kesehatan yang mulai dikembangkan di HACKFEST 2023 oleh Google Developer Student Clubs (GDSC) Indonesia, dengan fitur utama konsultasi online berbasis chatbot.",
    },
    image: "/img/portfolio/askmyhealth.svg",
    tint: "oklch(48% 0.085 220)",
    tags: ["Flutter", "Chatbot"],
    detail: {
      problem: {
        en: "People have basic health questions, but no simple place to ask them.",
        id: "Orang punya pertanyaan dasar soal kesehatan, tetapi tidak ada tempat yang mudah untuk bertanya.",
      },
      solution: {
        en: "A chat with DoctorBot that answers questions in plain sentences.",
        id: "Percakapan dengan DoctorBot yang menjawab pertanyaan dalam kalimat biasa.",
      },
      context: {
        en: "Ask My Health began at HACKFEST 2023, run by GDSC Indonesia. A question like “What is stroke?” should not require medical vocabulary or a long search. The app had to make asking feel as ordinary as sending a message.",
        id: "Ask My Health berawal di HACKFEST 2023 yang diadakan GDSC Indonesia. Pertanyaan seperti “Apa itu stroke?” seharusnya tidak menuntut istilah medis atau pencarian panjang. Aplikasi ini harus membuat bertanya terasa sebiasa mengirim pesan.",
      },
      solutions: [
        {
          question: { en: "How does someone ask without knowing medical terms?", id: "Bagaimana orang bertanya tanpa tahu istilah medis?" },
          answer: {
            en: "The main screen is a chat. Users type a question in their own words, and the answer comes back as a message in the same conversation.",
            id: "Layar utamanya adalah percakapan. Pengguna mengetik pertanyaan dengan kata-kata sendiri, dan jawabannya kembali sebagai pesan di percakapan yang sama.",
          },
        },
        {
          question: { en: "How do you keep a health app from feeling intimidating?", id: "Bagaimana agar aplikasi kesehatan tidak terasa menakutkan?" },
          answer: {
            en: "DoctorBot, a small character in a nurse's cap, appears from the splash screen through to the chat, so users always know who they are talking to.",
            id: "DoctorBot, karakter kecil bertopi perawat, muncul dari layar pembuka hingga percakapan, sehingga pengguna selalu tahu sedang berbicara dengan siapa.",
          },
        },
        {
          question: { en: "How do new users get in quickly?", id: "Bagaimana pengguna baru bisa cepat masuk?" },
          answer: {
            en: "The welcome screen explains the app in one short paragraph and offers Google next to regular sign-in and sign-up.",
            id: "Layar sambutan menjelaskan aplikasi dalam satu paragraf pendek dan menawarkan Google di samping masuk dan daftar biasa.",
          },
        },
      ],
      flow: [
        { en: "Welcome", id: "Sambutan" },
        { en: "Sign in", id: "Masuk" },
        { en: "Ask DoctorBot", id: "Tanya DoctorBot" },
        { en: "Read the answer", id: "Baca jawaban" },
      ],
    },
  },
  {
    slug: "moshier",
    title: "MOSHIER",
    kind: { en: "Point of sale for tablets", id: "Aplikasi kasir untuk tablet" },
    description: {
      en: "Mobile Cashier, a point-of-sale (POS) app for managing finances and inventory in one place.",
      id: "Mobile Cashier, aplikasi kasir (POS) untuk mengelola keuangan dan stok barang dalam satu tempat.",
    },
    image: "/img/portfolio/moshier.svg",
    tint: "oklch(91% 0.045 28)",
    tags: ["Flutter", "Dart", "POS"],
    detail: {
      problem: {
        en: "Sales, stock and reports are hard to keep in step when each is tracked separately.",
        id: "Penjualan, stok, dan laporan sulit selaras kalau masing-masing dicatat terpisah.",
      },
      solution: {
        en: "One cashier app where transactions, products and reports share a home screen.",
        id: "Satu aplikasi kasir yang menyatukan transaksi, produk, dan laporan di satu layar utama.",
      },
      context: {
        en: "MOSHIER is short for Mobile Cashier. Its user has two jobs: serving the customer at the counter right now, and understanding how the business is doing later. The first needs speed, the second needs an overview, and both happen on the same tablet.",
        id: "MOSHIER adalah singkatan dari Mobile Cashier. Penggunanya punya dua pekerjaan: melayani pembeli di kasir saat ini, dan memahami kondisi usaha setelahnya. Yang pertama butuh kecepatan, yang kedua butuh gambaran menyeluruh, dan keduanya terjadi di tablet yang sama.",
      },
      solutions: [
        {
          question: { en: "What does a cashier need first?", id: "Apa yang paling dulu dibutuhkan kasir?" },
          answer: {
            en: "Starting a sale. “New transaction” fills the full width at the top of the home screen, larger than every other action.",
            id: "Memulai penjualan. “Transaksi baru” memenuhi lebar layar di bagian atas, lebih besar dari semua aksi lain.",
          },
        },
        {
          question: { en: "Where do the other daily tasks go?", id: "Di mana tugas harian lainnya ditempatkan?" },
          answer: {
            en: "Returns, reports, products and transaction data sit in one row of four equal tiles, each a single tap away.",
            id: "Return, laporan, produk, dan data transaksi berada dalam satu baris berisi empat tombol setara, masing-masing cukup satu ketukan.",
          },
        },
        {
          question: { en: "How does the owner see results without opening a report?", id: "Bagaimana pemilik melihat hasil tanpa membuka laporan?" },
          answer: {
            en: "A sales calendar shares the home screen with totals for the month and the selected day.",
            id: "Kalender penjualan tampil di layar utama bersama total bulan ini dan total pada tanggal yang dipilih.",
          },
        },
      ],
      flow: [
        { en: "Add products", id: "Tambah produk" },
        { en: "New transaction", id: "Transaksi baru" },
        { en: "Transaction data", id: "Data transaksi" },
        { en: "Sales report", id: "Laporan penjualan" },
      ],
    },
  },
  {
    slug: "bonshop",
    title: "Bonshop",
    kind: { en: "E-commerce for ornamental plants", id: "E-commerce tanaman hias" },
    description: {
      en: "An e-commerce app for ornamental plants, from browsing the catalog to checkout.",
      id: "Aplikasi e-commerce untuk tanaman hias, dari melihat katalog hingga checkout.",
    },
    image: "/img/portfolio/bonshop.png",
    tint: "oklch(90% 0.045 145)",
    tags: ["Flutter", "E-commerce"],
    detail: {
      problem: {
        en: "Plants are chosen by eye, and many buyers do not know their names.",
        id: "Tanaman dipilih dengan mata, dan banyak pembeli tidak tahu namanya.",
      },
      solution: {
        en: "A catalog led by photos and plant types, with a short path to the cart.",
        id: "Katalog yang mengutamakan foto dan jenis tanaman, dengan jalur singkat ke keranjang.",
      },
      context: {
        en: "Bonshop sells ornamental plants, from flowering plants to bonsai. A search box alone does not help someone who only knows what they want it to look like. The app had to support browsing first, then make buying quick once something catches the eye.",
        id: "Bonshop menjual tanaman hias, dari tanaman bunga hingga bonsai. Kotak pencarian saja tidak membantu orang yang hanya tahu seperti apa tampilan yang diinginkan. Aplikasi ini harus mendukung melihat-lihat dulu, lalu mempercepat pembelian saat ada yang menarik.",
      },
      solutions: [
        {
          question: { en: "How do you find a plant you cannot name?", id: "Bagaimana mencari tanaman yang tidak diketahui namanya?" },
          answer: {
            en: "The home screen groups plants by type, such as flowers, bonsai and foliage, and shows each one as a large photo. Search and filters are there for buyers who know what they want.",
            id: "Layar utama mengelompokkan tanaman menurut jenis, seperti bunga, bonsai, dan daun, lalu menampilkannya dengan foto besar. Pencarian dan filter tersedia bagi yang sudah tahu keinginannya.",
          },
        },
        {
          question: { en: "What helps a buyer decide?", id: "Apa yang membantu pembeli memutuskan?" },
          answer: {
            en: "The detail page puts the main photo first, followed by more photos, a quantity control and a description of the plant.",
            id: "Halaman detail menampilkan foto utama lebih dulu, lalu foto tambahan, pengatur jumlah, dan deskripsi tanaman.",
          },
        },
        {
          question: { en: "How short can the path to buying be?", id: "Sesingkat apa jalur menuju pembelian?" },
          answer: {
            en: "Plants can be added to the cart straight from the catalog. In the cart, quantities can be changed next to each item while the total stays in view.",
            id: "Tanaman bisa dimasukkan ke keranjang langsung dari katalog. Di keranjang, jumlah bisa diubah di samping setiap barang sementara totalnya tetap terlihat.",
          },
        },
      ],
      flow: [
        { en: "Onboarding", id: "Perkenalan" },
        { en: "Catalog", id: "Katalog" },
        { en: "Plant detail", id: "Detail tanaman" },
        { en: "Cart", id: "Keranjang" },
        { en: "Buy", id: "Beli" },
      ],
    },
  },
  {
    slug: "elearning-itg",
    title: "E-Learning ITG Mobile",
    kind: { en: "Mobile client for a campus LMS", id: "Aplikasi mobile untuk LMS kampus" },
    description: {
      en: "Brings the official ITG e-learning web system (LMS) to a mobile app, integrated with the existing platform.",
      id: "Mengintegrasikan sistem web E-Learning resmi ITG (LMS) ke dalam aplikasi mobile.",
    },
    image: "/img/portfolio/elearning.svg",
    tint: "oklch(89% 0.035 215)",
    tags: ["Flutter", "LMS"],
    detail: {
      problem: {
        en: "The campus LMS lived on the web, while students needed it on their phones.",
        id: "LMS kampus hanya ada di web, sedangkan mahasiswa membutuhkannya di ponsel.",
      },
      solution: {
        en: "A mobile app on top of the existing system that opens with what is due.",
        id: "Aplikasi mobile di atas sistem yang sudah ada, dibuka dengan hal yang perlu dikerjakan.",
      },
      context: {
        en: "ITG already had an official e-learning system. Replacing it was not the goal: the app had to integrate with that system and reshape its classes, materials and assignments for a small screen.",
        id: "ITG sudah punya sistem e-learning resmi. Tujuannya bukan menggantinya: aplikasi ini harus terintegrasi dengan sistem tersebut dan menata ulang kelas, materi, serta tugasnya untuk layar kecil.",
      },
      solutions: [
        {
          question: { en: "What does a student check first?", id: "Apa yang pertama kali dicek mahasiswa?" },
          answer: {
            en: "Whether anything is waiting. The home screen opens with counts of materials, assignments and evaluations.",
            id: "Apakah ada yang menunggu dikerjakan. Layar utama dibuka dengan jumlah materi, tugas, dan evaluasi.",
          },
        },
        {
          question: { en: "How do many classes fit on a small screen?", id: "Bagaimana banyak kelas muat di layar kecil?" },
          answer: {
            en: "Classes are cards in a row that scrolls sideways, each with its day and time. “See all” opens the full list, and assignments follow the same pattern.",
            id: "Kelas ditampilkan sebagai kartu yang digeser ke samping, lengkap dengan hari dan jamnya. “Lihat semua” membuka daftar penuh, dan tugas memakai pola yang sama.",
          },
        },
        {
          question: { en: "What if a student already knows what they need?", id: "Bagaimana kalau mahasiswa sudah tahu yang dicari?" },
          answer: {
            en: "Search sits at the top of the home screen, before any list.",
            id: "Pencarian berada di bagian atas layar utama, sebelum daftar apa pun.",
          },
        },
      ],
      flow: [
        { en: "Home summary", id: "Ringkasan" },
        { en: "Class", id: "Kelas" },
        { en: "Material", id: "Materi" },
        { en: "Assignment", id: "Tugas" },
      ],
    },
  },
  {
    slug: "kbti",
    title: "KBTI Mobile",
    kind: { en: "Community dictionary of tech terms", id: "Kamus istilah teknologi dari komunitas" },
    description: {
      en: "Kamus Besar Teknologi dan Informasi: a mobile dictionary of technology and information terms.",
      id: "Kamus Besar Teknologi dan Informasi berbasis aplikasi mobile.",
    },
    image: "/img/portfolio/kbti.svg",
    tint: "oklch(92% 0.06 92)",
    tags: ["Flutter", "Dart"],
    detail: {
      problem: {
        en: "Tech terms are everywhere, but clear Indonesian definitions are scattered.",
        id: "Istilah teknologi ada di mana-mana, tetapi definisi bahasa Indonesia yang jelas tersebar.",
      },
      solution: {
        en: "One searchable dictionary where definitions have an author, a category and votes.",
        id: "Satu kamus yang bisa dicari, dengan penulis, kategori, dan vote di setiap definisi.",
      },
      context: {
        en: "KBTI stands for Kamus Besar Teknologi dan Informasi, a dictionary of technology and information terms. Collecting definitions is only half the work. Readers also need to find the right one quickly and judge whether to trust it.",
        id: "KBTI adalah singkatan dari Kamus Besar Teknologi dan Informasi. Mengumpulkan definisi baru separuh pekerjaan. Pembaca juga perlu cepat menemukan yang tepat dan menilai apakah definisi itu bisa dipercaya.",
      },
      solutions: [
        {
          question: { en: "How do readers reach the right term?", id: "Bagaimana pembaca menemukan istilah yang tepat?" },
          answer: {
            en: "Term search and a category filter sit together at the top. Below them, recently added definitions give a starting point for browsing.",
            id: "Pencarian istilah dan filter kategori berada berdekatan di bagian atas. Di bawahnya, definisi yang baru ditambahkan menjadi titik awal untuk melihat-lihat.",
          },
        },
        {
          question: { en: "How can a reader judge a definition?", id: "Bagaimana pembaca menilai sebuah definisi?" },
          answer: {
            en: "Every entry shows who wrote it, when it was added and how many votes it has.",
            id: "Setiap entri menampilkan penulisnya, tanggal ditambahkan, dan jumlah vote.",
          },
        },
        {
          question: { en: "What happens after the definition is found?", id: "Apa yang terjadi setelah definisi ditemukan?" },
          answer: {
            en: "A copy button on each card lets readers take the text into their own notes or work.",
            id: "Tombol salin di setiap kartu memudahkan pembaca memakai teksnya di catatan atau tugas mereka.",
          },
        },
      ],
      flow: [
        { en: "Sign in", id: "Masuk" },
        { en: "Pick a category or search", id: "Pilih kategori atau cari" },
        { en: "Read the definition", id: "Baca definisi" },
        { en: "Copy", id: "Salin" },
      ],
    },
  },
];
