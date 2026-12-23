
import { CardData } from '../types';

/**
 * ==============================================================================
 * FOREVERCARD — ANNIVERSARY 1 TAHUN
 * Untuk Mujianti, dari Afsal Maulana.
 *
 * Seluruh konten anniversary dikonfigurasi dalam satu file ini.
 * Tema utama: perjalanan cinta, kenangan, rasa syukur, dan harapan untuk masa depan.
 * ==============================================================================
 */

export const INITIAL_CARD_DATA: CardData = {
  // ----------------------------------------------------------------------------
  // 1. IDENTITAS & PENGHITUNG ANNIVERSARY
  // ----------------------------------------------------------------------------
  recipientName: 'Mujianti',
  senderName: 'Afsal Maulana',
  senderSignature: 'Dengan penuh cinta dan ketulusan, Afsal Maulana',
  anniversaryDate: '31 Desember 2026',
  daysTogether: 365,
  anniversaryBadgeText: '1 Tahun • 365 Hari Penuh Cerita',

  // ----------------------------------------------------------------------------
  // 2. HALAMAN SAMPUL
  // ----------------------------------------------------------------------------
  coverTitle: '365 Hari, dan Aku Masih Memilihmu',
  coverSubtitle:
    'Siapa sangka, sebuah pertemuan sederhana di dunia maya bisa membawa kita sejauh ini? Dari dua orang asing yang awalnya hanya saling menyapa, kini kita punya begitu banyak cerita untuk dikenang. Mari kita lihat kembali perjalanan indah yang telah kita lalui bersama.',

  // ----------------------------------------------------------------------------
  // 3. PERTANYAAN INTERAKTIF
  // ----------------------------------------------------------------------------
  questionTitle: 'Kalau Bisa Mengulang dari Awal, Maukah Kamu Memilihku Lagi?',
  questionSubtitleInitial:
    'Setelah semua cerita, tawa, jarak, dan perjalanan yang kita lalui selama 365 hari ini, aku ingin tahu satu hal, Mujianti...',
  questionSubtitleDodge:
    'Aku tahu perjalanan kita tidak selalu sempurna. Tapi jauh di dalam hati, semoga kamu masih punya jawaban yang sama.',
  questionYesText: 'TENTU! AKU PILIH KAMU LAGI ❤️',
  questionNoTexts: [
    'Tidak',
    'Yakin dengan jawaban itu?',
    'Coba pikirkan sekali lagi!',
    'Masa setelah sejauh ini?',
    'Aku masih menunggu jawabanmu!',
    'Sepertinya tombol ini sedang bermasalah 😆',
    'Ups, sepertinya kamu harus memilih yang lain!',
    'Kalau begitu, pilih YA, sayang! ❤️',
  ],

  // ----------------------------------------------------------------------------
  // 4. LINIMASA PERJALANAN & GALERI KENANGAN
  // ----------------------------------------------------------------------------
  galleryTitle: 'Cerita Kita, dari Awal Hingga Hari Ini',
  gallerySubtitle:
    'Setiap hubungan punya cerita. Dan inilah cerita kita, dimulai dari sebuah pertemuan yang tidak pernah aku sangka akan menjadi salah satu bagian terpenting dalam hidupku.',
  galleryContinueButtonText: 'Lanjut, Kenang Lagi Cerita Kita ❤️',

  milestones: [
    {
      id: 1,
      title: 'Awal dari Sebuah Pertemuan',
      date: '20 Maret 2025',
      description:
        'Awalnya, aku hanya sedang menghabiskan waktu karena bosan dengan bermain Telegram. Tanpa rencana dan tanpa ekspektasi apa pun, aku bertemu denganmu. Saat itu, aku sama sekali tidak menyangka bahwa seseorang yang awalnya hanya orang asing bisa menjadi sosok yang begitu berarti dalam hidupku.',
      photoId: 1,
    },
    {
      id: 2,
      title: 'Suara yang Pertama Kali Kudengar',
      date: '12 Juni 2025',
      description:
        'Hari itu aku mengajakmu untuk pertama kalinya melakukan panggilan telepon. Aku masih ingat bagaimana kamu terlihat malu dan kurang percaya diri. Setelah sedikit membujukmu, akhirnya kamu memberanikan diri. Dari percakapan sederhana itu, kita mulai mengenal satu sama lain lebih dekat.',
      photoId: 2,
    },
    {
      id: 3,
      title: 'Saat Kita Memutuskan untuk Bersama',
      date: '31 Desember 2025',
      description:
        'Pagi itu, seperti biasanya, kita menghabiskan waktu dengan menelepon. Sampai akhirnya kamu menanyakan sebenarnya hubungan kita ini apa. Pertanyaan sederhana itu membuatku memberanikan diri untuk mengungkapkan perasaanku. Dan sejak saat itu, aku ingin menjalani cerita ini bukan lagi sebagai dua orang yang sekadar saling mengenal, tetapi sebagai pasangan.',
      photoId: 3,
    },
    {
      id: 4,
      title: 'Akhirnya, Kita Bertemu',
      date: '28 Juni 2026',
      description:
        'Setelah sekian banyak rencana, penantian, dan waktu yang sempat tertunda, akhirnya tiba juga hari ketika aku bisa melihatmu secara langsung. Rasanya sulit menjelaskan bagaimana bahagianya aku saat itu. Kamu yang selama ini hanya bisa kulihat melalui layar, akhirnya berdiri tepat di hadapanku. Dan ternyata, kamu jauh lebih cantik dari yang pernah kubayangkan.',
      photoId: 4,
    },
    {
      id: 5,
      title: 'Petualangan dan Kencan Pertama Kita',
      date: '29 Juni 2026',
      description:
        'Keesokan harinya, kita memutuskan untuk pergi bersama ke Curug Citambur. Perjalanannya memang cukup jauh, melelahkan, dan jalan yang kita lalui tidak selalu bersahabat. Tetapi anehnya, semua rasa lelah itu terasa tidak berarti karena aku menjalaninya bersamamu. Pemandangan yang indah memang menyenangkan, tetapi bagiku, bagian terbaik dari perjalanan itu adalah bisa menghabiskan waktu berdua denganmu.',
      photoId: 5,
    },
    {
      id: 6,
      title: 'Hari Ini, Satu Tahun Cerita Kita',
      date: '31 Desember 2026 • 365 Hari',
      description:
        'Tidak terasa, sudah satu tahun kita menjalani hubungan ini. Ada banyak hal yang telah kita lewati, banyak cerita yang tercipta, dan begitu banyak kenangan yang ingin terus kusimpan. Terima kasih karena sudah menjadi bagian dari perjalanan hidupku. Hari ini bukan akhir dari cerita kita, melainkan satu bab yang berhasil kita lalui bersama dan awal dari banyak cerita lainnya.',
      photoId: 6,
    },
  ],

  photos: [
    {
      id: 1,
      imageUrl: '/images/first.png',
      caption:
        'Semua bermula dari rasa bosan dan sebuah obrolan anonim di Telegram. Tidak pernah terbayangkan bahwa pertemuan sederhana ini akan membawa kita sampai sejauh sekarang.',
      date: '20 Maret 2025',
      location: 'Telegram',
      milestoneId: 1,
      rotation: -2.5,
    },
    {
      id: 2,
      imageUrl: '/images/call.jpg',
      caption:
        'Panggilan telepon pertama kita. Aku masih ingat kamu yang awalnya malu-malu, sampai akhirnya kita semakin terbiasa mendengar suara satu sama lain dan mulai melakukan video call.',
      date: '12 Juni 2025',
      location: 'Instagram',
      milestoneId: 2,
      rotation: 3.2,
    },
    {
      id: 3,
      imageUrl: '/images/pacaran.jpg',
      caption:
        'Pagi yang tidak akan mudah kulupakan. Dari obrolan biasa, muncul sebuah pertanyaan tentang hubungan kita. Hari itu aku memberanikan diri untuk mengatakan bahwa aku ingin menjadikanmu lebih dari sekadar seseorang yang dekat denganku.',
      date: '31 Desember 2025',
      location: 'WhatsApp',
      milestoneId: 3,
      rotation: -1.8,
    },
    {
      id: 4,
      imageUrl: '/images/meet.jpg',
      caption:
        'Setelah sekian lama hanya bisa melihatmu dari layar, akhirnya aku bisa melihatmu secara langsung. Ada rasa bahagia, gugup, sekaligus tidak percaya bahwa orang yang selama ini kunanti akhirnya ada di hadapanku. Dan kamu benar-benar membuatku terpesona.',
      date: '28 Juni 2026',
      location: 'Cianjur Selatan',
      milestoneId: 4,
      rotation: 2.1,
    },
    {
      id: 5,
      imageUrl: '/images/kencan.png',
      caption:
        'Perjalanan pertama kita menuju Curug Citambur. Jalannya memang melelahkan, tetapi perjalanan itu menjadi salah satu kenangan favoritku. Bisa duduk berdua di atas motor, berbincang sepanjang jalan, dan menikmati waktu bersamamu adalah hal sederhana yang sangat berarti bagiku.',
      date: '29 Juni 2026',
      location: 'Curug Citambur, Cianjur Selatan',
      milestoneId: 5,
      rotation: -3.0,
    },
    {
      id: 6,
      imageUrl: '/images/Anniversary.png',
      caption:
        '365 hari telah berlalu. Jarak mungkin memisahkan tempat kita berada, tetapi tidak mengubah keinginanku untuk terus memilih dan memperjuangkan hubungan ini. Selamat satu tahun untuk kita, sayang.',
      date: '31 Desember 2026',
      location: 'Jakarta & Cianjur Selatan',
      milestoneId: 6,
      rotation: 1.5,
    },
  ],

  // ----------------------------------------------------------------------------
  // 5. KUIS KENANGAN ANNIVERSARY
  // ----------------------------------------------------------------------------
  quizTitle: 'Seberapa Ingat Kamu dengan Cerita Kita?',
  quizQuestions: [
    {
      id: 1,
      question: 'Ke mana tempat kencan pertama kita?',
      options: [
        'Curug Citambur',
        'Curug Cikrutug',
        'Pantai Sindangbarang',
        'Taman Mini Jakarta',
      ],
      correctIndex: 0,
      correctExplanation:
        'Betul sekali, sayang! Curug Citambur menjadi saksi kencan pertama kita. Perjalanan yang cukup melelahkan, tetapi justru menjadi salah satu pengalaman yang paling ingin aku kenang.',
      wrongExplanation:
        'Hehehe, masa lupa dengan perjalanan pertama kita? Coba ingat-ingat lagi tempat yang kita kunjungi saat itu.',
      emoji: '🌊',
    },
    {
      id: 2,
      question: 'Di mana awal mula kita saling mengenal?',
      options: [
        'Di rumah kamu',
        'Telegram Anonymous Chat',
        'Ancol',
        'TikTok',
      ],
      correctIndex: 1,
      correctExplanation:
        'Benar sekali! Semuanya berawal dari Telegram. Siapa sangka, obrolan anonim yang awalnya hanya untuk mengisi waktu luang justru mempertemukan kita.',
      wrongExplanation:
        'Coba ingat kembali awal mula kita saling mengenal. Semuanya berawal dari sebuah obrolan sederhana.',
      emoji: '✨',
    },
    {
      id: 3,
      question: 'Apa hal yang paling berkesan dari perjalanan pertama kita ke Curug Citambur?',
      options: [
        'Jalanannya yang kurang bagus',
        'Pemandangannya yang indah',
        'Bisa berboncengan sambil bercerita sepanjang perjalanan',
        'Membaca petunjuk dari Google Maps',
      ],
      correctIndex: 2,
      correctExplanation:
        'Tepat sekali, sayang! Bagiku, bagian paling berkesan bukan hanya tempat yang kita tuju, tetapi waktu yang kita habiskan bersama selama perjalanan. Bisa berbincang dan tertawa berdua adalah kenangan yang sangat berharga.',
      wrongExplanation:
        'Coba ingat lagi perjalanan kita. Menurutku, hal paling berharga justru terjadi selama kita berada di perjalanan.',
      emoji: '🏍️',
    },
    {
      id: 4,
      question: 'Minuman apa yang kita pesan saat berada di kafe?',
      options: [
        'Americano & Jus Mangga',
        'Susu & Matcha',
        'Jus Mangga & Jus Alpukat',
        'Americano & Matcha',
      ],
      correctIndex: 3,
      correctExplanation:
        'Benar, sayang! Americano dan Matcha. Aku masih ingat ekspresimu saat pertama kali mencoba Americano. Hal-hal kecil seperti itu ternyata bisa menjadi kenangan yang begitu melekat di pikiranku.',
      wrongExplanation:
        'Hehehe, coba ingat kembali minuman yang kita pesan saat itu. Ada Americano dan satu minuman favoritmu.',
      emoji: '☕',
    },
  ],

  quizResultTitle: 'Kita Punya Banyak Kenangan untuk Diingat',
  quizResultDescription:
    '365 hari bukanlah perjalanan yang selalu sempurna. Ada tawa, rindu, perbedaan, dan mungkin beberapa hal yang tidak selalu berjalan sesuai keinginan. Terlebih lagi, kita harus menjalani hubungan jarak jauh. Namun, di antara semua itu, kita tetap berusaha menyediakan waktu, menjaga komunikasi, dan menciptakan kenangan bersama. Bagiku, itulah salah satu hal paling berharga dari hubungan ini.',
  quizResultVerdict:
    '365 Hari Terlewati, dan Cerita Kita Masih Terus Berjalan ❤️',
  quizContinueButtonText: 'Ada Surat Terakhir untukmu, Sayang ❤️',

  // ----------------------------------------------------------------------------
  // 6. SURAT PENUTUP ANNIVERSARY 1 TAHUN
  // ----------------------------------------------------------------------------
  letterTitle: 'Sebelum Halaman Ini Berakhir...',
  letterGreeting: 'Untuk Mujianti, seseorang yang kini begitu berarti bagiku.',

  letterParagraphs: [
    'Hai, sayang. Tidak terasa ya, kita sudah sampai di titik ini. Jika mengingat kembali bagaimana semuanya bermula, terkadang aku sendiri masih tidak menyangka bahwa sebuah pertemuan sederhana di Telegram bisa membawaku mengenal seseorang sepertimu. Awalnya kita hanyalah dua orang asing yang saling menyapa tanpa tahu akan menjadi seperti apa nantinya. Namun, perlahan-lahan, obrolan itu berubah menjadi kebiasaan, kebiasaan berubah menjadi rasa nyaman, dan rasa nyaman itu akhirnya membawa kita menjadi sepasang kekasih. Siapa sangka, dari sesuatu yang begitu sederhana, kita bisa sampai sejauh ini.',

    'Selama satu tahun ini, ada begitu banyak hal yang kita lalui. Kita pernah tertawa bersama, saling bercerita, menghabiskan waktu melalui telepon, dan merasakan rindu karena jarak yang memisahkan. Aku tahu hubungan jarak jauh bukanlah sesuatu yang selalu mudah. Ada kalanya kita hanya bisa saling menatap melalui layar, ada saatnya kita ingin bertemu tetapi keadaan belum memungkinkan. Namun, di balik semua itu, aku bersyukur karena kita masih punya alasan untuk bertahan dan terus mengusahakan hubungan ini.',

    'Salah satu hal yang paling aku syukuri adalah akhirnya kita bisa bertemu secara langsung. Aku masih ingat bagaimana rasanya menunggu hari itu tiba. Setelah sekian lama hanya melihatmu melalui layar, akhirnya aku bisa melihat senyummu secara langsung, mendengar suaramu tanpa perantara telepon, dan menghabiskan waktu bersamamu. Perjalanan kita ke Curug Citambur juga menjadi salah satu kenangan yang tidak akan mudah aku lupakan. Mungkin bagi orang lain itu hanya perjalanan biasa, tetapi bagiku, setiap momen bersamamu punya cerita tersendiri.',

    'Aku sadar bahwa selama menjalani hubungan ini, aku bukanlah seseorang yang selalu benar. Mungkin ada perkataanku yang pernah membuatmu sedih, sikapku yang terkadang kurang peka, atau hal-hal kecil yang tanpa sadar membuatmu kecewa. Untuk itu, aku ingin meminta maaf. Aku masih terus belajar untuk menjadi pasangan yang lebih baik, lebih memahami perasaanmu, lebih sabar, dan lebih dewasa dalam menghadapi setiap perbedaan di antara kita. Aku tidak ingin hanya menjadi seseorang yang mengatakan cinta, tetapi juga seseorang yang bisa menunjukkan cinta itu melalui sikap dan tindakan.',

    'Terima kasih sudah hadir dalam hidupku, sudah meluangkan waktu untukku, sudah mau berbagi cerita, dan sudah menjadi bagian dari hari-hariku selama ini. Terima kasih untuk setiap perhatian kecil, setiap tawa, setiap obrolan panjang, dan setiap kesempatan yang kita punya untuk saling mengenal lebih dalam. Mungkin aku tidak selalu bisa memberikan hal-hal yang luar biasa, tetapi aku ingin kamu tahu bahwa kehadiranmu adalah sesuatu yang sangat aku hargai.',

    'Untuk ke depannya, aku tidak ingin menjanjikan bahwa hubungan kita akan selalu berjalan mulus tanpa masalah. Aku tahu akan ada hari-hari yang sulit, perbedaan pendapat, kesibukan, dan mungkin jarak yang terkadang terasa begitu jauh. Namun, aku berharap ketika hari-hari itu datang, kita tidak mudah menyerah satu sama lain. Aku ingin kita terus belajar, saling mengerti, saling menguatkan, dan tetap memilih untuk memperbaiki apa yang bisa diperbaiki. Aku ingin lebih banyak bertemu denganmu, menciptakan kenangan baru, mengunjungi tempat-tempat yang belum pernah kita datangi, dan suatu hari nanti bisa menikmati lebih banyak waktu bersamamu tanpa harus memikirkan jarak.',

    'Selamat satu tahun hubungan kita, Mujianti. Terima kasih sudah menjadi bagian dari 365 hari yang penuh cerita ini. Jika suatu saat nanti kita kembali membuka halaman ini, aku berharap kita bisa tersenyum melihat betapa jauhnya perjalanan yang sudah kita lalui. Dan jika aku diberi kesempatan untuk kembali ke hari pertama saat kita saling mengenal, aku tetap ingin menyapamu, mengenalmu, dan menjalani semua cerita ini bersamamu sekali lagi. Bukan karena semuanya selalu sempurna, tetapi karena aku percaya bahwa setiap proses yang kita lalui bersama memiliki arti tersendiri.',

    'Aku tidak tahu akan seperti apa perjalanan kita di tahun-tahun berikutnya. Namun, satu hal yang ingin aku sampaikan hari ini: terima kasih karena sudah memilih untuk berjalan bersamaku. Semoga kita selalu diberi kesempatan untuk tumbuh menjadi dua pribadi yang lebih baik, menjaga apa yang sudah kita bangun, dan menciptakan lebih banyak alasan untuk saling tersenyum. Aku menyayangimu, hari ini, besok, dan semoga untuk banyak hari yang akan datang.',

    'Dan akhirnya, jika kamu sudah sampai di bagian paling akhir dari halaman ini, aku hanya ingin kamu mengingat satu hal: dari sekian banyak hal baik yang terjadi dalam hidupku selama satu tahun terakhir, mengenal dan memilikimu sebagai seseorang yang istimewa adalah salah satu yang paling aku syukuri. Selamat anniversary pertama kita, sayang. Ini bukan akhir dari cerita kita. Ini baru satu tahun pertama dari perjalanan yang masih ingin aku lanjutkan bersamamu.',
  ],

  letterAnniversaryBlessingTitle: 'Happy 1st Anniversary, Mujianti ❤️',
  letterAnniversaryBlessingSubtitle:
    '365 hari telah menjadi kenangan. Semoga masih ada ribuan hari, jutaan cerita, dan banyak kebahagiaan yang bisa kita lalui bersama.',

  letterSignOffLabel: 'Dengan segala rasa sayang yang selalu ingin kujaga,',
};
