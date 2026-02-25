'use client';

import Link from 'next/link';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock, Scissors } from 'lucide-react';
import { defaultBusinessInfo } from '@/lib/constants';

export default function Footer() {
  const business = defaultBusinessInfo;

  return (
    <footer className="bg-[var(--color-primary)] text-white">
      {/* Main Footer */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-full bg-white/10">
                <Scissors size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-medium font-[family-name:var(--font-heading)]">
                  Luxe
                </span>
                <span className="text-xs tracking-[0.2em] uppercase -mt-1 text-white/60">
                  Beauty
                </span>
              </div>
            </Link>
            <p className="text-white/70 mb-6 leading-relaxed max-w-sm">
              {business.description}
            </p>
            <div className="flex gap-3">
              {business.social.facebook && (
                <a
                  href={business.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/10 hover:bg-[var(--color-accent)] transition-all duration-300"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
              )}
              {business.social.instagram && (
                <a
                  href={business.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/10 hover:bg-[var(--color-accent)] transition-all duration-300"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
              )}
              {business.social.twitter && (
                <a
                  href={business.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/10 hover:bg-[var(--color-accent)] transition-all duration-300"
                  aria-label="Twitter"
                >
                  <Twitter size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:col-start-7">
            <h4 className="text-lg font-medium mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-200">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-200">
                  Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-medium mb-6">Services</h4>
            <ul className="space-y-3">
              <li className="text-white/70">Haircut & Styling</li>
              <li className="text-white/70">Hair Coloring</li>
              <li className="text-white/70">Manicure & Pedicure</li>
              <li className="text-white/70">Facial Treatment</li>
              <li className="text-white/70">Bridal Makeup</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-medium mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/70">
                <MapPin size={18} className="flex-shrink-0 mt-0.5 text-[var(--color-accent)]" />
                <span className="text-sm">{business.address}</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Phone size={18} className="flex-shrink-0 text-[var(--color-accent)]" />
                <span className="text-sm">{business.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Mail size={18} className="flex-shrink-0 text-[var(--color-accent)]" />
                <span className="text-sm">{business.email}</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <Clock size={18} className="flex-shrink-0 mt-0.5 text-[var(--color-accent)]" />
                <div className="text-sm">
                  <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              © {new Date().getFullYear()} {business.name}. All rights reserved.
            </p>
            <p className="text-white/40 text-sm">
              Crafted with elegance
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
