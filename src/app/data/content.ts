// Data prototipe Kontrakan Izzara, dipindah apa adanya
export const IZZARA_CONTENT: any = {
  VALUE_COMPARE: {
    headers: {
      item: 'Kebutuhan Awal',
      empty: 'Rumah Kosong Biasa',
      izzara: 'Unit Cluster Izzara Ini'
    },
    rows: [
      {
        item: 'Kitchen set, kompor tanam & meja bar',
        detail: 'Area dapur dan meja makan siap pakai',
        empty: 'Rp 15 sampai 22 Juta',
        emptySub: 'Biaya buat dan pasang di awal',
        izzara: 'Sudah Terpasang (Rp 0)',
        izzaraSub: 'Kompor tanam & meja bar siap dipakai'
      },
      {
        item: 'Gorden di seluruh jendela',
        detail: 'Privasi kamar tidur dan ruang tengah',
        empty: 'Rp 2 sampai 4 Juta',
        emptySub: 'Ukur ulang dan pesan terpisah',
        izzara: 'Sudah Terpasang (Rp 0)',
        izzaraSub: 'Sudah terpasang di tiap jendela'
      },
      {
        item: 'Uang jaminan sewa (deposit)',
        detail: 'Dana mengendap selama masa kontrak',
        empty: 'Ditahan 1 sampai 2 Bulan',
        emptySub: 'Uang tertahan hingga kontrak selesai',
        izzara: 'Rp 0 (Tanpa Deposit)',
        izzaraSub: 'Tidak ada uang jaminan yang tertahan'
      },
      {
        item: 'Waktu tunggu tukang & renovasi',
        detail: 'Kesiapan unit sebelum ditempati',
        empty: 'Tertunda 2 sampai 4 Minggu',
        emptySub: 'Menunggu pengerjaan selesai dulu',
        izzara: 'Langsung Masuk',
        izzaraSub: 'Full renovasi dan siap huni sekarang'
      },
      {
        item: 'Komisi perantara & biaya admin',
        detail: 'Transparansi transaksi dengan pemilik',
        empty: 'Sering Muncul Belakangan',
        emptySub: 'Biaya tambahan di luar harga sewa',
        izzara: 'Rp 0 (Tanpa Perantara)',
        izzaraSub: 'Langsung pemilik, bebas biaya siluman'
      }
    ],
    summary: {
      item: 'Total modal awal di luar sewa',
      empty: 'Rp 17 sampai 26+ Juta terpakai',
      izzara: 'Rp 0 biaya pasang & tanpa deposit'
    }
  },

  ROOMS: [
    {
      num: '01',
      time: '06.30',
      phase: 'Pagi di Dapur',
      tag: 'Sudah Terpasang',
      title: 'Aroma kopi pagi pertama di meja bar sendiri',
      desc: 'Cahaya pagi masuk lembut dari arah pintu belakang. Anda menyalakan kompor tanam, menyiapkan sarapan hangat, lalu duduk santai di meja bar bersama pasangan sebelum aktivitas dimulai, tanpa perlu keluar biaya tukang kitchen set.',
      src: 'assets/kitchen-set.jpg',
      focal: 'focal-kitchen',
      isLandscape: false
    },
    {
      num: '02',
      time: '07.45',
      phase: 'Berangkat Kerja',
      tag: 'Fasad & Carport',
      title: 'Kendaraan selalu teduh, berangkat kerja lebih santai',
      desc: 'Motor atau mobil tidak kepanasan maupun kehujanan di bawah kanopi carport. Keluar dari gerbang cluster yang tertata, jalan menuju Stasiun KRL Rawa Buntu atau Tol BSD terasa dekat dan hemat tenaga.',
      src: 'assets/hero-facade.jpg',
      focal: 'focal-facade',
      isLandscape: true
    },
    {
      num: '03',
      time: '12.30',
      phase: 'Siang di Rumah',
      tag: 'Ruang Keluarga',
      title: 'Kerja dan istirahat siang terasa lapang di ruang tengah',
      desc: 'Saat jeda makan siang atau WFH, ruang tengah yang terbuka memberi napas lega tanpa sekat sempit seperti apartemen studio. Udara mengalir bersih dari depan hingga dapur belakang.',
      src: 'assets/living-room.jpg',
      focal: 'focal-living',
      isLandscape: false
    },
    {
      num: '04',
      time: '15.30',
      phase: 'Sore Fokus & Cuci',
      tag: 'Kamar Kedua',
      title: 'Sudut fokus yang hening plus ruang laundry sendiri',
      desc: 'Kamar kedua dengan jendela berteralis dan gorden tertutup rapat menjaga konsentrasi saat rapat sore atau menemani anak bermain. Di bagian belakang, ruang multifungsi menampung aktivitas cuci dan olahraga harian.',
      src: 'assets/bedroom-secondary.jpg',
      focal: 'focal-bedroom-secondary',
      isLandscape: false
    },
    {
      num: '05',
      time: '19.30',
      phase: 'Pulang ke Cluster',
      tag: 'Kamar Mandi',
      title: 'Bilas penat seharian di lingkungan cluster yang senyap',
      desc: 'Jalan paving block di depan rumah terasa akrab selepas maghrib. Kamar mandi berkeramik putih bersih dengan shower dan air pompa jet pump plus toren langsung menyegarkan tubuh, tanpa repot tagihan PDAM.',
      src: 'assets/bathroom.jpg',
      focal: 'focal-bathroom',
      isLandscape: false
    },
    {
      num: '06',
      time: '21.30',
      phase: 'Istirahat Malam',
      tag: 'Kamar Utama',
      title: 'Kamar tidur bersih siap Anda tata menjadi versi ternyaman',
      desc: 'Setelah lampu utama diredupkan, lingkungan cluster terasa hening jauh dari bising jalan besar. Kamar utama yang sudah bergorden ini siap Anda isi kasur dan pendingin favorit pilihan sendiri agar tidur malam benar-benar nyenyak.',
      src: 'assets/bedroom-master.jpg',
      focal: 'focal-bedroom-master',
      isLandscape: false
    }
  ],

  LIFESTYLES: [
    {
      id: 'wfh',
      label: 'Pasangan Muda / WFH',
      headline: 'Ruang kerja terpisah dan dapur langsung siap dipakai',
      points: [
        'Luas tanah dan bangunan 80 m² memberi ruang gerak lebih lega dibanding unit studio.',
        'Kamar tidur kedua dapat dipakai sebagai ruang kerja tertutup dengan gorden terpasang.',
        'Dapur sudah lengkap dengan kitchen set, kompor tanam, sink, dan meja bar.'
      ]
    },
    {
      id: 'family',
      label: 'Keluarga Kecil',
      headline: 'Lingkungan cluster asri dengan area cuci tersendiri',
      points: [
        'Terdiri dari 2 kamar tidur, 1 ruang multifungsi (laundry/workout), dan 1 kamar mandi.',
        'Jalan depan rumah menggunakan paving block di dalam cluster yang relatif sepi.',
        'Carport berkanopi melindungi mobil dan motor dari panas maupun hujan.'
      ]
    },
    {
      id: 'commuter',
      label: 'Komuter BSD & Jakarta',
      headline: 'Akses mudah ke Stasiun Rawa Buntu dan Tol BSD',
      points: [
        'Waktu tempuh normal sekitar 10 menit ke Stasiun KRL Rawa Buntu (BSD).',
        'Sekitar 12 menit menuju Gerbang Tol BSD Serpong.',
        'Sekitar 7 menit ke RS Permata Pamulang dan 8 menit ke Universitas Pamulang.'
      ]
    }
  ],

  HONEST_FACTS: [
    { label: 'Daya Listrik 900 VA (Token)', desc: 'Menggunakan sistem token prabayar 900 VA. Penggunaan listrik bulanan diatur sendiri oleh penyewa.' },
    { label: 'Barang yang Termasuk Sewa', desc: 'Sudah termasuk full kitchen set, meja bar, dan gorden. AC, kasur, sofa, TV, dan barang pribadi di foto bisa dibeli dengan biaya tambahan full furnished jadi hak milik Anda.' },
    { label: 'IPL Rp 240.000 per Bulan', desc: 'Iuran kebersihan dan keamanan cluster dibayarkan terpisah di luar harga sewa tahunan.' },
    { label: 'Kontrak Minimal 1 Tahun Net', desc: 'Harga sewa Rp 30.000.000 per tahun net, dibayar penuh di muka tanpa uang deposit jaminan.' }
  ],

  ADDONS: [
    { id: 'addon-electricity', name: 'Estimasi Token Listrik (900 VA)', desc: 'Perkiraan pengisian token bulanan sesuai pemakaian.', price: 500000, priceFormatted: 'Rp 500.000', cycle: 'MONTHLY', cycleLabel: '/ bulan' },
    { id: 'addon-internet', name: 'Internet & WiFi Rumah', desc: 'Dapat dibantu pemasangan pemilik atau langganan mandiri.', price: 500000, priceFormatted: 'Rp 500.000', cycle: 'MONTHLY', cycleLabel: '/ bulan' },
    { id: 'addon-cleaning', name: 'Jasa Kebersihan Berkala', desc: 'Opsi pembersihan rumah setiap 2 bulan sekali.', price: 300000, priceFormatted: 'Rp 300.000', cycle: 'BI_MONTHLY', cycleLabel: '/ 2 bulan' },
    { id: 'addon-furnished', name: 'Tambahan Perabot (Extra Furnished)', desc: 'Opsi penambahan perabot di luar kitchen set, meja bar, dan gorden (sekali bayar).', price: 5000000, priceFormatted: 'Rp 5.000.000', cycle: 'ONE_TIME', cycleLabel: 'sekali bayar' }
  ],

  CONTACTS: [
    { id: 'vany', name: 'Vany', role: 'Pemilik (Info & Jadwal Survei)', displayPhone: '0853-6464-6010', rawPhone: '085364646010', waNumber: '6285364646010' },
    { id: 'dimas', name: 'Dimas', role: 'Pemilik (Jadwal Survei & Kontrak)', displayPhone: '0812-9464-2321', rawPhone: '081294642321', waNumber: '6281294642321' }
  ],

  NEARBY_ACCESS: [
    { place: 'RS Permata Pamulang & RS Vitalaya', note: 'Layanan kesehatan', time: 'Sekitar 7 menit' },
    { place: 'Universitas Pamulang & Pamulang Square', note: 'Kampus dan belanja harian', time: 'Sekitar 8 menit' },
    { place: 'Stasiun KRL Rawa Buntu (BSD)', note: 'Transportasi komuter', time: 'Sekitar 10 menit' },
    { place: 'Gerbang Tol BSD dan Serpong', note: 'Akses tol ke Jakarta', time: 'Sekitar 12 menit' },
    { place: 'AEON Mall BSD & The Breeze', note: 'Pusat bisnis dan gaya hidup', time: 'Sekitar 15 menit' }
  ],

  FAQS: [
    { id: 'faq-1', q: 'Berapa harga sewa dan minimal kontraknya?', a: 'Rp 30.000.000 per tahun (Net) dengan masa sewa minimal 1 tahun, dibayar penuh di awal tanpa uang deposit.' },
    { id: 'faq-2', q: 'Perabot apa saja yang ditinggal untuk penyewa?', a: 'Unit disewakan semi-furnished: sudah termasuk full kitchen set, meja bar, dan gorden. AC, tempat tidur, sofa, TV, dan barang pribadi pemilik yang terlihat di foto tidak termasuk sewa.' },
    { id: 'faq-3', q: 'Bagaimana dengan IPL, listrik 900 VA, air, dan WiFi?', a: 'IPL cluster Rp 240.000 per bulan wajib dibayar penyewa di luar harga sewa. Sumber air memakai pompa jet pump dan toren. Untuk token listrik, WiFi, kebersihan, atau tambahan perabot dapat diurus mandiri atau dibantu melalui opsi add-on.' },
    { id: 'faq-4', q: 'Apakah foto ruang multifungsi tersedia?', a: 'Unit memiliki 1 ruang multifungsi di bagian belakang yang dapat dipakai sebagai area cuci (laundry) atau ruang olahraga. Foto ruang tersebut belum tersedia terpisah dan dapat dilihat langsung saat survei.' },
    { id: 'faq-5', q: 'Bagaimana cara menjadwalkan survei rumah?', a: 'Silakan hubungi langsung Vany (0853-6464-6010) atau Dimas (0812-9464-2321) melalui WhatsApp tanpa perantara agen.' }
  ],

  LISTING_SUMMARY: `Disewakan Rumah Cluster Izzara Serpong, Pamulang\nHarga: Rp 30.000.000 / tahun (Net, min. 1 tahun, tanpa deposit)\nSpesifikasi: LT 80 m² / LB 80 m² (Full Renov), 2 Kamar Tidur, 1 Ruang Multifungsi (Laundry/Workout), 1 Kamar Mandi, Carport berkanopi, Listrik 900 VA, Air Pompa + Toren\nSemi-Furnished: Full Kitchen Set, Gorden, Meja Bar\nIPL: Rp 240.000 / bulan (di luar sewa)\nGoogle Maps: https://share.google/zXK6r8Z4RTMPcwkiP\nKontak Pemilik: Vany (0853-6464-6010) / Dimas (0812-9464-2321)`
};