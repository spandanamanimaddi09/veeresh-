import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { AGENCY_INFO } from '../data/passportData';

const CLOCK_TOWER_IMAGE_PATH = '/src/assets/images/secunderabad_clock_tower_1796918133012.jpg';

export function LandmarkVisitGuide() {
  const [addressCopied, setAddressCopied] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${AGENCY_INFO.name}, ${AGENCY_INFO.fullAddress}. Phone: ${AGENCY_INFO.phoneDisplay}`
      );
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      setAddressCopied(false);
    }
  };

  return (
    <section id="visit-guide" className="py-10 sm:py-12 border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#9A5B13] mb-1.5">
              Secunderabad Office & Landmarks
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1E36] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Opposite Sai Baba Temple near Clock Tower.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            Kummari Guda / S.D. Road corridor — 2 minutes from Secunderabad RPO.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 aspect-video md:aspect-auto min-h-[210px] bg-[#0F1E36] relative overflow-hidden">
            {!imageFailed ? (
              <img
                src={CLOCK_TOWER_IMAGE_PATH}
                alt="Secunderabad Clock Tower heritage landmark near M V Passport Services"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#FAF9F6]">
                <MapPin className="w-9 h-9 text-[#F59E0B] mb-2" />
                <p className="font-display text-base font-semibold">Secunderabad Clock Tower</p>
                <p className="text-xs text-slate-300">Kummari Guda · S.D. Road</p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#091324]/80 to-transparent"
            />
            <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-[#FAF9F6]">
              Secunderabad Clock Tower · 200m to Office
            </p>
          </div>

          <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1">Office Address</p>
                <p className="text-sm font-medium text-[#0F1E36] leading-relaxed">
                  {AGENCY_INFO.fullAddress}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1">Operating Hours</p>
                <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <Clock className="w-4 h-4 text-[#9A5B13] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-slate-900">{AGENCY_INFO.hoursWeekday}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{AGENCY_INFO.hoursSunday}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-100">
              <a
                href={AGENCY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 text-xs font-semibold text-[#FAF9F6] bg-[#0F1E36] hover:bg-[#182D4F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs font-medium text-slate-700 bg-[#FAF9F6] border border-slate-300 hover:border-slate-400 hover:text-[#0F1E36] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {addressCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#9A5B13]" />
                    <span>Address Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
