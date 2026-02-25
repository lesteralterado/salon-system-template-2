'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Clock, Award, Users, Sparkles } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import Stagger, { StaggerItem } from '@/components/animations/Stagger';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { defaultServices, defaultTestimonials, defaultGallery } from '@/lib/constants';

export default function Home() {
  return (
    <>
      <Header />
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&h=1080&fit=crop"
            alt="Salon interior"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
          
          {/* Decorative elements */}
          <div className="absolute top-20 right-20 w-72 h-72 bg-[var(--color-accent)]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-[var(--color-primary)]/10 rounded-full blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative z-10 container">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm text-white/90 rounded-full text-sm font-medium mb-6 border border-white/20">
                <Sparkles size={16} className="text-[var(--color-accent)]" />
                Welcome to Luxe Beauty
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-5xl md:text-6xl lg:text-7xl font-medium text-white mb-6 font-[family-name:var(--font-heading)] leading-tight"
            >
              Where Beauty
              <br />
              <span className="text-[var(--color-accent)]">Meets Elegance</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-lg"
            >
              Experience luxury beauty services in a relaxing atmosphere. 
              Our expert stylists are dedicated to making you look and feel your absolute best.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/contact">
                <Button size="lg" className="bg-[var(--color-accent)] hover:bg-[var(--color-accent-light)] border-none">
                  Book Appointment
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[var(--color-primary)]">
                  Learn More
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border border-white/30 rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-white rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[var(--color-secondary)]">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Clock, value: '10+', label: 'Years Experience' },
              { icon: Users, value: '5K+', label: 'Happy Clients' },
              { icon: Award, value: '15+', label: 'Awards Won' },
              { icon: Star, value: '4.9', label: 'Rating' },
            ].map((stat, index) => (
              <FadeIn key={stat.label} delay={index * 0.1}>
                <div className="text-center group">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-white rounded-full mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                    <stat.icon size={24} className="text-[var(--color-accent)]" />
                  </div>
                  <p className="text-4xl font-medium text-[var(--color-primary)] mb-1 font-[family-name:var(--font-heading)]">{stat.value}</p>
                  <p className="text-sm text-[var(--color-text-muted)]">{stat.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white" id="services">
        <div className="container">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[var(--color-accent)] font-medium text-sm uppercase tracking-widest">
                Our Services
              </span>
              <h2 className="text-4xl md:text-5xl font-medium mt-3 mb-4 font-[family-name:var(--font-heading)]">
                Premium Beauty Services
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                From hair styling to spa treatments, we offer a comprehensive range of 
                beauty services to help you look and feel your absolute best.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {defaultServices.slice(0, 6).map((service, index) => (
              <StaggerItem key={service.id} direction="up">
                <Card hover className="h-full group p-6">
                  <div className="relative h-56 mb-6 overflow-hidden rounded-[var(--radius-lg)]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h3 className="text-xl font-medium mb-3 group-hover:text-[var(--color-accent)] transition-colors">{service.title}</h3>
                  <p className="text-[var(--color-text-muted)] text-sm mb-6 line-clamp-2 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between pt-5 border-t border-[var(--color-secondary-dark)]">
                    <span className="text-lg font-medium text-[var(--color-primary)]">
                      {service.price}
                    </span>
                    <span className="text-sm text-[var(--color-text-light)]">
                      {service.duration}
                    </span>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </div>

          <FadeIn delay={0.3}>
            <div className="text-center mt-14">
              <Link href="/contact">
                <Button variant="outline" size="lg">
                  View All Services
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <div className="relative">
                <div className="aspect-[4/5] relative rounded-[var(--radius-2xl)] overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=750&fit=crop"
                    alt="Our salon"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Floating card */}
                <div className="absolute -bottom-8 -right-4 md:-right-8 bg-white p-6 rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)]">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-3xl font-medium text-[var(--color-accent)] font-[family-name:var(--font-heading)]">10+</p>
                      <p className="text-xs text-[var(--color-text-muted)]">Years</p>
                    </div>
                    <div className="w-px h-12 bg-[var(--color-secondary-dark)]" />
                    <div className="text-center">
                      <p className="text-3xl font-medium text-[var(--color-accent)] font-[family-name:var(--font-heading)]">5K+</p>
                      <p className="text-xs text-[var(--color-text-muted)]">Clients</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <span className="text-[var(--color-accent)] font-medium text-sm uppercase tracking-widest">
                About Us
              </span>
              <h2 className="text-4xl md:text-5xl font-medium mt-3 mb-6 font-[family-name:var(--font-heading)]">
                A Passion for Beauty
              </h2>
              <p className="text-[var(--color-text-muted)] mb-6 leading-relaxed">
                At Luxe Beauty Salon, we believe everyone deserves to feel beautiful. 
                Our team of expert stylists and beauty professionals is dedicated to 
                providing you with an exceptional salon experience.
              </p>
              <p className="text-[var(--color-text-muted)] mb-8 leading-relaxed">
                With over 10 years of experience in the beauty industry, we've 
                helped thousands of clients achieve their beauty goals. We use only 
                the highest quality products and latest techniques to ensure you 
                get the best results.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <Link href="/about">
                  <Button>
                    Learn More About Us
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-white">
        <div className="container">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[var(--color-accent)] font-medium text-sm uppercase tracking-widest">
                Our Gallery
              </span>
              <h2 className="text-4xl md:text-5xl font-medium mt-3 mb-4 font-[family-name:var(--font-heading)]">
                Beautiful Transformations
              </h2>
              <p className="text-[var(--color-text-muted)]">
                Take a look at some of our favorite looks and transformations 
                created by our talented team.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {defaultGallery.slice(0, 6).map((item, index) => (
              <FadeIn key={item.id} delay={index * 0.1}>
                <div className="relative aspect-square overflow-hidden rounded-[var(--radius-lg)] group">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-[var(--color-primary)] text-white relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-64 h-64 border border-white rounded-full" />
          <div className="absolute bottom-10 right-10 w-96 h-96 border border-white rounded-full" />
        </div>

        <div className="container relative z-10">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[var(--color-accent)] font-medium text-sm uppercase tracking-widest">
                Testimonials
              </span>
              <h2 className="text-4xl md:text-5xl font-medium mt-3 mb-4 font-[family-name:var(--font-heading)]">
                What Our Clients Say
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {defaultTestimonials.map((testimonial, index) => (
              <FadeIn key={testimonial.id} delay={index * 0.1}>
                <div className="bg-white/5 backdrop-blur-sm rounded-[var(--radius-xl)] p-8 h-full border border-white/10">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-[var(--color-accent)] text-[var(--color-accent)]" />
                    ))}
                  </div>
                  <p className="text-white/80 mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[var(--color-accent)]">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium">{testimonial.name}</p>
                      <p className="text-sm text-white/50">Happy Client</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[var(--color-secondary)]">
        <div className="container">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-medium mb-6 font-[family-name:var(--font-heading)]">
                Ready to Look Your Best?
              </h2>
              <p className="text-[var(--color-text-muted)] text-lg mb-8 leading-relaxed">
                Book your appointment today and experience the luxury you deserve. 
                Our team is ready to help you achieve your beauty goals.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Your Appointment
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
      <Footer />
    </>
  );
}
