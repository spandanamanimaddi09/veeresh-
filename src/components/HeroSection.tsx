import { useState } from 'react';
import { ArrowRight, MessageCircle, PhoneCall, FileCheck2 } from 'lucide-react';
import { AGENCY_INFO } from '../data/passportData';

interface HeroSectionProps {
  onRequestCallback: () => void;
  onOpenChecklist: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/modern_passport_consultancy_1796919013811.jpg';

export function HeroSection({ onRequestCallback, onOpenChecklist }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const whatsappDirectHref = `https://wa.me/${AGENCY_INFO.whatsappDigits}?text=${encodeURIComponent(
    'Dear M V Passport Services,\n\nI would like to inquire regarding passport filing and documentation assistance in Secunderabad.\n\nThank you.'
  )}`;

  return (
    <section className="pt-6 pb-8 sm:pt-8 sm:pb-12 border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-column hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-medium text-[#9A5B13] mb-3 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>All Passport Services</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-600">{AGENCY_INFO.shortLandmark}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-600">{AGENCY_INFO.proprietor}</span>
              </p>

              <h1
                className="font-display font-semibold text-[#0F1E36] tracking-tight leading-[1.08] mb-4 max-w-2xl"
                style={{
                  fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                All passport services handled accurately in Secunderabad.
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[58ch] mb-6">
                Fresh passports, renewals, Tatkaal appointments, PCC, ECNR updates, minor filings,
                and name or spouse corrections—reviewed and submitted end to end at our desk opposite
                Sai Baba Temple.
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#0F1E36] hover:bg-[#182D4F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E36]"
                >
                  <MessageCircle className="w-4 h-4 text-[#F59E0B]" />
                  <span>Contact on WhatsApp Business</span>
                </a>

                <button
                  type="button"
                  onClick={onRequestCallback}
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2.5 text-sm font-semibold text-[#0F1E36] bg-white border border-slate-300 hover:border-[#0F1E36] hover:bg-slate-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E36]"
                >
                  <span>Schedule Callback</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenChecklist}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-[#0F1E36] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileCheck2 className="w-4 h-4 text-slate-500" />
                  <span>Checklist</span>
                </button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
              <span>{AGENCY_INFO.hoursWeekday}</span>
              <a
                href={AGENCY_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-mono tabular-nums font-medium text-[#0F1E36] hover:underline underline-offset-4"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#9A5B13]" />
                <span>{AGENCY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[240px] sm:min-h-[290px] rounded-xl overflow-hidden border border-slate-200 bg-[#0F1E36]">
              {!imageFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Modern passport consultancy consultation counter with executive passport folio and marble reception desk"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0F1E36] to-[#182D4F] text-[#FAF9F6]">
                  <FileCheck2 className="w-10 h-10 text-[#F59E0B] mb-3" />
                  <p className="font-display text-lg font-semibold mb-1">{AGENCY_INFO.name}</p>
                  <p className="text-xs text-slate-300">{AGENCY_INFO.shortLandmark}</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#091324]/85 via-[#091324]/35 to-transparent"
              />
              <div className="absolute bottom-3.5 left-4 right-4 text-[#FAF9F6]">
                <p className="text-xs text-slate-200/90">
                  Kummari Guda · Clock Tower Corridor · Near RPO Secunderabad
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Compact 4-column Key Facts Strip */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          <div className="p-4">
            <p className="font-mono tabular-nums text-xl font-medium text-[#0F1E36]">
              {AGENCY_INFO.rating}
            </p>
            <p className="text-xs font-medium text-slate-700 mt-0.5">{AGENCY_INFO.ratingSource}</p>
          </div>

          <div className="p-4">
            <p className="font-display text-lg font-semibold text-[#0F1E36]">
              All Passport Services
            </p>
            <p className="text-xs font-medium text-slate-700 mt-0.5">
              Fresh · Renewal · Tatkaal · PCC · Updates
            </p>
          </div>

          <div className="p-4">
            <p className="font-display text-lg font-semibold text-[#0F1E36]">
              Opposite Sai Baba Temple
            </p>
            <p className="text-xs font-medium text-slate-700 mt-0.5">
              Clock Tower · 2 min from Secunderabad RPO
            </p>
          </div>

          <div className="p-4">
            <p className="font-mono tabular-nums text-lg font-medium text-[#0F1E36]">
              {AGENCY_INFO.phoneDisplay}
            </p>
            <p className="text-xs font-medium text-slate-700 mt-0.5">Direct Phone & WhatsApp</p>
          </div>
        </div>
      </div>
    </section>
  );
}
