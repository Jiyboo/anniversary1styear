import { CardData } from '../types';

/**
 * ==============================================================================
 * FOREVERCARD — BERKAS KONFIGURASI UTAMA (EDISI ANNIVERSARY 1 TAHUN)
 * ==============================================================================
 * Seluruh teks, nama, tanggal, foto, pertanyaan kuis, dan paragraf surat cinta
 * dikonfigurasi di dalam SATU berkas ini.
 *
 * Panduan penyesuaian kartu anniversary:
 * 1. Ubah recipientName dan senderName
 * 2. Atur daysTogether dan anniversaryDate
 * 3. Perbarui foto linimasa dan label pencapaian
 * 4. Sesuaikan pertanyaan kuis anniversary hubungan
 * 5. Personalisasikan paragraf surat anniversary 1 tahun di bagian akhir
 *
 * Seluruh konten di aplikasi akan diperbarui secara otomatis dari sini!
 * ==============================================================================
 */

export const INITIAL_CARD_DATA: CardData = {
  // ----------------------------------------------------------------------------
  // 1. NAMA PRIBADI & PENGHITUNG ANNIVERSARY
  // ----------------------------------------------------------------------------
  recipientName: 'Mujianti',
  senderName: 'Afsal Maulana',
  senderSignature: 'Dengan segenap cinta, Afsal Maulana',
  anniversaryDate: '30 Desember 2025',
  daysTogether: 365,
  anniversaryBadgeText: '1 Tahun • 365 Hari Bersama',

  // ----------------------------------------------------------------------------
  // 2. LAYAR SAMPUL
  // ----------------------------------------------------------------------------
  coverTitle: 'Satu Tahun Bersamamu',
  coverSubtitle: '365 hari penuh tawa, obrolan larut malam, dan rasa sayang yang kian tumbuh setiap hari. Mari kita ulang kembali perjalanan kita bersama...',

  // ----------------------------------------------------------------------------
  // 3. LAYAR PERTANYAAN INTERAKTIF
  // ----------------------------------------------------------------------------
  questionTitle: 'Apakah kamu akan memilihku lagi dari awal?',
  questionSubtitleInitial: 'Setelah 365 hari bersama, Mujianti... hanya ada dua pilihan.',
  questionSubtitleDodge: 'Di lubuk hatimu, kamu tahu hanya ada satu jawaban yang tepat.',
  questionYesText: 'YA, SERIBU KALI PUN!',
  questionNoTexts: [
    'Tidak',
    'Setelah 365 hari?!',
    'Pikirkan lagi!',
    'Terlalu lambat!',
    'Usaha yang bagus!',
    'Ups, opsi Tidak tidak ditemukan',
    'Tidak bisa disentuh!',
    'Tekan Ya saja!',
  ],

  // ----------------------------------------------------------------------------
  // 4. LINIMASA KENANGAN & GALERI
  // ----------------------------------------------------------------------------
  galleryTitle: 'Perjalanan Kita Setahun Terakhir',
  gallerySubtitle: 'Dari sapaan pertama yang canggung hingga 365 hari di sisimu, setiap bab terasa istimewa.',
  galleryContinueButtonText: 'Lanjut ke Kuis 1 Tahun Kita',
  milestones: [
    {
      id: 1,
      title: 'Pertama kali bertemu',
      date: '20 Maret 2025',
      description: 'Siang hari saat bermain telegram karena bosan aku bertemu dengan dirimu yang awalnya aku anggap kita tidak akan bisa meenjadi seperti sekarang',
      photoId: 1,
    },
    {
      id: 2,
      title: 'Telepon pertam',
      date: '12 Juni 2025',
      description: 'Aku Mengajak kamu untuk telepon untuk pertama kali nya saat itu kamu tidak percaya diri tapi aku memaksa mu dan akhirnya kamu memberanikan diri',
      photoId: 2,
    },
    {
      id: 3,
      title: 'Berpacaran',
      date: '31 Desember 2025',
      description: 'Di bawah langit yang masih pagi bangat kamu bertanya teeentang status hubungan kita dan aku akhirnya memberanikan diri untuk menyatakan peerasaanku pada dirimu',
      photoId: 3,
    },
    {
      id: 4,
      title: 'Peertama kali bertatap muka',
      date: '28 Juni 2026',
      description: 'Setelah banyak rencana dan banyak pengunduran waktu akhirnya kita bertemu dan bertatap muka untuk yang pertama kali nya hal teerseebut meembuatku sangat senang saat bertatap  muka dengan kamu',
      photoId: 4,
    },
    {
      id: 5,
      title: 'Kencan pertama',
      date: '29 Juni 2026',
      description: 'Kencan Pertama di sebuah curug yang indah ddadn bagus di tambah dirimu yang begitu cantik membuat aku lupa akan capeknya perjalanan menuju keesana',
      photoId: 5,
    },
    {
      id: 6,
      title: 'Hari ini, 1 Tahun',
      date: '31 Desember 2026 • 365 Hari',
      description: '365 hari mencintaimu—tahun terbaik dalam hidupku, sekaligus bab pembuka untuk selamanya.',
      photoId: 6,
    },
  ],
  photos: [
    {
      id: 1,
      imageUrl: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&auto=format&fit=crop&q=80',
      caption: 'Kafe saat hujan ketika kopi berubah menjadi empat jam obrolan seolah kita sudah saling kenal lama.',
      date: '14 Oktober 2025',
      location: 'Little Corner Cafe',
      milestoneId: 1,
      rotation: -2.5,
    },
    {
      id: 2,
      imageUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&auto=format&fit=crop&q=80',
      caption: 'Menyusuri pantai dengan angin sejuk menerpa wajah, bergandengan tangan, dan enggan mengakhiri malam.',
      date: '20 Januari 2026',
      location: 'Sunset Cove Beach',
      milestoneId: 2,
      rotation: 3.2,
    },
    {
      id: 3,
      imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
      caption: 'Kembang api, bisikan pelan, dan momen saat kita resmi bersama. Keputusan terbaik dalam hidupku.',
      date: '18 Maret 2026',
      location: 'Pine Ridge Overlook',
      milestoneId: 3,
      rotation: -1.8,
    },
    {
      id: 4,
      imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop&q=80',
      caption: 'Liburan akhir pekan pertama kita: salah belok yang mengundang tawa, camilan enak, dan bernyanyi sepanjang jalan.',
      date: '5 Juni 2026',
      location: 'Highland Pass',
      milestoneId: 4,
      rotation: 2.1,
    },
    {
      id: 5,
      imageUrl: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800&auto=format&fit=crop&q=80',
      caption: 'Bunga segar di hari Selasa yang biasa demi melihat senyummu menerangi seluruh ruangan.',
      date: '12 Agustus 2026',
      location: 'Ruang Favorit Kita',
      milestoneId: 5,
      rotation: -3.0,
    },
    {
      id: 6,
      imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&auto=format&fit=crop&q=80',
      caption: 'Hari ini genap 1 tahun, 365 hari, dan hatiku sepenuhnya milikmu lebih dari sebelumnya.',
      date: 'Hari Ini • Anniversary 1 Tahun',
      location: 'Di Sini Bersamamu',
      milestoneId: 6,
      rotation: 1.5,
    },
  ],

  // ----------------------------------------------------------------------------
  // 5. KUIS SINGKAT ANNIVERSARY 1 TAHUN
  // ----------------------------------------------------------------------------
  quizTitle: 'Kenangan Manis 1 Tahun Kita',
  quizQuestions: [
    {
      id: 1,
      question: 'Di mana tempat kencan pertama kita yang paling membuat kita berdebar saat berjalan berdua?',
      options: [
        'Sunset Cove Beach, berjalan di tepi pantai sambil merasakan udara dingin bersama',
        'Kafe di sudut kota tempat kita mengobrol berjam-jam',
        'Bioskop saat kita menonton film namun kurang fokus',
        'Taman kota berjalan sore sambil menikmati minuman',
      ],
      correctIndex: 0,
      correctExplanation: 'Tepat sekali! Sunset Cove Beach—udara pantainya dingin, tetapi genggaman tangan kita terasa hangat.',
      wrongExplanation: 'Masa kamu lupa? Coba ingat kembali kenangan kencan pertama kita lalu pilih lagi.',
      emoji: '🌊',
    },
    {
      id: 2,
      question: 'Di mana momen paling berkesan saat kita resmi bersama di bawah langit berbintang?',
      options: [
        'Restoran atap gedung sambil menikmati pemandangan kota',
        'Pine Ridge Overlook saat kita menyalakan kembang api berdua',
        'Dermaga danau saat kita duduk bersama di malam hari',
        'Di dalam mobil sambil mendengarkan lagu favorit',
      ],
      correctIndex: 1,
      correctExplanation: 'Benar sekali! Momen kembang api di Pine Ridge Overlook adalah salah satu keputusan terbaik dalam hidupku.',
      wrongExplanation: 'Yakin dengan pilihan itu? Coba tebak lagi momen saat kita resmi bersama.',
      emoji: '✨',
    },
    {
      id: 3,
      question: 'Hal paling berkesan saat perjalanan darat pertama kita ke Highland Pass adalah?',
      options: [
        'Ban mobil kempes di tengah jalan menjelang matahari terbenam',
        'Seluruh bekal camilan tumpah di kursi belakang',
        'Salah arah hingga tersesat, namun berubah menjadi sesi bernyanyi bersama di mobil',
        'Kamera tertinggal sehingga harus memutar balik jauh',
      ],
      correctIndex: 2,
      correctExplanation: 'Betul sekali! Meski sempat tersesat, lagu favorit dan tawa kita membuat perjalanan itu tak terlupakan.',
      wrongExplanation: 'Masa petualangan pertama kita terlupakan? Coba pilih kenangan yang tepat.',
      emoji: '🚗',
    },
    {
      id: 4,
      question: 'Kejutan apa yang datang tiba-tiba di hari Selasa yang santai tanpa alasan khusus?',
      options: [
        'Buket bunga segar yang dikirim hanya untuk melihat senyummu',
        'Kotak cokelat favorit yang diantar ke rumah',
        'Pesanan kopi susu kesukaan saat lelah bekerja',
        'Kartu ucapan yang terselip di dalam tas',
      ],
      correctIndex: 0,
      correctExplanation: 'Benar! Membuatmu tersenyum tidak pernah membutuhkan alasan atau tanggal khusus di kalender.',
      wrongExplanation: 'Coba ingat kembali kejutan bunga tersebut dan pilih jawaban yang sesuai.',
      emoji: '🌸',
    },
  ],
  quizResultTitle: '1 Tahun Bersama, Cinta Kita Selalu Terjaga',
  quizResultDescription: '365 hari penuh tawa, kasih sayang, dan ribuan momen berharga. Tidak ada jarak atau waktu yang mengurangi rasa sayang ini, Mujianti.',
  quizResultVerdict: 'Terverifikasi 100% Serasi untuk Melangkah Bersama',
  quizContinueButtonText: 'Buka Surat Cinta Anniversary',

  // ----------------------------------------------------------------------------
  // 6. SURAT PENUTUP ANNIVERSARY 1 TAHUN
  // ----------------------------------------------------------------------------
  letterTitle: 'Untukmu, Setelah Satu Tahun Bersama',
  letterGreeting: 'Mujianti tersayang,',
  letterParagraphs: [
    'Rasanya baru kemarin kita berbagi senyum pertama yang penuh gugup, namun menjalani hari bersamamu kini terasa sealami dan sepenting bernapas. Tepat 365 hari yang lalu, langkah kita bertemu menjadi sesuatu yang luar biasa.',
    'Menengok satu tahun ke belakang, kenangan favoritku bukan hanya pencapaian besar, melainkan momen-momen tenang yang berharga: berkendara larut malam dengan alunan musik, lelucon kecil yang hanya kita pahami, serta kenyamanan sederhana saat duduk berdampingan dalam diam.',
    'Kamu telah mengajarkanku arti merasa benar-benar dipahami, dihargai, dan aman. Di setiap pasang surut, kesabaran, kehangatan, dan humor lembutmu selalu menjadi tempatku berpulang.',
    'Orang bilang waktu berlalu cepat saat kita bahagia, tetapi bersamamu setiap hari terasa begitu bermakna. Dari sekian banyak orang di dunia ini, memilihmu—dan dipilih olehmu—tetap menjadi kehormatan terbesar dalam hidupku.',
    'Terima kasih atas 365 hari penuh cinta tanpa syarat, tawa yang menular, dan kehangatan yang tak berkesudahan. Tahun pertama hanyalah bab pembuka, dan aku menantikan seluruh perjalanan kita ke depan.',
  ],
  letterAnniversaryBlessingTitle: 'Selamat Anniversary ke-1, Mujianti!',
  letterAnniversaryBlessingSubtitle: 'Untuk 365 hari mencintaimu, dan seluruh tahun yang akan kita jalani bersama.',
  letterSignOffLabel: 'Selalu dan selamanya untukmu,',
};
