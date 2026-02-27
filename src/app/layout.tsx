import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sistem PKL & Magang – Diskominfo Kota Tasikmalaya',
  description:
    'Daftarkan diri Anda untuk program PKL dan Magang di Dinas Komunikasi dan Informatika Kota Tasikmalaya. Pengalaman nyata di bidang teknologi, keamanan siber, komunikasi publik, dan administrasi pemerintahan.',
  keywords: ['PKL', 'magang', 'Diskominfo', 'Tasikmalaya', 'internship', 'pemerintah'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
