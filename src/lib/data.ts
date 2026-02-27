// src/lib/data.ts
// All landing page content data – sourced from architecture blueprint Parts 1–6

export const siteConfig = {
  name: 'Sistem PKL & Magang',
  org: 'Diskominfo Kota Tasikmalaya',
  url: 'https://magang.diskominfo.tasikmalaya.go.id',
  email: 'diskominfo@tasikmalayakota.go.id',
  phone: '(0265) xxxxxx',
  address: 'Jl. Raya..., Kota Tasikmalaya',
};

export const activePeriod = {
  name: 'Semester Genap 2026',
  registration: '1 Feb – 15 Mar 2026',
  program: '1 Apr – 30 Jun 2026',
};

export const heroStats = [
  { number: '4',    label: 'Bidang Tersedia' },
  { number: '40+',  label: 'Kuota Magang'    },
  { number: '3–6',  label: 'Bulan Program'   },
  { number: '100%', label: 'Bersertifikat'   },
];

export const divisions = [
  {
    code: 'SKR',
    name: 'Sekretariat',
    fullName: 'Sekretariat & Administrasi',
    icon: '🗂️',
    color: 'green' as const,
    featured: false,
    description:
      'Pelajari tata kelola administrasi pemerintahan, pengelolaan dokumen resmi, dan sistem akuntansi instansi pemerintah.',
    skills: ['Administrasi Perkantoran', 'Akuntansi Pemerintahan', 'Manajemen Dokumen', 'Tata Naskah Dinas'],
    levels: ['SLTA', 'Kampus'],
  },
  {
    code: 'APT',
    name: 'APTIKA',
    fullName: 'Aplikasi & Infrastruktur TIK',
    icon: '💻',
    color: 'blue' as const,
    featured: true,
    description:
      'Terlibat langsung dalam pengembangan aplikasi layanan publik, pemeliharaan website pemerintah, dan pengelolaan infrastruktur jaringan kota.',
    skills: ['Pengembangan Aplikasi', 'Pemeliharaan Website', 'Infrastruktur Jaringan', 'DevOps & Cloud'],
    levels: ['SLTA', 'Kampus'],
  },
  {
    code: 'KPS',
    name: 'KIPAS',
    fullName: 'Keamanan Siber & Data',
    icon: '🛡️',
    color: 'purple' as const,
    featured: false,
    description:
      'Terlibat dalam monitoring keamanan siber, tata kelola data pemerintahan, dan audit sistem keamanan informasi skala kota.',
    skills: ['Cyber Security', 'Data Governance', 'Security Monitoring', 'Security Audit'],
    levels: ['SLTA', 'Kampus'],
  },
  {
    code: 'IKP',
    name: 'IKP',
    fullName: 'Informasi & Komunikasi Publik',
    icon: '📢',
    color: 'orange' as const,
    featured: false,
    description:
      'Kelola komunikasi digital pemerintah, produksi konten media sosial resmi, desain grafis, dan produksi multimedia untuk publik.',
    skills: ['Komunikasi Publik', 'Media Sosial Pemerintah', 'Desain Grafis', 'Produksi Multimedia'],
    levels: ['SLTA', 'Kampus'],
  },
];

export const benefits = [
  { icon: '🏆', title: 'Sertifikat Resmi Pemerintah',  bg: '#dbeafe', desc: 'Sertifikat magang berlogo resmi instansi pemerintah yang diakui secara nasional dan bernilai tinggi untuk karier.' },
  { icon: '🤝', title: 'Mentor Profesional ASN',        bg: '#dcfce7', desc: 'Dibimbing langsung oleh Aparatur Sipil Negara berpengalaman di bidang teknologi dan komunikasi pemerintahan.' },
  { icon: '💡', title: 'Proyek Nyata Berdampak',        bg: '#fef3c7', desc: 'Ikut terlibat dalam proyek-proyek nyata yang berdampak langsung pada layanan publik dan warga Kota Tasikmalaya.' },
  { icon: '🌐', title: 'Jaringan Pemerintahan',         bg: '#f3e8ff', desc: 'Bangun relasi profesional dengan ASN, pejabat, dan ekosistem pemerintahan kota sejak awal karier.' },
  { icon: '📚', title: 'Akses Materi Eksklusif',        bg: '#ffe4e6', desc: 'Akses modul pelatihan, SOP internal, panduan teknis, dan materi belajar yang tidak tersedia di tempat lain.' },
  { icon: '📊', title: 'Portofolio Terstruktur',        bg: '#ccfbf1', desc: 'Logbook dan laporan kegiatan harian yang terstruktur menjadi bukti kerja nyata di portofolio profesionalmu.' },
  { icon: '🎯', title: 'Seleksi Berbasis Kompetensi',   bg: '#fce7f3', desc: 'Proses seleksi transparan dan adil berbasis tes online. Tidak ada unsur subjektivitas dalam penilaian.' },
  { icon: '🖥️', title: 'Fasilitas Digital Modern',     bg: '#e0f2fe', desc: 'Bekerja dengan fasilitas IT modern, akses jaringan pemerintah, dan lingkungan kerja kondusif.' },
];

export const alurSteps = [
  {
    num: '01',
    title: 'Isi Form Pendaftaran',
    desc: 'Lengkapi data diri, pilih bidang penempatan, dan upload dokumen persyaratan (CV & Surat Pengantar).',
  },
  {
    num: '02',
    title: 'Akun Otomatis Dibuat',
    desc: 'Sistem otomatis membuatkan akun dan langsung mengarahkan ke halaman tes. Tanpa perlu login ulang.',
  },
  {
    num: '03',
    title: 'Ikuti Tes Online',
    desc: 'Kerjakan soal kompetensi yang disesuaikan dengan bidang pilihan dan tingkat pendidikanmu secara real-time.',
  },
  {
    num: '04',
    title: 'Hasil Instan & Dashboard',
    desc: 'Hasil tes langsung keluar. Jika lulus, kamu otomatis diarahkan ke dashboard magang dan siap memulai.',
  },
];

export const syaratSLTA = [
  'Siswa aktif kelas XI atau XII',
  'Membawa surat pengantar dari sekolah',
  'Memiliki minat di bidang yang dipilih',
  'Bersedia mengikuti jadwal kerja kantor',
];

export const syaratKampus = [
  'Mahasiswa aktif minimal semester 4',
  'Membawa surat pengantar dari kampus',
  'IPK minimal 2.75 (diutamakan ≥ 3.00)',
  'Berasal dari jurusan yang relevan',
];

export const dokumen = [
  { icon: '📄', name: 'Curriculum Vitae (CV)',        note: 'Format PDF, maks 5MB. Sertakan pengalaman dan keahlian relevan.' },
  { icon: '📝', name: 'Surat Pengantar Resmi',         note: 'Dari sekolah/kampus asal, ditandatangani kepala sekolah/kaprodi.' },
  { icon: '🪪', name: 'NIK (Nomor Induk Kependudukan)', note: '16 digit NIK sesuai KTP/KK. Wajib valid dan aktif.' },
];
