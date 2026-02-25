'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Award, Heart, Sparkles, Star, ArrowRight, Check } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import Stagger, { StaggerItem } from '@/components/animations/Stagger';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { defaultTeam } from '@/lib/constants';

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'We are passionate about making every client feel beautiful and confident in their own skin.',
    },
    {
      icon: Sparkles,
      title: 'Excellence',
      description: 'We strive for excellence in every service, using the latest techniques and premium products.',
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'Quality is at the heart of everything we do, from the products we use to the services we provide.',
    },
  ];

  const timeline = [
    { year: '2014', title: 'Founded', description: 'Luxe Beauty Salon was founded with a vision to create a luxurious beauty experience.' },
    { year: '2016', title: 'Expansion', description: 'Expanded our services to include spa treatments and bridal makeup services.' },
    { year: '2018', title: 'Recognition', description: 'Named Best Salon in the city by Local Beauty Magazine.' },
    { year: '2020', title: 'Growth', description: 'Reached 5000+ happy clients and expanded our team of experts.' },
    { year: '2024', title: 'Today', description: 'Continuing to deliver exceptional beauty services with a focus on client satisfaction.' },
  ];

  return (
    <>
      <Header />
      {/* Hero Section */}
      <section className="relative py-32 bg-[var(--color-surface)] overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-accent)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-primary)]/5 rounded-full blur-3xl" />
        
        <div className="container relative z-10">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-[var(--color-accent)] font-medium text-sm uppercase tracking-widest">
                About Us
              </span>
              <h1 className="text-5xl md:text-6xl font-medium mt-4 mb-6 font-[family-name:var(--font-heading)]">
                Our Story
              </h1>
              <p className="text-xl text-[var(--color-text-muted)] leading-relaxed">
                We believe everyone deserves to feel beautiful. Learn more about our journey 
                and the passion behind Luxe Beauty Salon.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <div className="relative">
                <div className="aspect-[4/5] relative rounded-[var(--radius-2xl)] overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=750&fit=crop"
                    alt="Our story"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[var(--color-accent)]/10 rounded-full -z-10" />
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <span className="text-[var(--color-accent)] font-medium text-sm uppercase tracking-widest">
                Our Story
              </span>
              <h2 className="text-4xl font-medium mt-3 mb-6 font-[family-name:var(--font-heading)]">
                A Decade of Beauty Excellence
              </h2>
              <div className="space-y-5 text-[var(--color-text-muted)] leading-relaxed">
                <p>
                  Founded in 2014, Luxe Beauty Salon began with a simple mission: to create a 
                  sanctuary where people could escape the everyday and indulge in beauty and self-care.
                </p>
                <p>
                  What started as a small boutique salon has grown into one of the most sought-after 
                  beauty destinations in the city. Our team of passionate stylists and beauty 
                  professionals share a common goal - to help every client look and feel their absolute best.
                </p>
                <p>
                  We believe that beauty is not just about appearance, but about feeling confident, 
                  empowered, and comfortable in your own skin. Every service we offer is designed to 
                  enhance your natural beauty and boost your self-esteem.
                </p>
                <p>
                  At Luxe Beauty Salon, we use only the highest quality products and stay up-to-date 
                  with the latest trends and techniques in the beauty industry. Your satisfaction is 
                  our greatest reward.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="container">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[var(--color-accent)] font-medium text-sm uppercase tracking-widest">
                Our Journey
              </span>
              <h2 className="text-4xl font-medium mt-3 font-[family-name:var(--font-heading)]">
                Milestones & Achievements
              </h2>
            </div>
          </FadeIn>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <FadeIn key={item.year} delay={index * 0.1}>
                <div className="flex gap-8 pb-12 last:pb-0 group">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-medium ring-4 ring-[var(--color-primary)]/10 group-hover:ring-[var(--color-accent)]/20 transition-all">
                      {item.year}
                    </div>
                    {index < timeline.length - 1 && (
                      <div className="w-0.5 h-full bg-[var(--color-secondary-dark)] mt-4 group-hover:bg-[var(--color-accent)]/30 transition-colors" />
                    )}
                  </div>
                  <div className="pb-8 pt-1">
                    <h3 className="text-xl font-medium mb-2">{item.title}</h3>
                    <p className="text-[var(--color-text-muted)] leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="container">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[var(--color-accent)] font-medium text-sm uppercase tracking-widest">
                Our Values
              </span>
              <h2 className="text-4xl font-medium mt-3 font-[family-name:var(--font-heading)]">
                What Drives Us
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <StaggerItem key={value.title} direction="up">
                <Card variant="elevated" className="text-center h-full group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--color-secondary)] rounded-full mb-6 group-hover:bg-[var(--color-accent)]/10 transition-colors">
                    <value.icon size={32} className="text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors" />
                  </div>
                  <h3 className="text-xl font-medium mb-3">{value.title}</h3>
                  <p className="text-[var(--color-text-muted)] leading-relaxed">{value.description}</p>
                </Card>
              </StaggerItem>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="container">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[var(--color-accent)] font-medium text-sm uppercase tracking-widest">
                Our Team
              </span>
              <h2 className="text-4xl font-medium mt-3 font-[family-name:var(--font-heading)]">
                Meet Our Experts
              </h2>
              <p className="text-[var(--color-text-muted)] mt-4 leading-relaxed">
                Our team of talented professionals is dedicated to providing you with 
                the best beauty experience.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {defaultTeam.map((member, index) => (
              <StaggerItem key={member.id} direction="up">
                <Card hover className="text-center h-full group">
                  <div className="relative w-32 h-32 mx-auto mb-5 rounded-full overflow-hidden ring-4 ring-[var(--color-secondary)] group-hover:ring-[var(--color-accent)]/30 transition-all">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-medium mb-1 group-hover:text-[var(--color-accent)] transition-colors">{member.name}</h3>
                  <p className="text-[var(--color-accent)] text-sm mb-3 font-medium">{member.role}</p>
                  <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">{member.bio}</p>
                </Card>
              </StaggerItem>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <span className="text-[var(--color-accent)] font-medium text-sm uppercase tracking-widest">
                Why Choose Us
              </span>
              <h2 className="text-4xl font-medium mt-3 mb-6 font-[family-name:var(--font-heading)]">
                Experience the Luxe Difference
              </h2>
              <div className="space-y-4">
                {[
                  'Expert stylists with 10+ years of experience',
                  'Premium products from top beauty brands',
                  'Personalized consultations for every client',
                  'Relaxing, luxurious salon atmosphere',
                  'Flexible appointment scheduling',
                  'Satisfaction guaranteed on all services'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[var(--color-accent)]/10 flex items-center justify-center flex-shrink-0">
                      <Check size={14} className="text-[var(--color-accent)]" />
                    </div>
                    <span className="text-[var(--color-text-muted)]">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/contact">
                  <Button>
                    Book Your Visit
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <div className="relative">
                <div className="aspect-[4/3] relative rounded-[var(--radius-2xl)] overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=450&fit=crop"
                    alt="Salon interior"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
