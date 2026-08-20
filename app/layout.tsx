import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dr. Hailu Geremew | Nuclear Physics & Radiation Science',
  description:
    'Academic portfolio of Dr. Hailu Geremew, Assistant Professor of Nuclear Physics at Wollo University, Ethiopia.',
  metadataBase: new URL('https://hailu-geremew.vercel.app'),
  openGraph: {
    title: 'Dr. Hailu Geremew | Nuclear Physics & Radiation Science',
    description:
      'Research in nuclear physics, environmental radioactivity, radon science, radiation protection and medical radionuclides.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
