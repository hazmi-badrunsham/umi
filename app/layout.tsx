import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bedtime Stories',
  description: 'Sweet dreams begin with the perfect story',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        minHeight: '100vh',
        margin: 0 
      }}>
        <Header />
        <main style={{ flex: '1 0 auto' }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}