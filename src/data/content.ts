import { EducationTip, RenewableBenefit, Product, Testimonial } from "../types";

export const EDUCATION_TIPS: EducationTip[] = [
  {
    id: "ac-optimization",
    number: "01",
    title: "Optimasi Penggunaan AC & Suhu Ruangan",
    shortDesc: "Pendingin udara menyumbang hingga 50-60% dari seluruh tagihan listrik rumah tangga perkotaan di Indonesia.",
    detailedPoints: [
      "Atur termostat pada 24°C - 25°C. Setiap kenaikan 1°C menghemat sekitar 6-8% pemakaian listrik kompresor.",
      "Gunakan teknologi AC Inverter yang menyesuaikan daya secara dinamis tanpa siklus on/off boros daya.",
      "Bersihkan filter AC setiap 3-4 minggu agar sirkulasi udara lancar dan kompresor tidak bekerja ekstra keras.",
      "Manfaatkan timer otomatis untuk mematikan AC 1-2 jam sebelum bangun tidur saat suhu subuh sudah sejuk."
    ],
    impactPercentage: "Hemat s.d. 35%",
    estimatedSavingRupiah: "Rp 150.000 - Rp 350.000 / bln",
    iconName: "Wind",
    badge: "Beban Listrik Terbesar"
  },
  {
    id: "phantom-loads",
    number: "02",
    title: "Eliminasi Vampir Listrik (Phantom Load)",
    shortDesc: "Peralatan elektronik dalam kondisi standby tetap menyedot listrik tanpa Anda sadari sepanjang hari.",
    detailedPoints: [
      "Cabut steker charger laptop, smartphone, microwave, TV box, dan dispenser air jika sedang tidak digunakan.",
      "Gunakan Smart Plug atau colokan dengan sakelar pemutus otomatis untuk mematikan arus saat malam hari.",
      "Gunakan mode Sleep atau Hibernasi pada komputer kerja alih-alih membiarkan monitor menyala penuh.",
      "Dispenser air dengan pemanas aktif 24 jam menyedot hingga 350W konstan; gunakan sakelar pintar berbasis jadwal."
    ],
    impactPercentage: "Hemat s.d. 15%",
    estimatedSavingRupiah: "Rp 75.000 - Rp 180.000 / bln",
    iconName: "ZapOff",
    badge: "Daya Siluman 24 Jam"
  },
  {
    id: "smart-led-lighting",
    number: "03",
    title: "Migrasi Total ke Smart LED & Pencahayaan Alami",
    shortDesc: "Lampu LED generasi baru menghasilkan tingkat terang sama dengan hanya sepersepuluh daya lampu konvensional.",
    detailedPoints: [
      "Ganti semua lampu pijar dan CFL ke Lampu LED efisiensi tinggi (A+++) dengan masa pakai hingga 25.000 jam.",
      "Manfaatkan pencahayaan alami (sinar matahari) di siang hari dengan tirai transparan atau skylight ruangan.",
      "Pasang sensor gerak (PIR Motion Sensor) di koridor, tangga, dan kamar mandi agar lampu menyala hanya saat ada orang.",
      "Gunakan sistem smart lighting terintegrasi yang otomatis meredupkan lampu sesuai intensitas cahaya luar."
    ],
    impactPercentage: "Hemat s.d. 85%",
    estimatedSavingRupiah: "Rp 80.000 - Rp 220.000 / bln",
    iconName: "Lightbulb",
    badge: "ROI Tercepat"
  }
];

