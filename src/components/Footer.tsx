import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import { Youtube, User2Icon, Instagram,  Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black/60 backdrop-blur-md text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link href="/" className="flex items-center">
          <Image
            src="/logo.jpg"
            alt="BG Wealth Club Logo"
            width={50}
            height={50}
            priority
            style={{ borderRadius: '5px' }}
          />
          <h1 className="text-xl font-bold gap-8 text-white">RamPrabha Mitti Kala Kendra</h1>
        </Link>
          <p className="text-white/80 text-sm">
            Premium quality Clay-pots and Handicrafts for all your needs.
            <br></br>
            Sabhi prakar ke mitti ke bartan uplabdh hai.
          </p>
          <div className="flex gap-4">
            <Youtube className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
            <Link href="/admin" className="hover:text-accent">
            <User2Icon className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" /></Link>
            <a href="https://www.instagram.com/create2customize/" target="_blank" rel="noopener noreferrer">
            <Instagram className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" /></a>
            
          </div>
        </div>

        <div>
          <h4 className="font-headline text-2xl font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-xl text-white/80">
            <li><Link href="/services" className="hover:text-accent">Our Services</Link></li>
            <li><Link href="/memory" className="hover:text-accent">Collectons</Link></li>
            <li><Link href="/storage" className="hover:text-accent">Store</Link></li>
            <li><Link href="/" className="hover:text-accent">Client Reviews</Link></li>
          </ul>
        </div> 

        <div>
          <h4 className="font-headline text-2xl font-semibold mb-4">Store Details</h4>
          <ul className="space-y-2 text-sm text-xl text-white/80">
            <h1>

Opening Hours:<br></br>
Mon – Sat: 9:00 AM – 7:00 PM<br></br>
Sunday: 10:00 AM – 5:00 PM<br></br>

Wholesale & Bulk Orders Available</h1>
          </ul>
        </div>

        <div>
          <h4 className="font-headline text-2xl font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm text-xl text-white/80">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>+91 89530 99535</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=GTvVlcSDZNwlWCdBjbBvPVlzVCxsPXmwFMfTlctjrwPMbqnVFKtQLLBKcZvdCMZLqWmxqpMptGhJL" className="hover:text-accent">kk2963155@gmail.com</a>
            </li>
            <li className="flex items-center gap-2">
              <a href="https://maps.app.goo.gl/sMd4qsHq4CDCyU2SA" target="_blank" rel="noopener noreferrer">
              <MapPin className="h-4 w-4" />
              <span>Bachchhaow Bazar, Varanasi 221011,  <br></br>
6WMR+45 Khanwa, Uttar Pradesh, India</span></a>
            </li>
          </ul>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/918953099535"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-5 px-4 py-2 bg-green-500 hover:bg-green-400 text-white font-semibold rounded-full transition-all duration-200 shadow-lg hover:shadow-green-500/40 hover:scale-105"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-sm text-white/60">
        © {new Date().getFullYear()} Create & Customize. All rights reserved.
        <br></br><a href="https://www.instagram.com/create2customize/" target="_blank" rel="noopener noreferrer">
      For Creating Website Contact Us </a>  
      
      </div>
    </footer>
  );
}
