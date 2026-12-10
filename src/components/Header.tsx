import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { WHATSAPP_INQUIRY_TEMPLATES, buildWhatsAppUrl } from '../data/passportData';

interface HeaderProps {
  onRequestCallback: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Checklist', href: '#checklist' },
  { label: 'Visit Guide', href: '#visit-guide' },
  { label: 'Contact', href: '#callback' },
];

export function Header({ onRequestCallback }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(WHATSAPP_INQUIRY_TEMPLATES[0].message);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handleMobileCallback = () => {
    setMobileOpen(false);
    onRequestCallback();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark only */}
        <a
          href="#"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#0F1E36] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F1E36] rounded-sm"
        >
          M V Passport Services
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0F1E36] hover:underline underline-offset-4 decoration-slate-300 transition-colors duration-150 whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F1E36] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (direct WhatsApp Business contact) + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 text-sm font-semibold text-[#FAF9F6] bg-[#0F1E36] hover:bg-[#182D4F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E36]"
          >
            <MessageCircle className="w-4 h-4 text-[#F59E0B]" />
            <span>WhatsApp Inquiry</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 bg-white text-[#0F1E36] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-[#FAF9F6] px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="block px-3 py-2.5 text-base font-medium text-slate-700 hover:text-[#0F1E36] hover:bg-slate-100/70 rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 space-y-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#0F1E36] hover:bg-[#182D4F] rounded-lg transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#F59E0B]" />
              <span>WhatsApp Business Inquiry</span>
            </a>
            <button
              type="button"
              onClick={handleMobileCallback}
              className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#0F1E36] bg-white border border-slate-300 hover:border-[#0F1E36] rounded-lg transition-colors cursor-pointer"
            >
              Schedule a Callback
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
