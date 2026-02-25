'use client';

import { useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { defaultBusinessInfo } from '@/lib/constants';
import { BusinessInfo } from '@/types';

export default function AdminSettings() {
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo>(defaultBusinessInfo);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('business_info');
    if (stored) {
      setBusinessInfo(JSON.parse(stored));
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('business_info', JSON.stringify(businessInfo));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--color-text)]">Settings</h1>
        <p className="text-[var(--color-text-muted)] mt-1">
          Manage your business information
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* Business Info */}
        <Card padding="lg">
          <h2 className="text-xl font-semibold mb-6">Business Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Business Name"
              value={businessInfo.name}
              onChange={(e) => setBusinessInfo({ ...businessInfo, name: e.target.value })}
            />
            <Input
              label="Tagline"
              value={businessInfo.tagline}
              onChange={(e) => setBusinessInfo({ ...businessInfo, tagline: e.target.value })}
            />
            <Input
              label="Phone"
              value={businessInfo.phone}
              onChange={(e) => setBusinessInfo({ ...businessInfo, phone: e.target.value })}
            />
            <Input
              label="Email"
              type="email"
              value={businessInfo.email}
              onChange={(e) => setBusinessInfo({ ...businessInfo, email: e.target.value })}
            />
            <div className="md:col-span-2">
              <Input
                label="Address"
                value={businessInfo.address}
                onChange={(e) => setBusinessInfo({ ...businessInfo, address: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
                Description
              </label>
              <textarea
                value={businessInfo.description}
                onChange={(e) => setBusinessInfo({ ...businessInfo, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 rounded-[var(--radius-md)] border border-[var(--color-secondary-dark)] focus:outline-none focus:border-[var(--color-primary)]"
              />
            </div>
          </div>
        </Card>

        {/* Business Hours */}
        <Card padding="lg">
          <h2 className="text-xl font-semibold mb-6">Business Hours</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(businessInfo.hours).map(([day, hours]) => (
              <Input
                key={day}
                label={day.charAt(0).toUpperCase() + day.slice(1)}
                value={hours}
                onChange={(e) => setBusinessInfo({
                  ...businessInfo,
                  hours: { ...businessInfo.hours, [day]: e.target.value }
                })}
              />
            ))}
          </div>
        </Card>

        {/* Social Media */}
        <Card padding="lg">
          <h2 className="text-xl font-semibold mb-6">Social Media Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Facebook"
              value={businessInfo.social.facebook}
              onChange={(e) => setBusinessInfo({
                ...businessInfo,
                social: { ...businessInfo.social, facebook: e.target.value }
              })}
              placeholder="https://facebook.com/..."
            />
            <Input
              label="Instagram"
              value={businessInfo.social.instagram}
              onChange={(e) => setBusinessInfo({
                ...businessInfo,
                social: { ...businessInfo.social, instagram: e.target.value }
              })}
              placeholder="https://instagram.com/..."
            />
            <Input
              label="Twitter"
              value={businessInfo.social.twitter}
              onChange={(e) => setBusinessInfo({
                ...businessInfo,
                social: { ...businessInfo.social, twitter: e.target.value }
              })}
              placeholder="https://twitter.com/..."
            />
          </div>
        </Card>

        {/* Map Location */}
        <Card padding="lg">
          <h2 className="text-xl font-semibold mb-6">Map Location</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Latitude"
              type="number"
              step="any"
              value={businessInfo.mapLocation.lat}
              onChange={(e) => setBusinessInfo({
                ...businessInfo,
                mapLocation: { ...businessInfo.mapLocation, lat: parseFloat(e.target.value) }
              })}
            />
            <Input
              label="Longitude"
              type="number"
              step="any"
              value={businessInfo.mapLocation.lng}
              onChange={(e) => setBusinessInfo({
                ...businessInfo,
                mapLocation: { ...businessInfo.mapLocation, lng: parseFloat(e.target.value) }
              })}
            />
            <Input
              label="Map Address"
              value={businessInfo.mapLocation.address}
              onChange={(e) => setBusinessInfo({
                ...businessInfo,
                mapLocation: { ...businessInfo.mapLocation, address: e.target.value }
              })}
            />
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex items-center gap-4">
          <Button type="submit">
            Save Changes
          </Button>
          {saved && (
            <span className="text-green-600 font-medium">
              Settings saved successfully!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
