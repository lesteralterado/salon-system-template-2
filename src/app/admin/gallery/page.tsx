'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Trash2, X } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { GalleryItem } from '@/types';
import { defaultGallery } from '@/lib/constants';
import { generateId } from '@/lib/utils';

export default function AdminGallery() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('gallery');
    if (stored) {
      setGallery(JSON.parse(stored));
    } else {
      setGallery(defaultGallery);
      localStorage.setItem('gallery', JSON.stringify(defaultGallery));
    }
  }, []);

  const saveGallery = (newGallery: GalleryItem[]) => {
    setGallery(newGallery);
    localStorage.setItem('gallery', JSON.stringify(newGallery));
  };

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newItem: GalleryItem = {
      id: generateId(),
      src: formData.get('src') as string,
      alt: formData.get('alt') as string,
      caption: formData.get('caption') as string,
    };

    saveGallery([...gallery, newItem]);
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this image?')) {
      saveGallery(gallery.filter(item => item.id !== id));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-text)]">Gallery</h1>
          <p className="text-[var(--color-text-muted)] mt-1">
            Manage your salon gallery images
          </p>
        </div>
        <Button onClick={() => setIsAdding(true)}>
          <Plus size={20} className="mr-2" />
          Add Image
        </Button>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {gallery.map((item) => (
          <Card key={item.id} padding="none" className="relative group overflow-hidden">
            <div className="aspect-square relative">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(item.id)}
                  className="text-white hover:bg-red-500"
                >
                  <Trash2 size={20} />
                </Button>
              </div>
            </div>
            {item.caption && (
              <div className="p-3">
                <p className="text-sm font-medium truncate">{item.caption}</p>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Add Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <Card className="w-full max-w-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Add New Image</h2>
              <button
                onClick={() => setIsAdding(false)}
                className="p-2 hover:bg-[var(--color-surface)] rounded-[var(--radius-md)]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAdd} className="space-y-4">
              <Input
                label="Image URL"
                name="src"
                placeholder="https://..."
                required
              />
              <Input
                label="Alt Text"
                name="alt"
                placeholder="Describe the image..."
                required
              />
              <Input
                label="Caption (Optional)"
                name="caption"
                placeholder="Image caption..."
              />
              <div className="flex gap-4 pt-4">
                <Button type="submit" className="flex-1">
                  Add Image
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAdding(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
