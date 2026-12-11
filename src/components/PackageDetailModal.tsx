import {useEffect} from 'react';
import {X, ArrowUpRight, Check} from 'lucide-react';
import {INTEREST_FORM_URL, type TravelPackage} from '../data/packages';
import {ImageWithFallback} from './ImageWithFallback';

interface PackageDetailModalProps {
  pkg: TravelPackage | null;
  onClose: () => void;
}

export function PackageDetailModal({pkg, onClose}: PackageDetailModalProps) {
  useEffect(() => {
    if (!pkg) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [pkg, onClose]);

  if (!pkg) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-package-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-100">
          <ImageWithFallback
            src={pkg.image}
            alt={pkg.imageAlt}
            fallbackTitle={pkg.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do pacote"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/95 text-slate-900 hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-white">
            <p className="text-xs font-medium text-slate-200 mb-1">
              {pkg.country} · {pkg.durationDays} dias · {pkg.departureWindow}
            </p>
            <h3
              id="modal-package-title"
              className="font-serif text-2xl sm:text-3xl font-semibold leading-tight"
            >
              {pkg.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {pkg.summary}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4 border-y border-slate-200">
            <div>
              <p className="text-xs text-slate-500">Valor por pessoa em apartamento duplo</p>
              <p className="text-2xl font-semibold text-slate-900 tabular-nums mt-0.5">
                {pkg.priceBrl}
              </p>
              <p className="text-xs text-slate-600 tabular-nums mt-0.5">
                {pkg.installments} · {pkg.hotelTier}
              </p>
            </div>
            <a
              href={INTEREST_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#0B4F6C] hover:bg-[#083A50] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F6C]"
            >
              <span>Tenho interesse</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">
              Roteiro previsto dia a dia
            </h4>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {pkg.itinerary.map((stop) => (
                <div key={stop.day} className="py-3.5 grid sm:grid-cols-12 gap-2 sm:gap-4">
                  <div className="sm:col-span-3 text-xs font-semibold text-[#0B4F6C] tabular-nums pt-0.5">
                    {stop.day}
                  </div>
                  <div className="sm:col-span-9">
                    <p className="text-sm font-semibold text-slate-900">
                      {stop.title}
                    </p>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {stop.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">
              O que está incluído neste pacote
            </h4>
            <ul className="space-y-2">
              {pkg.includedItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-[#0B4F6C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Voltar aos pacotes
            </button>
            <a
              href={INTEREST_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#0B4F6C] hover:bg-[#083A50] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F6C]"
            >
              <span>Tenho interesse neste roteiro</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
