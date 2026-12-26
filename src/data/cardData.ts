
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
    {
      id: 7,
      title: 'Awal dari Sebuah Pertemuan',
      date: '20 Maret 2025',
      description:
        'Awalnya, aku hanya sedang menghabiskan waktu karena bosan dengan bermain Telegram. Tanpa rencana dan tanpa ekspektasi apa pun, aku bertemu denganmu. Saat itu, aku sama sekali tidak menyangka bahwa seseorang yang awalnya hanya orang asing bisa menjadi sosok yang begitu berarti dalam hidupku.',
      photoId: 1,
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
  letterTitle: 'Untuk Sayangku, Mujianti ❤️',
  letterGreeting: 'Untuk sayangku, Mujianti. Perempuan yang kehadirannya membuat banyak hari biasa dalam hidupku terasa jauh lebih berarti.',

  letterParagraphs: [
    'Hai, sayangku. ❤️ Kalau kamu sudah sampai di halaman ini, berarti kamu sudah membaca hampir seluruh cerita perjalanan kita. Aku sengaja menyimpan surat ini di bagian paling akhir, karena ada banyak hal yang ingin aku sampaikan dari hati. Mungkin selama ini aku sudah sering bilang sayang, kangen, atau cinta sama kamu. Tapi kali ini aku ingin kamu membaca semuanya pelan-pelan, supaya kamu tahu betapa berharganya kamu buat aku. Aku ingin kita berhenti sebentar dari kesibukan, lalu mengingat lagi bagaimana dua orang yang awalnya tidak saling kenal bisa sampai di titik ini.',

    'Aku masih ingat 20 Maret 2025. Hari itu aku cuma sedang bosan, lalu membuka anonymous chat di Telegram tanpa punya tujuan apa-apa. Aku sama sekali tidak menyangka obrolan iseng itu akan mempertemukanku dengan seseorang yang sekarang begitu aku sayangi. Waktu itu kita masih dua orang asing. Belum tahu kebiasaan masing-masing, belum tahu cerita hidup satu sama lain, bahkan belum tahu apakah obrolan itu akan berlanjut atau tidak. Tapi ternyata, dari percakapan sederhana itulah semuanya dimulai. Kadang aku suka berpikir, bagaimana kalau hari itu aku tidak membuka Telegram? Mungkin kita tidak akan saling mengenal. Untungnya, hari itu aku melakukannya. Karena dari sekian banyak hal yang bisa terjadi, aku justru dipertemukan dengan kamu.',

    'Lalu datang 12 Juni 2025, hari ketika pertama kali aku mengajakmu menelepon. Aku masih ingat kamu yang malu-malu dan kurang percaya diri, sementara aku berusaha membujukmu supaya mau mencoba. Mungkin buat orang lain itu cuma panggilan telepon biasa. Tapi buat aku, hari itu terasa spesial. Akhirnya aku bisa mendengar suara orang yang selama ini hanya kukenal lewat pesan. Sejak saat itu, suara dan obrolanmu perlahan menjadi bagian dari hari-hariku. Ada rasa senang setiap kali kita punya waktu untuk berbicara, bahkan ketika yang dibahas sebenarnya hal-hal sederhana saja.',

    'Sampai akhirnya, 31 Desember 2025 menjadi hari yang tidak akan aku lupakan. Pagi itu kita menelepon seperti biasanya, sampai kamu bertanya sebenarnya hubungan kita ini apa. Pertanyaan itu membuatku memberanikan diri untuk jujur tentang perasaanku. Aku ingin kita menjalani hubungan ini sebagai sepasang kekasih, bukan hanya dua orang yang dekat tanpa tahu arah. Sejak hari itu, kita mulai punya cerita dengan nama yang berbeda: cerita kita sebagai pasangan. Aku bersyukur karena waktu itu aku tidak menyimpan perasaanku sendiri dan memilih untuk mengungkapkannya kepadamu.',

    'Setelah sekian lama hanya bisa melihatmu lewat layar, akhirnya 28 Juni 2026 menjadi hari ketika aku bisa bertemu langsung denganmu. Jujur, ada rasa senang, gugup, dan tidak percaya ketika akhirnya kamu benar-benar ada di hadapanku. Selama ini aku hanya bisa membayangkan bagaimana rasanya bertemu, dan hari itu bayangan itu akhirnya jadi nyata. Melihat senyummu secara langsung, mendengar suaramu tanpa perantara handphone, dan berada di dekatmu adalah kebahagiaan yang sulit dijelaskan. Kamu memang cantik saat kulihat lewat layar, tapi bertemu langsung denganmu punya rasa yang jauh lebih istimewa.',

    'Keesokan harinya, 29 Juni 2026, kita pergi ke Curug Citambur untuk kencan pertama. Perjalanannya jauh, jalannya tidak selalu bagus, dan tentu ada rasa lelah. Tapi anehnya, aku tidak terlalu memikirkan itu. Yang aku ingat justru kita yang duduk berdua di atas motor, berbincang sepanjang perjalanan, dan menikmati waktu bersama. Mungkin bagi orang lain itu perjalanan biasa menuju tempat wisata. Buatku, itu salah satu kenangan yang akan selalu punya tempat khusus. Karena hari itu aku tidak hanya mengunjungi tempat baru, tetapi juga membuat kenangan nyata bersamamu. Kalau suatu saat nanti kita pergi ke banyak tempat yang lebih jauh dan lebih indah, aku yakin perjalanan pertama ke Curug Citambur akan tetap menjadi salah satu yang paling aku ingat.',

    'Sekarang kita sudah sampai di 31 Desember 2026. Tidak terasa, satu tahun sudah kita lewati sejak memutuskan untuk bersama. Dari obrolan anonim, berlanjut ke telepon, saling menunggu kabar, sampai akhirnya bertemu dan pergi berdua. Kalau dipikir-pikir, perjalanan kita cukup panjang juga, ya, sayang. Apalagi kita harus menjalani hubungan dengan jarak Jakarta dan Cianjur Selatan. Ada hari ketika kita hanya bisa saling menyapa lewat pesan, ada rindu yang harus ditahan, dan ada keinginan untuk bertemu yang tidak selalu bisa langsung diwujudkan. Kadang pasti melelahkan. Tapi di tengah jarak itu, aku tetap senang karena kita masih punya satu sama lain untuk diajak berbagi cerita.',

    'Aku juga sadar hubungan kita tidak selalu berjalan manis. Kita bisa berbeda pendapat, salah paham, punya hari yang buruk, atau tanpa sengaja membuat satu sama lain kecewa. Aku pun bukan pasangan yang sempurna. Masih ada sikap dan perkataanku yang perlu diperbaiki. Kalau selama ini ada ucapan atau tindakanku yang membuatmu sedih, merasa kurang diperhatikan, atau terluka, aku minta maaf ya, sayang. Aku tidak mau cuma pandai mengucapkan cinta, tetapi lupa membuatmu merasakannya. Aku ingin belajar lebih sabar mendengarkanmu, lebih peka dengan perasaanmu, dan lebih dewasa ketika kita menghadapi masalah. Aku ingin rasa sayang ini terlihat dari caraku memperlakukanmu, bukan hanya dari kata-kata yang aku tulis.',

    'Terima kasih sudah hadir dan berjalan sejauh ini bersamaku, sayangku. Terima kasih untuk setiap pesan, setiap telepon, setiap waktu yang kamu luangkan, setiap tawa, cerita, dan perhatian kecil yang mungkin terlihat sederhana. Terima kasih juga karena sudah memberiku kesempatan untuk mengenalmu lebih dekat, melihat sisi ceria dan sisi manjamu, serta menjadi bagian dari hari-harimu. Aku mungkin tidak selalu bisa mengungkapkan semuanya dengan kata-kata yang tepat, tetapi sungguh, banyak hal kecil tentang kamu yang membuatku bahagia. Bahkan obrolan singkat denganmu bisa menjadi bagian terbaik dari hariku.',

    'Aku tidak tahu nanti kehidupan akan membawa kita ke mana. Mungkin kesibukan kita akan semakin banyak, tanggung jawab akan bertambah, dan akan ada tantangan yang sekarang belum terpikirkan. Tapi aku punya harapan sederhana: semoga kita tetap mau saling memilih, bukan hanya ketika semuanya mudah, tetapi juga ketika keadaan sedang tidak baik-baik saja. Semoga kita bisa terus belajar memahami, saling menguatkan, saling mengingatkan, dan tumbuh menjadi pribadi yang lebih baik. Aku ingin punya lebih banyak kesempatan untuk bertemu denganmu, mengajakmu jalan-jalan, mencoba hal baru, mengambil foto bersama, dan menciptakan kenangan yang kelak bisa kita ceritakan lagi sambil tertawa.',

    'Kalau suatu hari nanti kita membuka website ini lagi, mungkin kita akan tersenyum melihat foto-foto lama dan membaca cerita yang pernah kita tulis. Bisa jadi kita akan menertawakan betapa sederhananya awal perkenalan kita, atau mengingat kembali rasa gugup saat pertama kali bertemu. Aku berharap saat itu kita masih bisa berkata, \"Untung dulu kita saling mengenal.\" Aku ingin halaman ini menjadi pengingat bahwa kita pernah memulai semuanya dari sebuah obrolan kecil, lalu berusaha menjaga hubungan yang berarti bagi kita. Dan semoga, saat membacanya nanti, masih ada banyak cerita baru yang sudah kita lewati bersama.',

    'Sayangku, kalau aku diberi kesempatan untuk kembali ke 20 Maret 2025, saat pertama kali kita bertemu di Telegram, jawabanku tetap sama: aku mau mengenalmu lagi. Aku akan tetap menyapamu, mendengarkan ceritamu, tertawa bersamamu, dan memberanikan diri untuk mengungkapkan perasaanku. Bukan karena perjalanan kita selalu sempurna, tetapi karena aku tidak ingin melewatkan semua hal berharga yang datang setelah hari itu. Aku tidak bisa mengubah masa lalu atau menjanjikan bahwa masa depan akan selalu mudah. Yang bisa aku lakukan adalah menghargai kamu hari ini dan berusaha menjaga hubungan yang sudah kita bangun bersama.',

    'Selamat anniversary pertama, cinta. ❤️ Terima kasih untuk 365 hari yang penuh cerita ini. Terima kasih sudah menjadi seseorang yang begitu berarti dalam hidupku. Buatku, anniversary ini bukan sekadar perayaan satu tahun atau angka 365 hari. Ini tentang semua hal yang kita alami, semua usaha yang kita lakukan, dan semua kenangan yang berhasil kita ciptakan. Aku berharap ini bukan satu-satunya tahun yang kita rayakan. Semoga masih ada anniversary berikutnya, perjalanan berikutnya, pertemuan berikutnya, dan begitu banyak alasan lain untuk bersyukur karena kita masih bersama.',

    'Dan kalau kamu sudah sampai di kalimat terakhir ini, sini aku peluk dulu dari jauh. ❤️ Jangan anggap ini akhir dari cerita kita, ya. Ini cuma akhir dari surat yang aku tulis untukmu. Masih banyak hal yang ingin aku lakukan bersamamu, banyak tempat yang ingin aku kunjungi denganmu, dan banyak momen sederhana yang ingin aku jadikan kenangan. Terima kasih sudah menjadi bagian dari satu tahun kehidupanku. Dari sebuah obrolan iseng di Telegram sampai hari ini, aku benar-benar bersyukur bisa dipertemukan denganmu. Aku sayang kamu, Mujianti. Bukan cuma hari ini, bukan cuma karena kita sedang merayakan anniversary, tetapi juga di hari-hari biasa ketika tidak ada perayaan apa pun. Kalau aku harus memilih lagi, aku tetap ingin memilih kamu. Selamat satu tahun, sayangku. Semoga cerita kita masih panjang. ❤️',

  ],

  letterAnniversaryBlessingTitle: 'Selamat Anniversary Pertama, Sayangku ❤️',
  letterAnniversaryBlessingSubtitle:
    'Dari sebuah obrolan sederhana, kita sampai pada 365 hari penuh cerita. Semoga masih banyak halaman, pelukan, perjalanan, dan kenangan indah yang bisa kita buat bersama.',

  letterSignOffLabel: 'Dengan seluruh rasa sayangku, yang masih ingin terus berjalan dan menua bersamamu,',
};
