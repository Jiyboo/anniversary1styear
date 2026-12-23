
import { CardData } from '../types';

/**
 * ==============================================================================
 * JIAF — ANNIVERSARY 1 TAHUN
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
  letterTitle: 'Jika Suatu Hari Kita Kembali Membaca Ini...',
  letterGreeting: 'Untuk Mujianti, seseorang yang menjadi bagian indah dalam perjalanan hidupku.',

  letterParagraphs: [
    'Hai, sayang. Akhirnya kamu sampai juga di halaman terakhir dari perjalanan kecil yang aku buat khusus untuk kita. Sebelum halaman ini benar-benar berakhir, ada sesuatu yang ingin aku ceritakan kepadamu. Sesuatu yang mungkin tidak cukup jika hanya disampaikan melalui ucapan selamat anniversary. Aku ingin mengajakmu kembali sebentar, ke hari ketika semuanya bahkan belum pernah kita bayangkan akan menjadi seperti sekarang.',

    'Coba ingat kembali tanggal 20 Maret 2025. Hari ketika aku sedang bosan dan akhirnya bermain anonymous chat di Telegram. Saat itu aku tidak sedang mencari seseorang yang istimewa, tidak pula memiliki harapan akan bertemu dengan seseorang yang nantinya begitu berarti. Aku hanya menghabiskan waktu seperti biasanya. Lalu, entah bagaimana, percakapan sederhana mempertemukan kita. Awalnya kamu hanyalah seseorang yang tidak kukenal, seseorang yang mungkin saat itu juga tidak pernah membayangkan akan menjadi bagian dari kehidupanku. Kalau saja saat itu aku memilih untuk tidak membuka Telegram, mungkin kita tidak akan pernah memiliki cerita seperti ini. Lucu rasanya jika mengingat bagaimana sesuatu yang begitu sederhana ternyata bisa menjadi awal dari perjalanan yang begitu panjang.',

    'Kemudian, waktu berjalan dan kita mulai mengenal satu sama lain. Aku masih ingat tanggal 12 Juni 2025, ketika pertama kali aku mengajakmu untuk menelepon. Kamu yang awalnya malu-malu dan kurang percaya diri, sementara aku terus membujukmu agar mau mencoba. Mungkin saat itu hanya sebuah panggilan telepon biasa, tetapi bagiku ada sesuatu yang berbeda. Untuk pertama kalinya, aku bisa mendengar suaramu secara langsung, bukan hanya membaca pesan yang kamu kirimkan. Dari sana, perlahan kita semakin dekat. Hal-hal yang awalnya terasa asing mulai menjadi kebiasaan. Percakapan yang awalnya sederhana berubah menjadi sesuatu yang selalu ingin kutunggu.',

    'Sampai akhirnya tiba tanggal 31 Desember 2025. Pagi itu kita kembali menelepon seperti biasanya. Tidak ada yang benar-benar istimewa pada awal percakapan kita, sampai kamu menanyakan tentang status hubungan kita. Sebuah pertanyaan yang mungkin terlihat sederhana, tetapi justru menjadi salah satu momen penting dalam hidupku. Aku memberanikan diri untuk mengungkapkan perasaanku kepadamu. Dan sejak hari itu, hubungan kita bukan lagi sekadar dua orang yang saling mengenal. Kita mulai menuliskan cerita sebagai sepasang kekasih. Jika hari itu bisa diputar kembali, aku ingin sekali melihat diriku yang sedang memberanikan diri untuk mengatakan perasaannya kepadamu. Karena keputusan sederhana itulah yang akhirnya membawaku sampai ke hari ini.',

    'Namun, ada satu hal yang selama ini mungkin paling kita tunggu-tunggu: pertemuan pertama kita. Setelah sekian lama hanya bisa melihat wajah satu sama lain melalui layar, akhirnya pada tanggal 28 Juni 2026 aku bisa melihatmu secara langsung. Aku masih bisa membayangkan bagaimana rasanya menunggu momen itu. Ada rasa senang, gugup, dan mungkin sedikit tidak percaya bahwa seseorang yang selama ini hanya bisa kutemui melalui layar akhirnya benar-benar ada di hadapanku. Saat melihatmu secara langsung, aku merasa bahwa penantian dan perjalanan yang kita lalui selama ini akhirnya membawaku pada sebuah momen yang sangat berharga. Ternyata, melihatmu secara langsung memberikan kebahagiaan yang berbeda dibandingkan sekadar melihat fotomu atau melakukan video call. Kamu jauh lebih cantik dari yang pernah kubayangkan.',

    'Lalu, tanggal 29 Juni 2026, kita melanjutkan cerita dengan kencan pertama ke Curug Citambur. Kalau mengingat perjalanan itu, mungkin yang langsung terlintas bukan hanya pemandangan indah di sana, tetapi juga perjalanan panjang yang kita lalui. Jalanan yang tidak selalu bagus, perjalanan yang melelahkan, dan waktu yang kita habiskan berdua di atas motor. Kita bisa berbincang, menikmati perjalanan, dan melewati banyak hal bersama. Mungkin bagi orang lain itu hanyalah perjalanan biasa menuju sebuah tempat wisata. Tetapi bagiku, perjalanan itu memiliki cerita yang jauh lebih besar. Karena untuk pertama kalinya, aku bisa menikmati waktu bersamamu bukan lagi melalui layar handphone, melainkan benar-benar berada di sampingmu. Bahkan jika suatu hari nanti aku mengunjungi tempat yang jauh lebih indah, aku rasa perjalanan pertama kita ke Curug Citambur akan tetap memiliki tempat tersendiri di hatiku.',

    'Sekarang, jika kita melihat kembali semua itu, rasanya waktu berjalan begitu cepat. Dari dua orang asing di Telegram, menjadi dua orang yang saling menunggu kabar, kemudian saling mendengar suara melalui telepon, hingga akhirnya bisa bertemu, berjalan bersama, dan menciptakan kenangan yang sekarang bisa kita ingat kembali. Kita telah melewati banyak hari tanpa selalu berada di tempat yang sama. Ada jarak antara Jakarta dan Cianjur Selatan, ada rindu yang terkadang hanya bisa disampaikan melalui pesan, ada keinginan untuk bertemu yang tidak selalu bisa langsung terwujud. Namun, justru dari semua itu aku belajar bahwa hubungan bukan hanya tentang seberapa sering kita bertemu, tetapi juga tentang bagaimana kita tetap menjaga satu sama lain meskipun tidak selalu bisa berada di dekatnya.',

    'Aku tahu, selama 365 hari ini kita bukan pasangan yang selalu sempurna. Mungkin ada perkataan yang kurang tepat, sikap yang terkadang membuat salah satu dari kita kecewa, perbedaan pendapat, atau hari-hari ketika keadaan tidak berjalan seperti yang kita harapkan. Aku pun masih memiliki banyak kekurangan dan masih harus belajar menjadi pasangan yang lebih baik untukmu. Jika selama perjalanan ini ada sikap atau perkataanku yang pernah menyakitimu, aku sungguh minta maaf. Aku tidak ingin hanya menjadi seseorang yang pandai mengatakan bahwa aku menyayangimu, tetapi aku juga ingin terus belajar membuktikannya melalui perhatian, kesabaran, pengertian, dan tindakan nyata.',

    'Mujianti, terima kasih karena sudah menjadi bagian dari cerita hidupku selama ini. Terima kasih untuk setiap pesan yang pernah kamu kirimkan, setiap panggilan yang kita lakukan, setiap waktu yang kamu luangkan, setiap tawa yang pernah kita bagi, dan setiap cerita yang mungkin terlihat sederhana tetapi kini menjadi kenangan yang begitu berharga. Bahkan hal-hal kecil yang mungkin saat itu terasa biasa saja, sekarang menjadi sesuatu yang ingin aku simpan baik-baik dalam ingatan. Aku mungkin tidak selalu mengingat setiap tanggal dan setiap percakapan secara sempurna, tetapi aku ingin selalu mengingat bagaimana rasanya menjalani semua itu bersamamu.',

    'Jika suatu hari nanti kita kembali membuka halaman ini, mungkin rambut kita sudah berubah, kesibukan kita sudah berbeda, dan kehidupan telah membawa kita melewati banyak hal yang sekarang belum bisa kita bayangkan. Mungkin kita akan tersenyum sendiri ketika melihat foto-foto lama, membaca kembali cerita pertama kita, atau mengingat betapa lucunya awal perkenalan kita. Aku berharap saat hari itu tiba, kita tidak hanya melihat sebuah website sederhana, tetapi juga bisa merasakan kembali kebahagiaan yang pernah kita miliki ketika semua kenangan ini terjadi. Aku ingin kita mengingat bahwa dahulu ada dua orang yang memulai semuanya dari sebuah percakapan sederhana, kemudian berusaha menjaga sesuatu yang mereka anggap berharga.',

    'Untuk tahun-tahun berikutnya, aku tidak bisa menjanjikan bahwa semuanya akan selalu mudah. Akan ada banyak hal yang mungkin harus kita hadapi, ada jarak yang perlu kita lewati, ada keadaan yang mungkin tidak sesuai dengan keinginan kita. Tetapi aku berharap kita tetap memiliki keinginan yang sama untuk saling memahami, saling memperbaiki diri, dan tidak berhenti menciptakan cerita baru. Aku masih ingin pergi ke banyak tempat bersamamu, melihat lebih banyak pemandangan, mencoba banyak hal baru, mengabadikan lebih banyak foto, dan memiliki lebih banyak hari yang suatu saat nanti bisa kita kenang sambil tersenyum. Aku ingin suatu hari nanti kita bisa melihat kembali perjalanan panjang ini dan berkata, ternyata kita sudah melewati begitu banyak hal bersama.',

    'Dan sekarang, sebelum benar-benar mengakhiri surat ini, aku ingin kembali ke satu pertanyaan sederhana: kalau aku bisa kembali ke hari ketika pertama kali kita bertemu di Telegram, apakah aku akan memilih untuk mengenalmu lagi? Jawabannya adalah iya. Aku akan tetap menyapamu, tetap mengenalmu, tetap mendengarkan ceritamu, dan tetap memberanikan diri untuk menyatakan perasaanku. Bukan karena perjalanan kita selalu sempurna, melainkan karena semua proses, tawa, rindu, pertemuan, dan kenangan yang kita lalui telah menjadi bagian yang sangat berarti dalam hidupku. Jika harus mengulang semuanya dari awal, aku tetap ingin menemukan jalan yang membawaku kepadamu.',

    'Selamat anniversary pertama, sayang. Terima kasih untuk 365 hari yang telah kita lalui. Terima kasih karena telah menjadi bagian dari cerita yang tidak pernah aku bayangkan sebelumnya. Hari ini, kita mungkin sedang merayakan satu tahun perjalanan. Tetapi bagiku, yang paling penting bukan hanya angka 365 atau seberapa lama kita telah bersama. Melainkan semua cerita yang berhasil kita ciptakan di dalamnya. Aku berharap ini bukan menjadi kenangan terakhir yang kita rayakan, tetapi menjadi awal dari lebih banyak tanggal istimewa yang akan datang. Semoga kelak kita masih diberi kesempatan untuk membuka halaman-halaman baru, mengisi cerita yang belum sempat kita tulis, dan kembali mengenang semuanya dengan senyuman.',

    'Jika nanti halaman ini selesai kamu baca, jangan bersedih karena ceritanya sudah sampai di akhir. Sebab, yang berakhir hanyalah tulisan di layar ini, bukan keinginanku untuk terus menciptakan kenangan bersamamu. Masih banyak hari yang belum kita lalui, masih banyak tempat yang belum kita kunjungi, masih banyak foto yang belum kita abadikan, dan masih banyak cerita yang menunggu untuk kita tulis bersama. Terima kasih sudah menjadi bagian dari 365 hariku. Dari sebuah percakapan sederhana di Telegram hingga hari ini, aku bersyukur karena perjalanan itu mempertemukanku denganmu. Aku menyayangimu, Mujianti. Dan jika kehidupan memberiku kesempatan untuk memilih sekali lagi, aku tetap akan memilihmu.',

  ],

  letterAnniversaryBlessingTitle: 'Selamat Anniversary Pertama, Mujianti ❤️',
  letterAnniversaryBlessingSubtitle:
    'Dari sebuah percakapan sederhana, lahirlah 365 hari penuh cerita. Semoga masih ada banyak halaman, perjalanan, pertemuan, dan kenangan indah yang bisa kita tulis bersama.',

  letterSignOffLabel: 'Dari seseorang yang masih ingin menulis banyak cerita bersamamu,',


  // ----------------------------------------------------------------------------
  // 6. SURAT PENUTUP ANNIVERSARY 1 TAHUN
  // ----------------------------------------------------------------------------
  letterTitle: 'Jika Suatu Hari Kita Kembali Membaca Ini...',
  letterGreeting: 'Untuk Mujianti, seseorang yang menjadi bagian indah dalam perjalanan hidupku.',

  letterParagraphs: [
    'Hai, sayang. Akhirnya kamu sampai juga di halaman terakhir dari perjalanan kecil yang aku buat khusus untuk kita. Sebelum halaman ini benar-benar berakhir, ada sesuatu yang ingin aku ceritakan kepadamu. Sesuatu yang mungkin tidak cukup jika hanya disampaikan melalui ucapan selamat anniversary. Aku ingin mengajakmu kembali sebentar, ke hari ketika semuanya bahkan belum pernah kita bayangkan akan menjadi seperti sekarang.',

    'Coba ingat kembali tanggal 20 Maret 2025. Hari ketika aku sedang bosan dan akhirnya bermain anonymous chat di Telegram. Saat itu aku tidak sedang mencari seseorang yang istimewa, tidak pula memiliki harapan akan bertemu dengan seseorang yang nantinya begitu berarti. Aku hanya menghabiskan waktu seperti biasanya. Lalu, entah bagaimana, percakapan sederhana mempertemukan kita. Awalnya kamu hanyalah seseorang yang tidak kukenal, seseorang yang mungkin saat itu juga tidak pernah membayangkan akan menjadi bagian dari kehidupanku. Kalau saja saat itu aku memilih untuk tidak membuka Telegram, mungkin kita tidak akan pernah memiliki cerita seperti ini. Lucu rasanya jika mengingat bagaimana sesuatu yang begitu sederhana ternyata bisa menjadi awal dari perjalanan yang begitu panjang.',

    'Kemudian, waktu berjalan dan kita mulai mengenal satu sama lain. Aku masih ingat tanggal 12 Juni 2025, ketika pertama kali aku mengajakmu untuk menelepon. Kamu yang awalnya malu-malu dan kurang percaya diri, sementara aku terus membujukmu agar mau mencoba. Mungkin saat itu hanya sebuah panggilan telepon biasa, tetapi bagiku ada sesuatu yang berbeda. Untuk pertama kalinya, aku bisa mendengar suaramu secara langsung, bukan hanya membaca pesan yang kamu kirimkan. Dari sana, perlahan kita semakin dekat. Hal-hal yang awalnya terasa asing mulai menjadi kebiasaan. Percakapan yang awalnya sederhana berubah menjadi sesuatu yang selalu ingin kutunggu.',

    'Sampai akhirnya tiba tanggal 31 Desember 2025. Pagi itu kita kembali menelepon seperti biasanya. Tidak ada yang benar-benar istimewa pada awal percakapan kita, sampai kamu menanyakan tentang status hubungan kita. Sebuah pertanyaan yang mungkin terlihat sederhana, tetapi justru menjadi salah satu momen penting dalam hidupku. Aku memberanikan diri untuk mengungkapkan perasaanku kepadamu. Dan sejak hari itu, hubungan kita bukan lagi sekadar dua orang yang saling mengenal. Kita mulai menuliskan cerita sebagai sepasang kekasih. Jika hari itu bisa diputar kembali, aku ingin sekali melihat diriku yang sedang memberanikan diri untuk mengatakan perasaannya kepadamu. Karena keputusan sederhana itulah yang akhirnya membawaku sampai ke hari ini.',

    'Namun, ada satu hal yang selama ini mungkin paling kita tunggu-tunggu: pertemuan pertama kita. Setelah sekian lama hanya bisa melihat wajah satu sama lain melalui layar, akhirnya pada tanggal 28 Juni 2026 aku bisa melihatmu secara langsung. Aku masih bisa membayangkan bagaimana rasanya menunggu momen itu. Ada rasa senang, gugup, dan mungkin sedikit tidak percaya bahwa seseorang yang selama ini hanya bisa kutemui melalui layar akhirnya benar-benar ada di hadapanku. Saat melihatmu secara langsung, aku merasa bahwa penantian dan perjalanan yang kita lalui selama ini akhirnya membawaku pada sebuah momen yang sangat berharga. Ternyata, melihatmu secara langsung memberikan kebahagiaan yang berbeda dibandingkan sekadar melihat fotomu atau melakukan video call. Kamu jauh lebih cantik dari yang pernah kubayangkan.',

    'Lalu, tanggal 29 Juni 2026, kita melanjutkan cerita dengan kencan pertama ke Curug Citambur. Kalau mengingat perjalanan itu, mungkin yang langsung terlintas bukan hanya pemandangan indah di sana, tetapi juga perjalanan panjang yang kita lalui. Jalanan yang tidak selalu bagus, perjalanan yang melelahkan, dan waktu yang kita habiskan berdua di atas motor. Kita bisa berbincang, menikmati perjalanan, dan melewati banyak hal bersama. Mungkin bagi orang lain itu hanyalah perjalanan biasa menuju sebuah tempat wisata. Tetapi bagiku, perjalanan itu memiliki cerita yang jauh lebih besar. Karena untuk pertama kalinya, aku bisa menikmati waktu bersamamu bukan lagi melalui layar handphone, melainkan benar-benar berada di sampingmu. Bahkan jika suatu hari nanti aku mengunjungi tempat yang jauh lebih indah, aku rasa perjalanan pertama kita ke Curug Citambur akan tetap memiliki tempat tersendiri di hatiku.',

    'Sekarang, jika kita melihat kembali semua itu, rasanya waktu berjalan begitu cepat. Dari dua orang asing di Telegram, menjadi dua orang yang saling menunggu kabar, kemudian saling mendengar suara melalui telepon, hingga akhirnya bisa bertemu, berjalan bersama, dan menciptakan kenangan yang sekarang bisa kita ingat kembali. Kita telah melewati banyak hari tanpa selalu berada di tempat yang sama. Ada jarak antara Jakarta dan Cianjur Selatan, ada rindu yang terkadang hanya bisa disampaikan melalui pesan, ada keinginan untuk bertemu yang tidak selalu bisa langsung terwujud. Namun, justru dari semua itu aku belajar bahwa hubungan bukan hanya tentang seberapa sering kita bertemu, tetapi juga tentang bagaimana kita tetap menjaga satu sama lain meskipun tidak selalu bisa berada di dekatnya.',

    'Aku tahu, selama 365 hari ini kita bukan pasangan yang selalu sempurna. Mungkin ada perkataan yang kurang tepat, sikap yang terkadang membuat salah satu dari kita kecewa, perbedaan pendapat, atau hari-hari ketika keadaan tidak berjalan seperti yang kita harapkan. Aku pun masih memiliki banyak kekurangan dan masih harus belajar menjadi pasangan yang lebih baik untukmu. Jika selama perjalanan ini ada sikap atau perkataanku yang pernah menyakitimu, aku sungguh minta maaf. Aku tidak ingin hanya menjadi seseorang yang pandai mengatakan bahwa aku menyayangimu, tetapi aku juga ingin terus belajar membuktikannya melalui perhatian, kesabaran, pengertian, dan tindakan nyata.',

    'Mujianti, terima kasih karena sudah menjadi bagian dari cerita hidupku selama ini. Terima kasih untuk setiap pesan yang pernah kamu kirimkan, setiap panggilan yang kita lakukan, setiap waktu yang kamu luangkan, setiap tawa yang pernah kita bagi, dan setiap cerita yang mungkin terlihat sederhana tetapi kini menjadi kenangan yang begitu berharga. Bahkan hal-hal kecil yang mungkin saat itu terasa biasa saja, sekarang menjadi sesuatu yang ingin aku simpan baik-baik dalam ingatan. Aku mungkin tidak selalu mengingat setiap tanggal dan setiap percakapan secara sempurna, tetapi aku ingin selalu mengingat bagaimana rasanya menjalani semua itu bersamamu.',

    'Jika suatu hari nanti kita kembali membuka halaman ini, mungkin rambut kita sudah berubah, kesibukan kita sudah berbeda, dan kehidupan telah membawa kita melewati banyak hal yang sekarang belum bisa kita bayangkan. Mungkin kita akan tersenyum sendiri ketika melihat foto-foto lama, membaca kembali cerita pertama kita, atau mengingat betapa lucunya awal perkenalan kita. Aku berharap saat hari itu tiba, kita tidak hanya melihat sebuah website sederhana, tetapi juga bisa merasakan kembali kebahagiaan yang pernah kita miliki ketika semua kenangan ini terjadi. Aku ingin kita mengingat bahwa dahulu ada dua orang yang memulai semuanya dari sebuah percakapan sederhana, kemudian berusaha menjaga sesuatu yang mereka anggap berharga.',

    'Untuk tahun-tahun berikutnya, aku tidak bisa menjanjikan bahwa semuanya akan selalu mudah. Akan ada banyak hal yang mungkin harus kita hadapi, ada jarak yang perlu kita lewati, ada keadaan yang mungkin tidak sesuai dengan keinginan kita. Tetapi aku berharap kita tetap memiliki keinginan yang sama untuk saling memahami, saling memperbaiki diri, dan tidak berhenti menciptakan cerita baru. Aku masih ingin pergi ke banyak tempat bersamamu, melihat lebih banyak pemandangan, mencoba banyak hal baru, mengabadikan lebih banyak foto, dan memiliki lebih banyak hari yang suatu saat nanti bisa kita kenang sambil tersenyum. Aku ingin suatu hari nanti kita bisa melihat kembali perjalanan panjang ini dan berkata, ternyata kita sudah melewati begitu banyak hal bersama.',

    'Dan sekarang, sebelum benar-benar mengakhiri surat ini, aku ingin kembali ke satu pertanyaan sederhana: kalau aku bisa kembali ke hari ketika pertama kali kita bertemu di Telegram, apakah aku akan memilih untuk mengenalmu lagi? Jawabannya adalah iya. Aku akan tetap menyapamu, tetap mengenalmu, tetap mendengarkan ceritamu, dan tetap memberanikan diri untuk menyatakan perasaanku. Bukan karena perjalanan kita selalu sempurna, melainkan karena semua proses, tawa, rindu, pertemuan, dan kenangan yang kita lalui telah menjadi bagian yang sangat berarti dalam hidupku. Jika harus mengulang semuanya dari awal, aku tetap ingin menemukan jalan yang membawaku kepadamu.',

    'Selamat anniversary pertama, sayang. Terima kasih untuk 365 hari yang telah kita lalui. Terima kasih karena telah menjadi bagian dari cerita yang tidak pernah aku bayangkan sebelumnya. Hari ini, kita mungkin sedang merayakan satu tahun perjalanan. Tetapi bagiku, yang paling penting bukan hanya angka 365 atau seberapa lama kita telah bersama. Melainkan semua cerita yang berhasil kita ciptakan di dalamnya. Aku berharap ini bukan menjadi kenangan terakhir yang kita rayakan, tetapi menjadi awal dari lebih banyak tanggal istimewa yang akan datang. Semoga kelak kita masih diberi kesempatan untuk membuka halaman-halaman baru, mengisi cerita yang belum sempat kita tulis, dan kembali mengenang semuanya dengan senyuman.',

    'Jika nanti halaman ini selesai kamu baca, jangan bersedih karena ceritanya sudah sampai di akhir. Sebab, yang berakhir hanyalah tulisan di layar ini, bukan keinginanku untuk terus menciptakan kenangan bersamamu. Masih banyak hari yang belum kita lalui, masih banyak tempat yang belum kita kunjungi, masih banyak foto yang belum kita abadikan, dan masih banyak cerita yang menunggu untuk kita tulis bersama. Terima kasih sudah menjadi bagian dari 365 hariku. Dari sebuah percakapan sederhana di Telegram hingga hari ini, aku bersyukur karena perjalanan itu mempertemukanku denganmu. Aku menyayangimu, Mujianti. Dan jika kehidupan memberiku kesempatan untuk memilih sekali lagi, aku tetap akan memilihmu.',

  ],

  letterAnniversaryBlessingTitle: 'Selamat Anniversary Pertama, Mujianti ❤️',
  letterAnniversaryBlessingSubtitle:
    'Dari sebuah percakapan sederhana, lahirlah 365 hari penuh cerita. Semoga masih ada banyak halaman, perjalanan, pertemuan, dan kenangan indah yang bisa kita tulis bersama.',

  letterSignOffLabel: 'Dari seseorang yang masih ingin menulis banyak cerita bersamamu,',
};
