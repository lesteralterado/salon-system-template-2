'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Scissors } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[var(--shadow-xs)] py-3'
          : 'bg-transparent py-6'
      )}
    >
      <div className="container">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className={cn(
              'p-2 rounded-full transition-all duration-300',
              isScrolled 
                ? 'bg-[var(--color-primary)] text-white' 
                : 'bg-white/20 text-white backdrop-blur-sm'
            )}>
              <Scissors size={18} />
            </div>
            <div className="flex flex-col">
              <span
                className={cn(
                  'text-2xl font-medium font-[family-name:var(--font-heading)] transition-colors duration-300',
                  isScrolled ? 'text-[var(--color-primary)]' : 'text-white'
                )}
              >
                Luxe
              </span>
              <span
                className={cn(
                  'text-xs tracking-[0.2em] uppercase transition-colors duration-300 -mt-1',
                  isScrolled ? 'text-[var(--color-text-muted)]' : 'text-white/70'
                )}
              >
                Beauty
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative text-sm font-medium tracking-wide transition-colors duration-300',
                  pathname === link.href
                    ? 'text-[var(--color-primary)]'
                    : isScrolled
                    ? 'text-[var(--color-text)] hover:text-[var(--color-primary)]'
                    : 'text-white/80 hover:text-white'
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.div
                    layoutId="underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--color-accent)]"
                  />
                )}
              </Link>
            ))}
            <Link
              href="/contact"
              className={cn(
                'px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300',
                isScrolled
                  ? 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-light)] hover:text-white hover:shadow-lg'
                  : 'bg-white text-[var(--color-primary)] hover:bg-[var(--color-secondary)]'
              )}
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={cn(
              'md:hidden p-2 rounded-lg transition-colors duration-300',
              isScrolled ? 'text-[var(--color-text)]' : 'text-white'
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-[var(--color-secondary-dark)]"
          >
            <div className="container py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'block py-3 text-base font-medium transition-colors border-b border-transparent',
                    pathname === link.href
                      ? 'text-[var(--color-primary)] border-[var(--color-primary)]'
                      : 'text-[var(--color-text)] hover:text-[var(--color-primary)]'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="block w-full text-center px-6 py-3 rounded-full bg-[var(--color-primary)] text-white font-medium mt-4"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
