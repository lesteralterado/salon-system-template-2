'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Scissors, Image, MessageSquare, TrendingUp, ArrowRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import { defaultServices, defaultGallery } from '@/lib/constants';
import { ContactMessage } from '@/types';

export default function AdminDashboard() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  useEffect(() => {
    const storedMessages = localStorage.getItem('contact_messages');
    if (storedMessages) {
      setMessages(JSON.parse(storedMessages));
    }
  }, []);

  const stats = [
    {
      label: 'Active Services',
      value: defaultServices.filter(s => s.active).length,
      icon: Scissors,
      href: '/admin/services',
      color: 'bg-blue-500',
    },
    {
      label: 'Gallery Items',
      value: defaultGallery.length,
      icon: Image,
      href: '/admin/gallery',
      color: 'bg-green-500',
    },
    {
      label: 'Total Messages',
      value: messages.length,
      icon: MessageSquare,
      href: '/admin/messages',
      color: 'bg-purple-500',
    },
    {
      label: 'New This Week',
      value: messages.filter(m => {
        const created = new Date(m.createdAt);
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return created > weekAgo;
      }).length,
      icon: TrendingUp,
      href: '/admin/messages',
      color: 'bg-orange-500',
    },
  ];

  const recentMessages = messages.slice(-5).reverse();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--color-text)]">Dashboard</h1>
        <p className="text-[var(--color-text-muted)] mt-1">
          Welcome to the admin panel
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={stat.label} hover className="cursor-pointer">
            <Link href={stat.href as string}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[var(--color-text-muted)] text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center`}>
                  <stat.icon size={24} className="text-white" />
                </div>
              </div>
            </Link>
          </Card>
        ))}
      </div>

      {/* Recent Messages */}
      <Card padding="lg">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Recent Messages</h2>
          <Link
            href="/admin/messages"
            className="text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] flex items-center gap-1"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {recentMessages.length > 0 ? (
          <div className="space-y-4">
            {recentMessages.map((message) => (
              <div
                key={message.id}
                className="p-4 bg-[var(--color-surface)] rounded-[var(--radius-md)]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium">{message.name}</h4>
                    <p className="text-sm text-[var(--color-text-muted)]">{message.email}</p>
                  </div>
                  <span className="text-xs text-[var(--color-text-muted)]">
                    {new Date(message.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm mt-2 line-clamp-2">{message.message}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-[var(--color-text-muted)]">
            <MessageSquare size={48} className="mx-auto mb-4 opacity-50" />
            <p>No messages yet</p>
          </div>
        )}
      </Card>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <Link href="/admin/services">
          <Card hover className="text-center">
            <Scissors size={32} className="mx-auto mb-3 text-[var(--color-primary)]" />
            <h3 className="font-semibold mb-1">Manage Services</h3>
            <p className="text-sm text-[var(--color-text-muted)]">
              Add, edit, or remove services
            </p>
          </Card>
        </Link>
        <Link href="/admin/gallery">
          <Card hover className="text-center">
            <Image size={32} className="mx-auto mb-3 text-[var(--color-primary)]" />
            <h3 className="font-semibold mb-1">Manage Gallery</h3>
            <p className="text-sm text-[var(--color-text-muted)]">
              Update your portfolio images
            </p>
          </Card>
        </Link>
        <Link href="/admin/settings">
          <Card hover className="text-center">
            <MessageSquare size={32} className="mx-auto mb-3 text-[var(--color-primary)]" />
            <h3 className="font-semibold mb-1">Settings</h3>
            <p className="text-sm text-[var(--color-text-muted)]">
              Configure business information
            </p>
          </Card>
        </Link>
      </div>
    </div>
  );
}
