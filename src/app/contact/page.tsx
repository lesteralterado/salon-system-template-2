'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Send, CheckCircle } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Select from '@/components/ui/Select';
import { defaultBusinessInfo, serviceOptions } from '@/lib/constants';
import { ContactFormData } from '@/types';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const business = defaultBusinessInfo;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setSubmitStatus('success');
      reset();
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      {/* Hero Section */}
      <section className="relative py-32 bg-[var(--color-surface)] overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-[var(--color-accent)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[var(--color-primary)]/5 rounded-full blur-3xl" />
        
        <div className="container relative z-10">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-[var(--color-accent)] font-medium text-sm uppercase tracking-widest">
                Contact Us
              </span>
              <h1 className="text-5xl md:text-6xl font-medium mt-4 mb-6 font-[family-name:var(--font-heading)]">
                Get in Touch
              </h1>
              <p className="text-xl text-[var(--color-text-muted)] leading-relaxed">
                Have a question or want to book an appointment? We'd love to hear from you.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <FadeIn direction="left">
                <div>
                  <h2 className="text-3xl font-medium mb-2 font-[family-name:var(--font-heading)]">
                    Send us a Message
                  </h2>
                  <p className="text-[var(--color-text-muted)] mb-8 leading-relaxed">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>

                  <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        label="Name *"
                        placeholder="Your name"
                        {...register('name', { required: 'Name is required' })}
                        error={errors.name?.message}
                      />
                      <Input
                        label="Email *"
                        type="email"
                        placeholder="your@email.com"
                        {...register('email', { 
                          required: 'Email is required',
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Invalid email address'
                          }
                        })}
                        error={errors.email?.message}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        label="Phone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        {...register('phone')}
                      />
                      <Select
                        label="Service Interest"
                        options={serviceOptions}
                        {...register('service')}
                      />
                    </div>

                    <Textarea
                      label="Message *"
                      placeholder="Tell us about what you're looking for..."
                      {...register('message', { required: 'Message is required' })}
                      error={errors.message?.message}
                    />

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full md:w-auto"
                      loading={isSubmitting}
                      icon={!isSubmitting ? <Send size={20} /> : undefined}
                    >
                      Send Message
                    </Button>

                    {submitStatus === 'success' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-green-50 border border-green-200 rounded-[var(--radius-lg)] text-green-700 flex items-center gap-3"
                      >
                        <CheckCircle size={20} />
                        <span>Thank you! Your message has been sent successfully. We'll get back to you soon.</span>
                      </motion.div>
                    )}

                    {submitStatus === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-red-50 border border-red-200 rounded-[var(--radius-lg)] text-red-700"
                      >
                        Oops! Something went wrong. Please try again or contact us directly.
                      </motion.div>
                    )}
                  </form>
                </div>
              </FadeIn>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-5">
              <FadeIn direction="right" delay={0.2}>
                <div className="bg-[var(--color-surface)] rounded-[var(--radius-2xl)] p-8 lg:p-10">
                  <div className="space-y-8">
                    {/* Address */}
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                        <MapPin className="text-[var(--color-accent)]" size={22} />
                      </div>
                      <div>
                        <h3 className="font-medium text-lg mb-1">Address</h3>
                        <p className="text-[var(--color-text-muted)]">{business.address}</p>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                        <Phone className="text-[var(--color-accent)]" size={22} />
                      </div>
                      <div>
                        <h3 className="font-medium text-lg mb-1">Phone</h3>
                        <p className="text-[var(--color-text-muted)]">{business.phone}</p>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                        <Mail className="text-[var(--color-accent)]" size={22} />
                      </div>
                      <div>
                        <h3 className="font-medium text-lg mb-1">Email</h3>
                        <p className="text-[var(--color-text-muted)]">{business.email}</p>
                      </div>
                    </div>

                    {/* Hours */}
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                        <Clock className="text-[var(--color-accent)]" size={22} />
                      </div>
                      <div>
                        <h3 className="font-medium text-lg mb-2">Business Hours</h3>
                        <div className="space-y-1 text-[var(--color-text-muted)]">
                          <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                          <p>Saturday: 9:00 AM - 6:00 PM</p>
                          <p>Sunday: Closed</p>
                        </div>
                      </div>
                    </div>

                    {/* Social Media */}
                    <div className="pt-4 border-t border-[var(--color-secondary-dark)]">
                      <h3 className="font-medium text-lg mb-4">Follow Us</h3>
                      <div className="flex gap-3">
                        {business.social.facebook && (
                          <a
                            href={business.social.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300"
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
                            className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300"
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
                            className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300"
                            aria-label="Twitter"
                          >
                            <Twitter size={18} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[450px] w-full">
        <iframe
          src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1!2d${business.mapLocation.lng}!3d${business.mapLocation.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjEiTiA3NMKwMDAnMjEuNiJX!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Salon Location"
        />
      </section>
      <Footer />
    </>
  );
}
