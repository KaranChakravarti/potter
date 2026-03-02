import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/layout/navbar';
import Image from 'next/image';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Varanasi Pottery',
  description: 'Varanasi Pottery, a collection of stories, experiences, and hand-crafted products from the city of Varanasi.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased relative min-h-screen">
         {/* Fixed Background for every page */}
         <div className="fixed inset-0 w-full h-full -z-10 bg-black">
          <Image
            src="/bg3.gif"
            alt="Animated Background"
            fill
            className="object-cover opacity-90"
            unoptimized={true}
            priority
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/40" />
        </div>
       
        <Navbar />
        {children}
        <Toaster />
        <Footer />
      </body>
    </html>
  );
}

