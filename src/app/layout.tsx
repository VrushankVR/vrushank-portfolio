import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Vrushank Raja | Network & Software Engineer',
  description:
    'Portfolio of Vrushank Raja – MS Telecommunications Engineering at University of Maryland. Specializing in network automation, cloud infrastructure, and protocol engineering.',
  keywords: [
    'Vrushank Raja',
    'Network Engineer',
    'Software Engineer',
    'Network Automation',
    'University of Maryland',
    'Portfolio',
  ],
  authors: [{ name: 'Vrushank Raja' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