export const RENEWABLE_BENEFITS: RenewableBenefit[] = [
  {
    id: "solar-energy",
    category: "solar",
    title: "Pembangkit Listrik Tenaga Surya (PLTS Atap)",
    subtitle: "Energi Bersih Melimpah dari Sinar Tropis Nusantara",
    description: "Indonesia berada di garis khatulistiwa dengan potensi radiasi matahari rata-rata 4.8 kWh/m²/hari. Panel surya fotovoltaik mengonversi cahaya matahari menjadi arus listrik DC yang diubah inverter menjadi listrik AC siap pakai di rumah Anda.",
    iconName: "SunMedium",
    advantages: [
      "Mengurangi tagihan listrik PLN harian hingga 40% - 75% secara permanen",
      "Sistem On-Grid otomatis mengalirkan kelebihan daya (ekspor-impor net metering)",
      "Garansi kinerja modul surya hingga 25 tahun dengan degradasi minimal (<0.5%/tahun)",
      "Bebas polusi udara, nol emisi karbon, dan meningkatkan nilai jual properti"
    ],
    keyMetric: {
      value: "4.8 kWh/m²",
      label: "Potensi Radiasi Harian Indonesia"
    },
    lifespan: "25+ Tahun Garansi",
    co2Reduction: "1.8 - 3.5 Ton CO2 / Tahun",
    roiEstimate: "4 - 5 Tahun Balik Modal"
  },
  {
    id: "wind-energy",
    category: "wind",
    title: "Mikro-Turbin Angin & Sistem Hibrida",
    subtitle: "Pemanfaatan Hembusan Angin Pesisir & Dataran Tinggi",
    description: "Turbin angin mikro vertikal (VAWT) maupun horizontal (HAWT) mampu menghasilkan energi listrik bahkan pada kecepatan angin rendah (mulai 2.5 m/s). Sangat ideal dikombinasikan dengan panel surya untuk kestabilan pasokan 24 jam nonstop.",
    iconName: "Fan",
    advantages: [
      "Menghasilkan listrik siang dan malam selama terdapat pergerakan angin",
      "Desain sudu aerodinamis modern sangat senyap (<35 dB) cocok untuk atap rumah & ruko",
      "Sistem Hybrid Solar-Wind memaksimalkan produksi daya di segala musim (kemarau & hujan)",
      "Ideal untuk daerah pesisir, perbukitan, perkebunan, dan daerah rural mandiri energi"
    ],
    keyMetric: {
      value: "24 Jam",
      label: "Potensi Daya Siang & Malam"
    },
    lifespan: "20+ Tahun Daya Tahan",
    co2Reduction: "1.2 - 2.4 Ton CO2 / Tahun",
    roiEstimate: "5 - 6 Tahun Balik Modal"
  }
];

