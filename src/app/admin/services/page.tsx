'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Check } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import { Service } from '@/types';
import { defaultServices } from '@/lib/constants';
import { generateId } from '@/lib/utils';

export default function AdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('services');
    if (stored) {
      setServices(JSON.parse(stored));
    } else {
      setServices(defaultServices);
      localStorage.setItem('services', JSON.stringify(defaultServices));
    }
  }, []);

  const saveServices = (newServices: Service[]) => {
    setServices(newServices);
    localStorage.setItem('services', JSON.stringify(newServices));
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this service?')) {
      saveServices(services.filter(s => s.id !== id));
    }
  };

  const handleToggleActive = (id: string) => {
    saveServices(
      services.map(s =>
        s.id === id ? { ...s, active: !s.active } : s
      )
    );
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const serviceData: Service = {
      id: editingService?.id || generateId(),
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      price: formData.get('price') as string,
      duration: formData.get('duration') as string,
      image: formData.get('image') as string || editingService?.image || '',
      active: editingService?.active ?? true,
    };

    if (editingService) {
      saveServices(services.map(s => s.id === editingService.id ? serviceData : s));
    } else {
      saveServices([...services, serviceData]);
    }

    setIsEditing(false);
    setEditingService(null);
  };

  const openEdit = (service?: Service) => {
    setEditingService(service || null);
    setIsEditing(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-text)]">Services</h1>
          <p className="text-[var(--color-text-muted)] mt-1">
            Manage your salon services
          </p>
        </div>
        <Button onClick={() => openEdit()}>
          <Plus size={20} className="mr-2" />
          Add Service
        </Button>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Card key={service.id} className={!service.active ? 'opacity-60' : ''}>
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <button
                onClick={() => handleToggleActive(service.id)}
                className={`p-1 rounded-full ${service.active ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}
              >
                {service.active ? <Check size={16} /> : <X size={16} />}
              </button>
            </div>
            <p className="text-sm text-[var(--color-text-muted)] mb-4 line-clamp-2">
              {service.description}
            </p>
            <div className="flex items-center justify-between text-sm mb-4">
              <span className="font-semibold text-[var(--color-primary)]">{service.price}</span>
              <span className="text-[var(--color-text-muted)]">{service.duration}</span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => openEdit(service)} className="flex-1">
                <Edit2 size={16} className="mr-1" />
                Edit
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(service.id)}
                className="text-[var(--color-error)] hover:bg-red-50"
              >
                <Trash2 size={16} />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">
                {editingService ? 'Edit Service' : 'Add New Service'}
              </h2>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditingService(null);
                }}
                className="p-2 hover:bg-[var(--color-surface)] rounded-[var(--radius-md)]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <Input
                label="Service Title"
                name="title"
                defaultValue={editingService?.title}
                placeholder="e.g., Haircut & Styling"
                required
              />
              <Textarea
                label="Description"
                name="description"
                defaultValue={editingService?.description}
                placeholder="Describe the service..."
                required
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Price"
                  name="price"
                  defaultValue={editingService?.price}
                  placeholder="e.g., $45"
                  required
                />
                <Input
                  label="Duration"
                  name="duration"
                  defaultValue={editingService?.duration}
                  placeholder="e.g., 45 min"
                  required
                />
              </div>
              <Input
                label="Image URL"
                name="image"
                defaultValue={editingService?.image}
                placeholder="https://..."
              />
              <div className="flex gap-4 pt-4">
                <Button type="submit" className="flex-1">
                  {editingService ? 'Save Changes' : 'Add Service'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsEditing(false);
                    setEditingService(null);
                  }}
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
