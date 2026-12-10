import { ArrowUpRight, CheckCircle2, FileText, MessageCircle } from 'lucide-react';
import {
  ADDITIONAL_PASSPORT_SERVICES,
  PASSPORT_SERVICES,
  buildWhatsAppUrl,
  type ChecklistCategoryId,
  type PassportServiceItem,
} from '../data/passportData';

interface ServicesSectionProps {
  onSelectForChecklist: (categoryId: ChecklistCategoryId) => void;
  onSelectForCallback: (serviceTitle: string) => void;
}

export function ServicesSection({
  onSelectForChecklist,
  onSelectForCallback,
}: ServicesSectionProps) {
  const allServicesWhatsAppUrl = buildWhatsAppUrl(
    'Dear M V Passport Services,\n\nI have a passport-related requirement (PCC / ECNR / Special Category) and would like professional guidance. Kindly advise.\n\nThank you.'
  );

  return (
    <section id="services" className="py-10 sm:py-12 border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#9A5B13] mb-1.5">
              Complete Passport Coverage
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1E36] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Every passport service handled under one desk.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Fresh filings, renewals, Tatkaal, PCC, and file corrections prepared accurately at our
            Secunderabad office.
          </p>
        </div>

        {/* Asymmetric 3-column bento layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PASSPORT_SERVICES.map((service: PassportServiceItem) => {
            const serviceWhatsAppUrl = buildWhatsAppUrl(
              `Dear M V Passport Services,\n\nI would like to inquire about "${service.title}". Kindly advise on document requirements and consultation availability.\n\nThank you.`
            );

            return (
              <article
                key={service.id}
                className={`bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300 ${
                  service.featured ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-mono tabular-nums font-medium text-[#9A5B13]">
                      {service.index}. {service.categoryLabel}
                    </span>
                    <span>{service.turnaroundNote}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[#0F1E36] mb-1.5">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3 max-w-[62ch]">
                    {service.description}
                  </p>

                  <ul className="space-y-1.5 border-t border-slate-100 pt-3 mb-4">
                    {service.deliverables.slice(0, 2).map((item) => (
                      <li
                        key={item}
                        className="text-xs text-slate-700 flex items-start gap-2"
                      >
                        <span aria-hidden="true" className="text-[#9A5B13] font-mono">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={serviceWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-semibold text-[#FAF9F6] bg-[#0F1E36] hover:bg-[#182D4F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectForCallback(service.title)}
                      className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#0F1E36] bg-[#FAF9F6] border border-slate-300 hover:border-[#0F1E36] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Callback</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectForChecklist(service.linkedChecklistId)}
                    className="inline-flex items-center gap-1 min-h-[38px] px-2 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0F1E36] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-slate-500" />
                    <span>Checklist</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Compact All-Passport Services Coverage Strip */}
        <div className="mt-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0F1E36]">
                All Additional Passport & Clearance Services
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                PCC, ECNR updates, jumbo booklets, senior citizen filings, and RPO file guidance.
              </p>
            </div>
            <a
              href={allServicesWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-2 text-xs font-semibold text-[#FAF9F6] bg-[#0F1E36] hover:bg-[#182D4F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-2">
            {ADDITIONAL_PASSPORT_SERVICES.map((item) => (
              <div key={item} className="flex items-start gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#9A5B13] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