export const GREEN_TECH_PRODUCTS: Product[] = [
  {
    id: "prod-led-smart-bulb",
    name: "EcoVolt Smart LED Bulb 9W (100W Eqv)",
    category: "led",
    categoryLabel: "Lampu LED Cerdas",
    price: 69000,
    originalPrice: 99000,
    rating: 4.9,
    reviewsCount: 1420,
    image: "https://images.unsplash.com/photo-1550524514-9b69b5e39626?auto=format&fit=crop&w=600&q=80",
    tagline: "Pencahayaan ultra-efisien dengan kontrol smartphone & timer pintar.",
    features: [
      "Konsumsi hanya 9W menghasilkan 900 Lumens (setara lampu pijar 100W)",
      "Masa pakai hingga 25.000 jam (15 tahun penggunaan normal)",
      "Dimmable & 16 Juta Warna + Tunable White (2700K - 6500K)",
      "Terhubung langsung via WiFi tanpa hub tambahan, support Google Home & Siri"
    ],
    energyEfficiency: "Hemat 91% Energi",
    energyRatingBadge: "A+++ Eko-Efisien",
    specs: {
      "Daya Listrik": "9 Watt",
      "Tingkat Terang": "900 Lumens",
      "Konektivitas": "WiFi 2.4GHz / Bluetooth Mesh",
      "Voltase": "100 - 240V AC 50/60Hz"
    },
    isPopular: true
  },
  {
    id: "prod-smart-plug-monitor",
    name: "EcoVolt Smart Plug with Power Metering",
    category: "smart-home",
    categoryLabel: "Smart Home",
    price: 115000,
    originalPrice: 165000,
    rating: 4.8,
    reviewsCount: 890,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80",
    tagline: "Pantau konsumsi kWh dan biaya listrik perangkat secara real-time.",
    features: [
      "Monitoring real-time Voltase, Arus, Watt, dan estimasi rupiah PLN di aplikasi",
      "Jadwal otomatis on/off untuk dispenser, pemanas air, dan charger laptop",
      "Proteksi beban lebih (Overload Protection) dan material tahan api V-0",
      "Standby power ultra-rendah kurang dari 0.3W"
    ],
    energyEfficiency: "Putus 100% Vampir Listrik",
    energyRatingBadge: "Proteksi Cerdas",
    specs: {
      "Maksimal Arus": "16A (3520W)",
      "Sensor": "Realtime kWh & Rupiah Tracker",
      "Bahan": "Flame Retardant PC 750°C",
      "Standar": "SNI & RoHS Certified"
    },
    isPopular: true
  },
  {
    id: "prod-smart-thermostat-ir",
    name: "EcoVolt AI Smart AC Controller Hub",
    category: "smart-home",
    categoryLabel: "Smart Home",
    price: 185000,
    originalPrice: 275000,
    rating: 4.9,
    reviewsCount: 640,
    image: "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&w=600&q=80",
    tagline: "Jadikan AC konvensional lebih hemat daya dengan algoritma AI suhu.",
    features: [
      "Algoritma AI mengatur kompresor AC agar tidak bekerja terlalu berat",
      "Sensor suhu & kelembapan presisi tinggi bawaan",
      "Fitur Geofencing otomatis mematikan AC saat seluruh keluarga keluar rumah",
      "Kompatibel dengan 99% merk AC (Daikin, Panasonic, Sharp, LG, Gree, dll)"
    ],
    energyEfficiency: "Pangkas Beban AC 30%",
    energyRatingBadge: "AI Optimized",
    specs: {
      "Sensor": "Suhu (±0.3°C) & Kelembapan (±3%)",
      "Jangkauan IR": "Maksimal 12 Meter 360°",
      "Kompatibilitas": "Universal AC IR Remote",
      "Integrasi": "Google Assistant, Alexa, EcoVolt App"
    },
    isPopular: true
  },
  {
    id: "prod-solar-home-kit",
    name: "EcoVolt Rooftop Solar Home Kit 1.2 kWp",
    category: "solar-wind",
    categoryLabel: "Energi Surya",
    price: 12800000,
    originalPrice: 15500000,
    rating: 5.0,
    reviewsCount: 312,
    image: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80",
    tagline: "Paket lengkap PLTS Atap siap pasang dengan Inverter Grid-Tie cerdas.",
    features: [
      "3x Monocrystalline Tier-1 Solar Panel 400Wp Efisiensi Sel >21.5%",
      "Inverter On-Grid Pure Sine Wave dengan WiFi Data Logging & Mobile App",
      "Braket aluminium anodized tahan karat untuk atap genteng atau spandek",
      "Menghasilkan rata-rata 4.8 - 6.0 kWh listrik bersih setiap hari"
    ],
    energyEfficiency: "Hemat s.d. 65% Tagihan",
    energyRatingBadge: "Tier 1 Solar",
    specs: {
      "Kapasitas Panel": "1200 Watt Peak (1.2 kWp)",
      "Produksi Harian": "~5.2 kWh / hari",
      "Garansi Panel": "25 Tahun Kinerja Daya",
      "Garansi Inverter": "5 Tahun Tukar Baru"
    }
  },
  {
    id: "prod-micro-wind-generator",
    name: "EcoVolt Helix 400W Micro Wind Turbine",
    category: "solar-wind",
    categoryLabel: "Energi Angin",
    price: 4650000,
    originalPrice: 5900000,
    rating: 4.7,
    reviewsCount: 148,
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=600&q=80",
    tagline: "Turbin angin vertikal hening untuk pasokan energi tambahan 24 jam.",
    features: [
      "Desain vertikal Helix menangkap angin dari segala arah tanpa perlu diarahkan",
      "Start-up kecepatan angin rendah mulai 2.0 m/s",
      "Sangat senyap tanpa getaran bising (<32 dB), aman dipasang di atap bangunan",
      "Dilengkapi Smart MPPT Wind Hybrid Controller"
    ],
    energyEfficiency: "Mandiri Energi 24 Jam",
    energyRatingBadge: "Zero Emission",
    specs: {
      "Daya Nominal": "400 Watt (12V / 24V DC)",
      "Kecepatan Awal": "2.0 m/s",
      "Material Sudu": "Serat Karbon Nylon Tahan Korosi",
      "Tingkat Kebisingan": "< 32 dB (Super Silent)"
    }
  },
  {
    id: "prod-smart-sensor-pack",
    name: "EcoVolt EcoMotion PIR Sensor & Dimmer Kit",
    category: "smart-home",
    categoryLabel: "Smart Home",
    price: 145000,
    originalPrice: 199000,
    rating: 4.8,
    reviewsCount: 520,
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80",
    tagline: "Otomasi penerangan hemat energi yang menyala saat Anda melangkah.",
    features: [
      "Deteksi sudut lebar 120° dengan jangkauan presisi hingga 7 meter",
      "Otomatis memadamkan lampu saat ruangan kosong selama 2 menit",
      "Baterai ultra awet hingga 2 tahun dengan mode low power",
      "Dapat ditempel di dinding tanpa perlu bor atau instalasi kabel rumit"
    ],
    energyEfficiency: "Cegah Lampu Terlupa",
    energyRatingBadge: "Smart Automation",
    specs: {
      "Jarak Deteksi": "5 - 7 Meter",
      "Sudut Deteksi": "120 Derajat",
      "Daya Tahan Baterai": "24 Bulan (Baterai CR2450)",
      "Koneksi": "Zigbee 3.0 / Bluetooth"
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testi-1",
    name: "Keluarga Pratama",
    role: "Pemilik Rumah Tinggal (Daya 3500 VA)",
    location: "Bandung, Jawa Barat",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    billBefore: "Rp 1.850.000 / bln",
    billAfter: "Rp 790.000 / bln",
    savingPercent: "Hemat 57%",
    quote: "Awalnya kami ragu apakah green tech sepadan dengan biayanya. Setelah pasang PLTS Atap 1.2 kWp dan ganti seluruh lampu ke Smart LED, tagihan listrik kami turun drastis lebih dari 1 juta rupiah per bulan!",
    implementedTech: ["PLTS Atap 1.2 kWp", "Smart LED Bulb", "Smart Plug"]
  },
  {
    id: "testi-2",
    name: "Ir. Hendra Kusuma",
    role: "Pengusaha Coworking & Ruko",
    location: "Gading Serpong, Tangerang",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    billBefore: "Rp 4.200.000 / bln",
    billAfter: "Rp 2.150.000 / bln",
    savingPercent: "Hemat 49%",
    quote: "Konsultasi lewat EcoAdvisor AI sangat membuka mata tentang 'vampir listrik' di kantor kami. Pemasangan Smart Thermostat dan otomasi timer AC langsung memangkas pengeluaran operasional kami setiap bulan.",
    implementedTech: ["AI AC Controller Hub", "EcoMotion Sensor", "Smart Plug Monitor"]
  },
  {
    id: "testi-3",
    name: "Ibu Ratna Dewi",
    role: "Ibu Rumah Tangga Cerdas (Daya 2200 VA)",
    location: "Surabaya, Jawa Timur",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    billBefore: "Rp 980.000 / bln",
    billAfter: "Rp 540.000 / bln",
    savingPercent: "Hemat 45%",
    quote: "Suhu AC yang tadinya selalu disetel 18°C sekarang kami stabilkan di 24°C plus colokan dispenser diatur timer otomatis. Rumah tetap adem, tapi dompet jauh lebih tenang!",
    implementedTech: ["Optimasi Suhu 24°C", "Smart Plug Timer", "Smart LED 9W"]
  }
];

export const CAMPAIGN_STATS = {
  totalHouseholds: "18.450+",
  co2SavedTons: "4.280 Ton",
  totalMoneySavedMilyar: "Rp 14.8 Milyar",
  cleanEnergyGeneratedMWh: "6.920 MWh"
};

export const FREQUENT_QUESTIONS = [
  "Berapa biaya awal pemasangan Solar Panel untuk rumah tangga?",
  "Bagaimana cara termudah menghemat listrik tanpa mengurangi kenyamanan?",
  "Apakah lampu LED benar-benar bisa menghemat hingga 80% daya?",
  "Bagaimana cara kerja Smart Plug mematikan 'vampir listrik'?"
];
