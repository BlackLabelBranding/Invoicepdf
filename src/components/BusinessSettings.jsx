import React, { useMemo, useState } from 'react';
import { Settings2, Lock } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BUSINESS_TYPES } from '@/lib/businessTypes';

const toLines = (s) =>
  String(s || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

/**
 * A locked preview tile that visually shows the current image (logo/watermark)
 * but blocks editing and explains how to get premium customization.
 */
function LockedImageTile({
  label,
  value,
  placeholder = 'No image set',
  hint = 'Premium Custom Branding — contact Black Label Branding',
  opacityClass = '',
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>

      {/* Locked input appearance */}
      <div className="relative">
        <Input value={value || ''} disabled placeholder={placeholder} />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-muted-foreground">
          <Lock className="w-3.5 h-3.5" />
          Locked
        </div>
      </div>

      {/* Disabled file chooser row */}
      <div className="flex items-center gap-2">
        <Input type="file" accept="image/*" disabled />
      </div>

      {/* Preview box with overlay */}
      <div className="mt-2 border rounded-md overflow-hidden bg-muted/20 relative">
        <div className="p-3 flex items-center justify-center min-h-[84px]">
          {value ? (
            <img
              src={value}
              alt={`${label} preview`}
              className={`max-h-16 object-contain ${opacityClass}`}
            />
          ) : (
            <div className="text-sm text-muted-foreground">{placeholder}</div>
          )}
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55 backdrop-blur-[1px] flex items-center justify-center">
          <div className="text-center px-4">
            <div className="inline-flex items-center gap-2 text-white font-semibold">
              <Lock className="w-4 h-4" />
              Premium Feature
            </div>
            <div className="text-white/90 text-xs mt-1">{hint}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BusinessSettings({ profile, onSave }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(profile);

  const businessTypeOptions = useMemo(
    () => Object.entries(BUSINESS_TYPES).map(([key, value]) => ({ key, label: value.label })),
    []
  );

  const startEdit = () => {
    setDraft(profile);
    setOpen(true);
  };

  const handleSave = () => {
    // Save allowed fields. Everything else can be locked in App.jsx onSave wrapper.
    const normalized = {
      ...draft,
      contactLines: Array.isArray(draft.contactLines) ? draft.contactLines : toLines(draft.contactLines),
    };
    onSave(normalized);
    setOpen(false);
  };

  const premiumHint =
    'Premium Custom Branding — contact Black Label Branding to add your logo/watermark';

  return (
    <>
      <Button variant="outline" onClick={startEdit} className="gap-2">
        <Settings2 className="w-4 h-4" />
        Business Settings
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Business Settings</DialogTitle>
            <DialogDescription>
              Basic settings are available here. Logo/watermark customization is locked in the free tool.
              Want your brand on every PDF? Get a premium custom version from Black Label Branding.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Editable */}
            <div className="space-y-2">
              <Label>Business Type</Label>
              <Select
                value={draft.businessType}
                onValueChange={(v) => setDraft({ ...draft, businessType: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select business type" />
                </SelectTrigger>
                <SelectContent>
                  {businessTypeOptions.map((opt) => (
                    <SelectItem key={opt.key} value={opt.key}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Filename Prefix</Label>
              <Input
                value={draft.filenamePrefix || ''}
                onChange={(e) => setDraft({ ...draft, filenamePrefix: e.target.value })}
                placeholder="e.g., Document"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Business Name</Label>
              <Input
                value={draft.businessName || ''}
                onChange={(e) => setDraft({ ...draft, businessName: e.target.value })}
                placeholder="Your business name"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Tagline</Label>
              <Input
                value={draft.tagline || ''}
                onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
                placeholder="Short tagline (optional)"
              />
            </div>

            {/* LOCKED: Logo */}
            <LockedImageTile
              label="Logo"
              value={draft.logoUrl}
              placeholder="Black Label branding is applied"
              hint={premiumHint}
            />

            {/* LOCKED: Watermark */}
            <LockedImageTile
              label="Watermark"
              value={draft.watermarkUrl}
              placeholder="Black Label watermark is applied"
              hint={premiumHint}
              opacityClass="opacity-70"
            />

            {/* LOCKED: Contact Lines (matches your concern) */}
            <div className="space-y-2 md:col-span-2">
              <Label className="flex items-center gap-2">
                Contact Lines (one per line)
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Lock className="w-3.5 h-3.5" />
                  Locked
                </span>
              </Label>

              <div className="relative">
                <Textarea
                  value={
                    Array.isArray(draft.contactLines)
                      ? draft.contactLines.join('\n')
                      : (draft.contactLines || '')
                  }
                  disabled
                  rows={4}
                  placeholder={'City, State\nPhone\nEmail'}
                />

                <div className="absolute inset-0 pointer-events-none">
                  <div className="h-full w-full flex items-end justify-end p-3">
                    <div className="bg-black/60 text-white text-xs px-3 py-1 rounded-md flex items-center gap-2">
                      <Lock className="w-3.5 h-3.5" />
                      {premiumHint}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save Settings</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
