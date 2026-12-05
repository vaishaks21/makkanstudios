"use client";
import { useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Sparkles } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { SITE_CONFIG } from '@/data/site-content';

const SERVICE_OPTIONS = [
  'Ad Films',
  'Movie Posters',
  'Social & Marketing',
  'Branding',
  'Full Campaign',
];

const TIMELINE_OPTIONS = ['Urgent (< 2 weeks)', 'This Month', '1–2 Months', 'Just Exploring'];

export default function ProjectBriefModal({
  open,
  onOpenChange,
  initialService = 'Ad Films',
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialService?: string;
}) {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([initialService]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleService = (item: string) => {
    setSelectedServices((prev) =>
      prev.includes(item)
        ? prev.length > 1
          ? prev.filter((s) => s !== item)
          : prev
        : [...prev, item]
    );
  };

  const buildBriefText = () => {
    const lines = [
      'Hi Makkan Studios! 👋',
      '',
      `Name: ${name.trim() || 'Not specified'}`,
      `Brand / Film: ${brand.trim() || 'Not specified'}`,
      `Interested in: ${selectedServices.join(', ')}`,
      `Timeline: ${timeline}`,
      '',
      `Project Idea:`,
      notes.trim() || 'Looking to collaborate on a creative campaign / film.',
    ];
    return lines.join('\n');
  };

  const handleSendWhatsApp = () => {
    const text = encodeURIComponent(buildBriefText());
    window.open(
      `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(
      `Project Brief — ${brand.trim() || selectedServices.join(' + ')} (${name.trim() || 'New Inquiry'})`
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent aria-describedby={undefined} className="brief-dialog">
        <div className="brief-header">
          <span className="brief-eyebrow">
            <Sparkles size={13} aria-hidden="true" />
            START A STORY WITH CLAWS
          </span>
          <DialogTitle className="brief-title">Tell us what you’re plotting.</DialogTitle>
          <p className="brief-subtitle">
            Drop a quick brief below and send it straight to our WhatsApp or Email—no slow forms, no corporate blah.
          </p>
        </div>

        <form
          className="brief-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleSendWhatsApp();
          }}
        >
          <div className="brief-row">
            <label className="brief-field">
              <span>YOUR NAME</span>
              <input
                type="text"
                placeholder="e.g. Arjun / Production Lead"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="brief-field">
              <span>BRAND / FILM TITLE</span>
              <input
                type="text"
                placeholder="e.g. Studio / Product / Film"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              />
            </label>
          </div>

          <div className="brief-group">
            <span className="brief-label">WHAT ARE WE BUILDING?</span>
            <div className="brief-pills">
              {SERVICE_OPTIONS.map((service) => {
                const active = selectedServices.includes(service);
                return (
                  <button
                    key={service}
                    type="button"
                    className={`brief-pill ${active ? 'is-active' : ''}`}
                    onClick={() => toggleService(service)}
                    aria-pressed={active}
                  >
                    {service}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="brief-group">
            <span className="brief-label">TIMELINE</span>
            <div className="brief-pills">
              {TIMELINE_OPTIONS.map((item) => {
                const active = timeline === item;
                return (
                  <button
                    key={item}
                    type="button"
                    className={`brief-pill brief-pill-sm ${active ? 'is-active' : ''}`}
                    onClick={() => setTimeline(item)}
                    aria-pressed={active}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="brief-field">
            <span>YOUR IDEA OR BRIEF</span>
            <textarea
              rows={3}
              placeholder="Got a product launch, ad film, movie poster, or a beautifully weird brief? Spill it here..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>

          <div className="brief-actions">
            <button type="submit" className="brief-btn-whatsapp">
              <MessageCircle size={16} aria-hidden="true" />
              Send on WhatsApp
            </button>
            <button type="button" className="brief-btn-email" onClick={handleSendEmail}>
              <Mail size={16} aria-hidden="true" />
              Send via Email
            </button>
            <button
              type="button"
              className="brief-btn-copy"
              onClick={handleCopyBrief}
              aria-label="Copy brief text"
            >
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
