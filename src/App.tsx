import {useState} from 'react';
import {ArrowUpRight, ArrowDown, ChevronRight} from 'lucide-react';
import {
  HERO_IMAGE,
  INCLUSION_PILLARS,
  INTEREST_FORM_URL,
  PROCESS_STEPS,
  TESTIMONIALS,
  TRAVELER_METRICS,
  TRAVEL_PACKAGES,
  type RegionFilter,
  type TravelPackage,
} from './data/packages';
import {Navbar} from './components/Navbar';
import {ImageWithFallback} from './components/ImageWithFallback';
import {PackageDetailModal} from './components/PackageDetailModal';

const REGION_FILTERS: RegionFilter[] = ['Todos', 'Europa', 'Ásia', 'Américas'];

export default function App() {
  const [selectedRegion, setSelectedRegion] = useState<RegionFilter>('Todos');
  const [activePackage, setActivePackage] = useState<TravelPackage | null>(null);

  const filteredPackages =
    selectedRegion === 'Todos'
      ? TRAVEL_PACKAGES
      : TRAVEL_PACKAGES.filter((pkg) => pkg.region === selectedRegion);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section — Asymmetric 2-column split with items-stretch */}
        <section className="pt-10 pb-12 lg:pt-16 lg:pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
                <p className="text-xs sm:text-sm font-medium text-[#0B4F6C] mb-4">
                  Pacotes internacionais 2026 · Aéreo, hotelaria e assistência
                </p>

                <h1 className="font-serif text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-slate-900 [text-wrap:balance]">
                  Viagens internacionais planejadas do embarque ao retorno.
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Roteiros completos para Europa, Ásia e Américas com voos regulares,
                  hotéis centrais auditados e acompanhamento em português antes e durante
                  toda a viagem.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={INTEREST_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-white bg-[#0B4F6C] hover:bg-[#083A50] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F6C]"
                  >
                    <span>Tenho interesse</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href="#destinos"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 min-h-[48px] text-sm sm:text-base font-medium text-slate-700 hover:text-slate-900 border border-slate-300 hover:border-slate-400 bg-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F6C]"
                  >
                    <span>Explorar pacotes</span>
                    <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-6 text-xs sm:text-sm text-slate-500">
                  Atendimento consultivo direto · Orçamento fechado em reais sem taxas ocultas
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative w-full h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[480px] rounded-xl overflow-hidden bg-slate-200 border border-slate-200">
                  <ImageWithFallback
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    fallbackTitle="Costa Amalfitana, Itália"
                    className="w-full h-full object-cover lg:h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-white">
                    <p className="text-xs sm:text-sm font-medium text-slate-100">
                      {HERO_IMAGE.caption}
                    </p>
                    <span className="text-xs font-mono tabular-nums text-slate-200 whitespace-nowrap shrink-0">
                      11 dias · Aéreo + Hotel
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width 4-Column Summary Strip below Hero */}
        <section aria-label="Destaques dos pacotes" className="border-y border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              <div className="py-6 sm:pr-6">
                <p className="font-serif text-2xl font-semibold text-slate-900 tabular-nums">
                  18 Países
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Roteiros curados na Europa, Ásia e Américas
                </p>
              </div>
              <div className="py-6 sm:px-6">
                <p className="font-serif text-2xl font-semibold text-slate-900 tabular-nums">
                  100% Completo
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Passagem aérea, hotelaria e seguro viagem incluídos
                </p>
              </div>
              <div className="py-6 sm:px-6">
                <p className="font-serif text-2xl font-semibold text-slate-900 tabular-nums">
                  24h em Português
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Suporte direto de especialistas durante a viagem
                </p>
              </div>
              <div className="py-6 sm:pl-6">
                <p className="font-serif text-2xl font-semibold text-slate-900 tabular-nums">
                  12x Sem Juros
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Parcelamento fixo em reais sem variação cambial
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured International Packages Bento Grid */}
        <section id="destinos" className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-medium text-[#0B4F6C] mb-2">
                  Destinos selecionados
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
                  Pacotes internacionais com saída confirmada
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Explore os roteiros mais procurados para 2026. Clique em qualquer pacote
                  para ver o itinerário dia a dia ou registre seu interesse diretamente.
                </p>
              </div>

              {/* Interactive Region Filter Tabs */}
              <div
                role="group"
                aria-label="Filtrar pacotes por região"
                className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto"
              >
                {REGION_FILTERS.map((region) => {
                  const isActive = selectedRegion === region;
                  return (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setSelectedRegion(region)}
                      aria-pressed={isActive}
                      className={`px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F6C] ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {region}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPackages.map((pkg, idx) => {
                const isMarquee = selectedRegion === 'Todos' && idx === 0;
                return (
                  <article
                    key={pkg.id}
                    className={`group flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden transition-colors duration-150 hover:border-slate-300 ${
                      isMarquee ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActivePackage(pkg)}
                      className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F6C]"
                      aria-label={`Ver roteiro completo de ${pkg.title}`}
                    >
                      <div
                        className={`relative w-full overflow-hidden bg-slate-100 ${
                          isMarquee
                            ? 'aspect-[4/3] md:aspect-[16/9]'
                            : 'aspect-[4/3]'
                        }`}
                      >
                        <ImageWithFallback
                          src={pkg.image}
                          alt={pkg.imageAlt}
                          fallbackTitle={pkg.title}
                          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-80" />
                        <p className="absolute bottom-3.5 left-5 right-5 text-xs font-medium text-white">
                          {pkg.country} · {pkg.departureWindow}
                        </p>
                      </div>
                    </button>

                    <div className="flex-1 p-6 flex flex-col justify-between gap-5">
                      <div>
                        <p className="text-xs text-slate-500 tabular-nums">
                          {pkg.region} · {pkg.durationDays} dias · {pkg.hotelTier}
                        </p>

                        <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-slate-900 leading-snug">
                          <button
                            type="button"
                            onClick={() => setActivePackage(pkg)}
                            className="text-left hover:text-[#0B4F6C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F6C]"
                          >
                            {pkg.title}
                          </button>
                        </h3>

                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                          {pkg.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-200 space-y-4">
                        <div className="flex items-baseline justify-between gap-4">
                          <div>
                            <span className="block text-xs text-slate-500">
                              A partir de
                            </span>
                            <span className="text-xl font-semibold text-slate-900 tabular-nums">
                              {pkg.priceBrl}
                            </span>
                          </div>
                          <span className="text-xs text-slate-600 tabular-nums text-right">
                            {pkg.installments}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <a
                            href={INTEREST_FORM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#0B4F6C] hover:bg-[#083A50] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F6C]"
                          >
                            <span>Tenho interesse</span>
                            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                          </a>

                          <button
                            type="button"
                            onClick={() => setActivePackage(pkg)}
                            className="inline-flex items-center justify-center gap-1 px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 bg-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F6C]"
                          >
                            <span>Ver roteiro</span>
                            <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Core Inclusions — Numbered Editorial List (01–04) */}
        <section id="inclusos" className="py-16 lg:py-24 bg-white border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="text-xs sm:text-sm font-medium text-[#0B4F6C] mb-2">
                  Estrutura de cada viagem
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
                  Tudo o que um pacote internacional precisa entregar sem surpresas
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  Evitamos pacotes genéricos com hotéis distantes ou taxas cobradas apenas
                  no destino. Cada detalhe logístico sai confirmado do Brasil.
                </p>

                <div className="mt-8">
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
              </div>

              <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
                {INCLUSION_PILLARS.map((item) => (
                  <div
                    key={item.number}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start"
                  >
                    <div className="sm:col-span-2 font-mono text-sm font-medium text-[#0B4F6C] tabular-nums">
                      {item.number}
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="text-lg font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works — Clean 3-Step Flow */}
        <section id="como-funciona" className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-medium text-[#0B4F6C] mb-2">
                  Do primeiro contato ao embarque
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
                  Como solicitar sua proposta personalizada
                </h2>
              </div>

              <a
                href={INTEREST_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-[#0B4F6C] hover:text-white border border-[#0B4F6C] hover:bg-[#0B4F6C] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F6C]"
              >
                <span>Abrir formulário de interesse</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-sm font-medium text-[#0B4F6C] tabular-nums">
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Proof & Attributable Testimonials */}
        <section id="depoimentos" className="py-16 lg:py-24 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs sm:text-sm font-medium text-[#0B4F6C] mb-2">
                Quem já embarcou
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
                Resultados comprovados em cada retorno
              </h2>
            </div>

            {/* Adjacent Quantified Proof Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-10 mb-10 border-b border-slate-200">
              {TRAVELER_METRICS.map((metric) => (
                <div key={metric.value}>
                  <p className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed max-w-sm">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {/* 3 Attributable Traveler Testimonials */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.name}
                  className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    “{item.quote}”
                  </p>

                  <footer className="pt-4 border-t border-slate-200">
                    <p className="text-sm font-semibold text-slate-900">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.origin}</p>
                    <p className="text-xs font-medium text-[#0B4F6C] mt-1">
                      {item.trip}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Final Conversion CTA Band */}
        <section className="py-16 lg:py-24 bg-[#0F1E2E] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs sm:text-sm font-medium text-sky-200 mb-3">
              Pronto para planejar sua próxima viagem?
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Conte qual destino você quer conhecer e receba o roteiro completo.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Preencha nosso formulário rápido com suas datas e preferências de
              hospedagem. Nossa equipe retorna com a cotação completa e opções de
              parcelamento em até 24 horas úteis.
            </p>

            <div className="mt-8 flex justify-center">
              <a
                href={INTEREST_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 min-h-[52px] text-base font-semibold text-[#0F1E2E] bg-white hover:bg-slate-100 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Tenho interesse</span>
                <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="font-serif text-xl font-semibold text-slate-900">
              Meridiano
            </span>
            <p className="mt-1 text-xs text-slate-500">
              Meridiano Viagens Internacionais · Atendimento consultivo para todo o Brasil
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <a href="#destinos" className="hover:text-slate-900 transition-colors">
              Destinos
            </a>
            <a href="#inclusos" className="hover:text-slate-900 transition-colors">
              Inclusos
            </a>
            <a href="#como-funciona" className="hover:text-slate-900 transition-colors">
              Como funciona
            </a>
            <a
              href={INTEREST_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0B4F6C] hover:underline underline-offset-4"
            >
              Tenho interesse
            </a>
          </div>
        </div>
      </footer>

      <PackageDetailModal
        pkg={activePackage}
        onClose={() => setActivePackage(null)}
      />
    </div>
  );
}
