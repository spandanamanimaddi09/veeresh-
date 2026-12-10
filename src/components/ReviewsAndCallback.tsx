import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  PhoneCall,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  AGENCY_INFO,
  DATA_ACCURACY_PLEDGE,
  PASSPORT_SERVICES,
  VERIFIED_REVIEWS,
  WHATSAPP_INQUIRY_TEMPLATES,
  buildWhatsAppUrl,
} from '../data/passportData';

interface ReviewsAndCallbackProps {
  preselectedService: string;
}

interface SavedCallbackReceipt {
  applicantName: string;
  phone: string;
  serviceType: string;
  timeWindow: string;
  notes: string;
  submittedAt: string;
}

const CALLBACK_STORAGE_KEY = 'mv_passport_callback_receipt_v1';

const TIME_WINDOWS = [
  'Morning (9:30 AM – 12:30 PM)',
  'Afternoon (12:30 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
  'Priority Business Callback',
];

export function ReviewsAndCallback({ preselectedService }: ReviewsAndCallbackProps) {
  const [applicantName, setApplicantName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState(
    preselectedService || PASSPORT_SERVICES[0].title
  );
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SavedCallbackReceipt | null>(() => {
    try {
      const raw = localStorage.getItem(CALLBACK_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedCallbackReceipt) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (preselectedService) {
      setServiceType(preselectedService);
    }
  }, [preselectedService]);

  const serviceOptions = [
    ...PASSPORT_SERVICES.map((s) => s.title),
    'Police Clearance Certificate (PCC)',
    'ECNR / Jumbo Booklet / Senior Citizen',
    'Corporate / Bulk Employee Inquiry',
    'Other Passport Inquiry',
  ];

  const sanitizePhoneDigits = (raw: string) => raw.replace(/\D/g, '');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = applicantName.trim();
    const digits = sanitizePhoneDigits(phone);
    const normalizedTenDigits =
      digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name or company representative name.');
      return;
    }

    if (normalizedTenDigits.length !== 10) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    setErrorMsg(null);
    const newReceipt: SavedCallbackReceipt = {
      applicantName: trimmedName,
      phone: `+91 ${normalizedTenDigits.slice(0, 5)} ${normalizedTenDigits.slice(5)}`,
      serviceType,
      timeWindow,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setReceipt(newReceipt);
    try {
      localStorage.setItem(CALLBACK_STORAGE_KEY, JSON.stringify(newReceipt));
    } catch {
      // Ignore storage errors
    }
  };

  const handleResetReceipt = () => {
    setReceipt(null);
    setApplicantName('');
    setPhone('');
    setNotes('');
    setErrorMsg(null);
    try {
      localStorage.removeItem(CALLBACK_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const buildPersonalizedWhatsAppLink = (data: {
    name?: string;
    phone?: string;
    service: string;
    window: string;
    notes?: string;
  }) => {
    const parts = [
      `Dear M V Passport Services (Secunderabad),`,
      '',
      data.name ? `Applicant / Contact Name: ${data.name}` : null,
      data.phone ? `Contact Number: ${data.phone}` : null,
      `Requirement: ${data.service}`,
      `Preferred Window: ${data.window}`,
      data.notes ? `Details: ${data.notes}` : null,
      '',
      `Kindly advise on the required documents and consultation schedule.`,
    ].filter((line) => line !== null);
    return buildWhatsAppUrl(parts.join('\n'));
  };

  return (
    <>
      {/* Reviews + Verification Pledge */}
      <section id="reviews" className="py-10 sm:py-12 bg-[#F4F1EA]/70 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#9A5B13] mb-1.5">
                Verified Client Proof & Standards
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1E36] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Rated 4.7 / 5 across Secunderabad applicants.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md">
              Justdial client reviews paired with our pre-submission accuracy checks.
            </p>
          </div>

          {/* 3-Column Verified Reviews */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            {VERIFIED_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2.5">
                    <span className="font-medium text-[#0F1E36]">{review.serviceUsed}</span>
                    <span className="font-mono tabular-nums font-medium text-[#9A5B13]">
                      {review.rating}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
                    “{review.quote}”
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-900">{review.reviewer}</span>
                  <span>{review.dateContext}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Compact 3-Point Accuracy Pledge */}
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3.5">
              <ShieldCheck className="w-4 h-4 text-[#0F1E36]" />
              <h3 className="font-display text-base font-semibold text-[#0F1E36]">
                Pre-Submission Accuracy Standards
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {DATA_ACCURACY_PLEDGE.map((item) => (
                <div key={item.step} className="space-y-1">
                  <p className="font-mono tabular-nums text-xs font-medium text-[#9A5B13]">
                    {item.step}. {item.title}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Formal Business WhatsApp Desk + Validated Callback Form */}
      <section id="callback" className="py-10 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-6">
            <p className="text-xs font-medium text-[#9A5B13] mb-1.5">
              Business & Client Communication Desk
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1E36] tracking-tight mb-2"
              style={{ textWrap: 'balance' }}
            >
              WhatsApp Business desk or formal callback.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Launch a pre-formatted WhatsApp inquiry in one click, call our desk, or submit your
              details below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left column: Direct WhatsApp Business Quick-Launch + Phone Desk */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#0F1E36] text-[#FAF9F6] rounded-xl p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#F59E0B] mb-0.5">
                      Direct WhatsApp Business
                    </p>
                    <h3 className="font-display text-lg font-semibold">
                      One-Click Business Inquiries
                    </h3>
                  </div>
                  <MessageCircle className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
                </div>

                <div className="space-y-2">
                  {WHATSAPP_INQUIRY_TEMPLATES.map((tpl) => (
                    <a
                      key={tpl.id}
                      href={buildWhatsAppUrl(tpl.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 p-3 rounded-lg bg-white/8 hover:bg-white/14 border border-white/12 transition-colors duration-150 group"
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-white truncate">
                          {tpl.label}
                        </p>
                        <p className="text-xs text-slate-300 truncate">{tpl.subtitle}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#F59E0B] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-0.5">Direct Phone Desk</p>
                  <a
                    href={AGENCY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 font-mono tabular-nums text-base font-medium text-[#0F1E36] hover:underline underline-offset-4"
                  >
                    <PhoneCall className="w-4 h-4 text-[#9A5B13]" />
                    <span>{AGENCY_INFO.phoneDisplay}</span>
                  </a>
                </div>
                <p className="text-xs text-slate-500 text-right">{AGENCY_INFO.hoursWeekday}</p>
              </div>
            </div>

            {/* Right column: Validated Consultation / Callback Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
                {receipt ? (
                  <div className="space-y-6">
                    <div className="flex items-start gap-3 pb-5 border-b border-slate-200">
                      <CheckCircle2 className="w-6 h-6 text-[#0F1E36] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#0F1E36]">
                          Consultation summary prepared
                        </h3>
                        <p className="text-sm text-slate-600 mt-1">
                          Recorded at {receipt.submittedAt}. Transmit this structured brief directly
                          to our WhatsApp Business desk for immediate confirmation.
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#FAF9F6] border border-slate-200 rounded-lg p-5">
                      <div>
                        <dt className="text-xs text-slate-500">Applicant / Representative</dt>
                        <dd className="font-medium text-[#0F1E36] mt-0.5">
                          {receipt.applicantName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Mobile Number</dt>
                        <dd className="font-mono tabular-nums font-medium text-[#0F1E36] mt-0.5">
                          {receipt.phone}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Service Requested</dt>
                        <dd className="font-medium text-[#0F1E36] mt-0.5">{receipt.serviceType}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Preferred Window</dt>
                        <dd className="font-medium text-[#0F1E36] mt-0.5">{receipt.timeWindow}</dd>
                      </div>
                      {receipt.notes && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-slate-500">Additional Notes</dt>
                          <dd className="text-slate-700 mt-0.5">{receipt.notes}</dd>
                        </div>
                      )}
                    </dl>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildPersonalizedWhatsAppLink({
                          name: receipt.applicantName,
                          phone: receipt.phone,
                          service: receipt.serviceType,
                          window: receipt.timeWindow,
                          notes: receipt.notes,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#0F1E36] hover:bg-[#182D4F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4 text-[#F59E0B]" />
                        <span>Send Brief on WhatsApp</span>
                      </a>

                      <a
                        href={AGENCY_INFO.phoneHref}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#0F1E36] bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        <PhoneCall className="w-4 h-4 text-[#9A5B13]" />
                        <span>Call Office</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleResetReceipt}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:text-[#0F1E36] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>New Inquiry</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="pb-4 border-b border-slate-100">
                      <h3 className="font-display text-2xl font-semibold text-[#0F1E36]">
                        Schedule a Formal Callback
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Submit your details to generate a formal brief you can dispatch straight to
                        WhatsApp or discuss by telephone.
                      </p>
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800 font-medium"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="applicant-name"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="applicant-name"
                          type="text"
                          required
                          placeholder="e.g., Karthik Reddy"
                          value={applicantName}
                          onChange={(e) => setApplicantName(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#0F1E36] bg-[#FAF9F6] border border-slate-300 rounded-lg focus:outline-none focus:border-[#0F1E36] focus:bg-white transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="applicant-phone"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Mobile Number (India)
                        </label>
                        <input
                          id="applicant-phone"
                          type="tel"
                          required
                          placeholder="10-digit mobile number"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#0F1E36] bg-[#FAF9F6] border border-slate-300 rounded-lg focus:outline-none focus:border-[#0F1E36] focus:bg-white transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="service-type"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Passport Service Needed
                        </label>
                        <select
                          id="service-type"
                          value={serviceType}
                          onChange={(e) => setServiceType(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#0F1E36] bg-[#FAF9F6] border border-slate-300 rounded-lg focus:outline-none focus:border-[#0F1E36] focus:bg-white transition-colors"
                        >
                          {serviceOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="time-window"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Preferred Callback Time
                        </label>
                        <select
                          id="time-window"
                          value={timeWindow}
                          onChange={(e) => setTimeWindow(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#0F1E36] bg-[#FAF9F6] border border-slate-300 rounded-lg focus:outline-none focus:border-[#0F1E36] focus:bg-white transition-colors"
                        >
                          {TIME_WINDOWS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="callback-notes"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Brief Details (Optional)
                      </label>
                      <textarea
                        id="callback-notes"
                        rows={3}
                        placeholder="Share travel urgency, PSK preference (Begumpet / Ameerpet / Tolichowki), or document questions..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0F1E36] bg-[#FAF9F6] border border-slate-300 rounded-lg focus:outline-none focus:border-[#0F1E36] focus:bg-white transition-colors resize-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-slate-500">
                        We also support instant follow-up via WhatsApp after submitting.
                      </p>

                      <button
                        type="submit"
                        className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#0F1E36] hover:bg-[#182D4F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Prepare Callback Request
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
