'use client';

import { useState, useEffect } from 'react';
import { Trash2, Check, CheckCircle, Mail, Phone, Calendar } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { ContactMessage } from '@/types';

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('contact_messages');
    if (stored) {
      setMessages(JSON.parse(stored));
    }
  }, []);

  const saveMessages = (newMessages: ContactMessage[]) => {
    setMessages(newMessages);
    localStorage.setItem('contact_messages', JSON.stringify(newMessages));
  };

  const handleMarkAsRead = (id: string) => {
    saveMessages(
      messages.map(m =>
        m.id === id ? { ...m, read: true } : m
      )
    );
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this message?')) {
      const newMessages = messages.filter(m => m.id !== id);
      saveMessages(newMessages);
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
    }
  };

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--color-text)]">Messages</h1>
        <p className="text-[var(--color-text-muted)] mt-1">
          {unreadCount > 0 ? `${unreadCount} unread messages` : 'All messages read'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-1 space-y-4">
          {messages.length > 0 ? (
            messages
              .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
              .map((message) => (
                <Card
                  key={message.id}
                  hover
                  className={`cursor-pointer ${
                    selectedMessage?.id === message.id
                      ? 'ring-2 ring-[var(--color-primary)]'
                      : ''
                  } ${!message.read ? 'bg-blue-50' : ''}`}
                  onClick={() => {
                    setSelectedMessage(message);
                    if (!message.read) {
                      handleMarkAsRead(message.id);
                    }
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold">{message.name}</h4>
                      <p className="text-sm text-[var(--color-text-muted)]">{message.email}</p>
                    </div>
                    {!message.read && (
                      <span className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                    )}
                  </div>
                  <p className="text-sm mt-2 line-clamp-2">{message.message}</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-2">
                    {new Date(message.createdAt).toLocaleDateString()}
                  </p>
                </Card>
              ))
          ) : (
            <Card className="text-center py-12">
              <Mail size={48} className="mx-auto mb-4 text-[var(--color-text-muted)] opacity-50" />
              <p className="text-[var(--color-text-muted)]">No messages yet</p>
            </Card>
          )}
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-2">
          {selectedMessage ? (
            <Card padding="lg">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold">{selectedMessage.name}</h2>
                  <div className="flex items-center gap-4 mt-2 text-sm text-[var(--color-text-muted)]">
                    <span className="flex items-center gap-1">
                      <Mail size={16} />
                      {selectedMessage.email}
                    </span>
                    {selectedMessage.phone && (
                      <span className="flex items-center gap-1">
                        <Phone size={16} />
                        {selectedMessage.phone}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1 text-sm text-[var(--color-text-muted)]">
                    <Calendar size={16} />
                    {new Date(selectedMessage.createdAt).toLocaleDateString()}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(selectedMessage.id)}
                    className="text-[var(--color-error)] hover:bg-red-50"
                  >
                    <Trash2 size={18} />
                  </Button>
                </div>
              </div>

              {selectedMessage.service && (
                <div className="mb-4 p-3 bg-[var(--color-surface)] rounded-[var(--radius-md)]">
                  <span className="text-sm font-medium">Service Interest: </span>
                  <span className="text-sm text-[var(--color-text-muted)]">{selectedMessage.service}</span>
                </div>
              )}

              <div className="p-4 bg-[var(--color-surface)] rounded-[var(--radius-md)]">
                <p className="whitespace-pre-wrap">{selectedMessage.message}</p>
              </div>

              <div className="flex gap-4 mt-6">
                <a href={`mailto:${selectedMessage.email}`}>
                  <Button variant="outline">
                    <Mail size={18} className="mr-2" />
                    Reply via Email
                  </Button>
                </a>
                {selectedMessage.phone && (
                  <a href={`tel:${selectedMessage.phone}`}>
                    <Button variant="outline">
                      <Phone size={18} className="mr-2" />
                      Call
                    </Button>
                  </a>
                )}
              </div>
            </Card>
          ) : (
            <Card className="h-full flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <Mail size={48} className="mx-auto mb-4 text-[var(--color-text-muted)] opacity-50" />
                <p className="text-[var(--color-text-muted)]">
                  Select a message to view details
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
