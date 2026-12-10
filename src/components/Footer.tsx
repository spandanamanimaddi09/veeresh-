import { AGENCY_INFO } from '../data/passportData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F1E36] text-[#FAF9F6] py-8 sm:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-8 border-b border-white/15">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-xl font-semibold tracking-tight">{AGENCY_INFO.name}</p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {AGENCY_INFO.proprietor}. Dedicated passport application filing, Tatkaal readiness,
              and document verification desk in Secunderabad.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-semibold text-slate-400">Navigation</p>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>
                <a href="#services" className="hover:text-white hover:underline underline-offset-4">
                  Services
                </a>
              </li>
              <li>
                <a href="#checklist" className="hover:text-white hover:underline underline-offset-4">
                  Document Checklist
                </a>
              </li>
              <li>
                <a href="#visit-guide" className="hover:text-white hover:underline underline-offset-4">
                  Visit Guide
                </a>
              </li>
              <li>
                <a href="#callback" className="hover:text-white hover:underline underline-offset-4">
                  Request Callback
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold text-slate-400">Secunderabad Desk</p>
            <p className="text-sm text-slate-200 leading-relaxed">{AGENCY_INFO.fullAddress}</p>
            <p className="text-sm font-mono tabular-nums text-white pt-1">
              <a href={AGENCY_INFO.phoneHref} className="hover:underline underline-offset-4">
                {AGENCY_INFO.phoneDisplay}
              </a>
            </p>
            <p className="text-xs text-slate-400">{AGENCY_INFO.hoursWeekday}</p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {AGENCY_INFO.name}. All rights reserved.
          </p>
          <p className="max-w-xl">
            Independent private passport documentation consultancy. Official passport issuance and
            biometric verification are conducted solely by the Ministry of External Affairs (Passport
            Seva Kendra / RPO).
          </p>
        </div>
      </div>
    </footer>
  );
}
