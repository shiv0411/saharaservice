import { useMemo, useState } from 'react';
import {
  DISPATCH_PHONE,
  HERO_WORKSHOP_IMAGE,
  SERVICES,
  TRADE_SHOWCASES,
} from '../data/catalog';
import { ServiceItem, ServiceProvider, TradeFilter } from '../types';
import { QuickBookingTarget } from '../components/BookingModal';
import { ResilientImage } from '../components/ResilientImage';

interface HomeScreenProps {
  providers: ServiceProvider[];
  selectedProvider: ServiceProvider;
  activeTrade: TradeFilter;
  onTradeChange: (trade: TradeFilter) => void;
  onSelectProvider: (id: string) => void;
  onOpenBookingModal: (target: QuickBookingTarget) => void;
  onOpenRateModal: (provider: ServiceProvider) => void;
  onOpenServiceDetail: (slug: string) => void;
}

const TRADE_TABS: { id: TradeFilter; label: string; icon: string }[] = [
  { id: 'all', label: 'All Trades', icon: 'apps' },
  { id: 'plumbing', label: 'Plumbing', icon: 'plumbing' },
  { id: 'electrician', label: 'Electrician', icon: 'electrical_services' },
  { id: 'carpenter', label: 'Carpenter', icon: 'carpenter' },
];

export function HomeScreen({
  providers,
  selectedProvider,
  activeTrade,
  onTradeChange,
  onSelectProvider,
  onOpenBookingModal,
  onOpenRateModal,
  onOpenServiceDetail,
}: HomeScreenProps) {
  const [expandedSlugs, setExpandedSlugs] = useState<Record<string, boolean>>(
    {}
  );
  const [sortMode, setSortMode] = useState<'rating-desc' | 'jobs-desc'>(
    'rating-desc'
  );

  const visibleServices = useMemo(() => {
    if (activeTrade === 'all') return SERVICES;
    return SERVICES.filter((s) => s.trade === activeTrade);
  }, [activeTrade]);

  const sortedProviders = useMemo(() => {
    return [...providers].sort((a, b) => {
      if (sortMode === 'jobs-desc') {
        return b.jobs - a.jobs;
      }
      return b.rating - a.rating;
    });
  }, [providers, sortMode]);

  const toggleScope = (slug: string) => {
    setExpandedSlugs((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  };

  const handleTradeShowcaseClick = (tradeId: TradeFilter) => {
    onTradeChange(tradeId);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookService = (service: ServiceItem) => {
    onOpenBookingModal({
      serviceName: service.title,
      price: service.price,
      tradeLabel: service.tradeLabel,
      slug: service.slug,
    });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm"
              >
                <span>Same-Day 90-Min Arrival</span>
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Mon–Sun · 7:30 AM – 9:00 PM
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Plumbing, electrical, and carpentry—priced upfront.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              In-house Shiv HomeService technicians for everyday repairs,
              appliance wiring, and custom woodwork. Fixed inspection rates with
              zero hidden callout fees.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <button
                type="button"
                onClick={() =>
                  onOpenBookingModal({
                    serviceName: 'General Inspection Visit',
                    price: 299,
                    tradeLabel: 'Inspection',
                  })
                }
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  calendar_today
                </span>
                <span>Schedule a Technician</span>
              </button>

              <a
                href="#catalog"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <span>View Rate Card</span>
              </a>
            </div>

            <div className="w-full pt-gutter-md border-t border-light-outline-variant grid grid-cols-3 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  ₹299
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Base inspection
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  90 Days
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Work warranty
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  4.9 / 5
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  1,420+ local jobs
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="relative rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <ResilientImage
                src={HERO_WORKSHOP_IMAGE}
                alt="Shiv HomeService technician inspecting brass plumbing fittings and hand tools"
                className="w-full aspect-[16/10] lg:aspect-[4/3] object-cover"
                fallbackIcon="handyman"
                fallbackLabel="Shiv HomeService Workshop"
              />
            </div>
            <div className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                  Next Dispatch Window
                </span>
                <span className="font-body text-title-md text-light-on-surface tabular-nums">
                  Today, 2:30 PM – 4:00 PM
                </span>
              </div>
              <span
                role="status"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-success text-on-success font-body text-label-sm shrink-0"
              >
                <span>Available Today</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Service Catalog */}
      <section id="catalog" className="py-section bg-light-surface scroll-mt-16">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Transparent Service Catalog
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Select a trade to filter services. Click “View Scope” on any
                card to inspect what is included before booking.
              </p>
            </div>

            <div className="shrink-0">
              <div
                role="tablist"
                aria-label="Filter services by trade"
                className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant"
              >
                {TRADE_TABS.map((tab) => {
                  const isActive = activeTrade === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => onTradeChange(tab.id)}
                      className={`inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-sm font-body text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change cursor-pointer ${
                        isActive
                          ? 'bg-light-primary text-light-on-primary'
                          : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        aria-hidden="true"
                      >
                        {tab.icon}
                      </span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Service Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {visibleServices.map((service) => {
              const isExpanded = !!expandedSlugs[service.slug];
              return (
                <article
                  key={service.slug}
                  className="h-full rounded border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:border-light-outline"
                >
                  <div className="flex flex-col gap-gutter-md">
                    <header className="flex items-start justify-between gap-gutter-md">
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                          {service.tradeLabel}
                        </span>
                        <h3 className="font-headline text-title-lg text-light-on-surface">
                          <button
                            type="button"
                            onClick={() => onOpenServiceDetail(service.slug)}
                            className="text-left hover:text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm cursor-pointer"
                          >
                            {service.title}
                          </button>
                        </h3>
                      </div>
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                        ₹{service.price}
                      </span>
                    </header>

                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {service.summary}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleScope(service.slug)}
                        className="inline-flex items-center gap-gutter-xs text-light-primary font-body text-label-lg hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm cursor-pointer"
                      >
                        <span>View Scope</span>
                        <span
                          className={`material-symbols-outlined text-[18px] transition-transform duration-state-change ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        >
                          expand_more
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenServiceDetail(service.slug)}
                        className="inline-flex items-center gap-1 text-light-on-surface-variant hover:text-light-primary font-label text-label-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm cursor-pointer"
                      >
                        <span>Details</span>
                        <span
                          className="material-symbols-outlined text-[16px]"
                          aria-hidden="true"
                        >
                          arrow_forward
                        </span>
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-xs">
                        <ul className="flex flex-col gap-gutter-xs text-body-md text-light-on-surface-variant">
                          {service.scope.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-gutter-xs"
                            >
                              <span
                                className="material-symbols-outlined text-[16px] text-success mt-0.5 shrink-0"
                                aria-hidden="true"
                              >
                                check_circle
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {service.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleBookService(service)}
                      className="inline-flex items-center justify-center px-gutter-md py-2 rounded bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-primary-container cursor-pointer"
                    >
                      <span>Book Visit</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three Core Trades Showcase */}
      <section
        id="trades"
        className="py-section bg-light-surface-container-low border-y border-light-outline-variant scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              One Crew for Every Trade
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Whether it is a leaking kitchen mixer, a tripping breaker, or a
              misaligned wardrobe door, our salaried specialists carry the right
              tools on the first visit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {TRADE_SHOWCASES.map((trade) => (
              <button
                key={trade.id}
                type="button"
                onClick={() => handleTradeShowcaseClick(trade.id)}
                className="h-full text-left rounded border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col transition-colors duration-state-change ease-state-change hover:border-light-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
              >
                <ResilientImage
                  src={trade.imageUrl}
                  alt={trade.imageAlt}
                  className="w-full aspect-[4/3] object-cover border-b border-light-outline-variant"
                  fallbackIcon={trade.icon}
                  fallbackLabel={trade.title}
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between w-full">
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        {trade.title}
                      </h3>
                      <span
                        className="material-symbols-outlined text-light-primary text-[20px]"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {trade.description}
                    </p>
                  </div>
                  <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                    Starts at ₹{trade.startingPrice}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Crew & Warranty Section */}
      <section id="crew" className="py-section bg-light-surface scroll-mt-16">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Choose Your Service Provider
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Compare verified technicians by rating, select one for your
                  booking, or rate a completed visit.
                </p>
              </div>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <label htmlFor="provider-sort" className="sr-only">
                  Sort providers
                </label>
                <select
                  id="provider-sort"
                  value={sortMode}
                  onChange={(e) =>
                    setSortMode(e.target.value as 'rating-desc' | 'jobs-desc')
                  }
                  className="form-field !w-auto font-body text-label-sm py-2 px-gutter-sm"
                >
                  <option value="rating-desc">Highest Rated First</option>
                  <option value="jobs-desc">Most Jobs Completed</option>
                </select>
              </div>
            </div>

            {/* Selected Provider Banner */}
            <div className="rounded border border-light-primary bg-light-surface-container-low p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[20px] text-light-primary"
                  aria-hidden="true"
                >
                  person_check
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  Selected Provider:{' '}
                  <strong>
                    {selectedProvider.name} (
                    {selectedProvider.rating.toFixed(1)} ★)
                  </strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenBookingModal({
                    serviceName: 'Service Visit',
                    price: 349,
                    tradeLabel: selectedProvider.tradeLabel,
                  })
                }
                className="px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-sm hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span>Book With Selected</span>
              </button>
            </div>

            {/* Provider List */}
            <div className="flex flex-col gap-gutter-md">
              {sortedProviders.map((provider) => {
                const isSelected = provider.id === selectedProvider.id;
                return (
                  <article
                    key={provider.id}
                    className={`rounded border bg-light-surface-container-lowest p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md transition-colors duration-state-change ${
                      isSelected
                        ? 'border-light-primary'
                        : 'border-light-outline-variant hover:border-light-outline'
                    }`}
                  >
                    <div className="flex items-center gap-gutter-md">
                      <span className="w-11 h-11 rounded bg-light-surface-variant text-light-on-surface-variant flex items-center justify-center shrink-0">
                        <span
                          className="material-symbols-outlined text-[22px]"
                          aria-hidden="true"
                        >
                          {provider.icon}
                        </span>
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <div className="flex flex-wrap items-center gap-gutter-xs">
                          <span className="font-body text-title-md text-light-on-surface">
                            {provider.name}
                          </span>
                          <span className="px-1.5 py-0.5 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                            {provider.tradeLabel}
                          </span>
                        </div>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          {provider.experienceYears} yrs exp · {provider.jobs}{' '}
                          jobs · {provider.specialty}
                        </span>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-gutter-xs shrink-0">
                      <div className="flex items-center gap-1">
                        <span
                          className="material-symbols-outlined text-[18px] text-warning material-symbols-filled"
                          aria-hidden="true"
                        >
                          star
                        </span>
                        <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                          {provider.rating.toFixed(1)}
                        </span>
                        <span className="font-body text-label-sm text-light-on-surface-variant tabular-nums">
                          ({provider.reviews})
                        </span>
                      </div>
                      <div className="flex items-center gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => onOpenRateModal(provider)}
                          className="px-gutter-sm py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-sm hover:bg-light-surface-container-low cursor-pointer"
                        >
                          Rate
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectProvider(provider.id)}
                          className={`px-gutter-md py-1.5 rounded font-body text-label-sm cursor-pointer transition-colors duration-state-change ${
                            isSelected
                              ? 'bg-light-primary text-light-on-primary'
                              : 'border border-light-outline bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                          }`}
                        >
                          {isSelected ? 'Selected' : 'Select'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div id="warranty" className="lg:col-span-5 flex flex-col gap-gutter-lg scroll-mt-20">
            <article className="h-full rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <header className="flex items-start justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                      Our Guarantee
                    </span>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      90-Day Workmanship Warranty
                    </h3>
                  </div>
                  <span
                    className="material-symbols-outlined text-light-primary text-[28px]"
                    aria-hidden="true"
                  >
                    verified_user
                  </span>
                </header>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  If a repaired tap drips, a fitted switchboard faults, or an
                  aligned door binds again within 90 days, we send a technician
                  back at zero labor cost.
                </p>

                <ul className="flex flex-col gap-gutter-sm pt-gutter-sm">
                  <li className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-[18px] text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      receipt_long
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">
                      Written digital invoice with itemized spare parts at MRP
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-[18px] text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      cleaning_services
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">
                      Shoe covers and post-job debris cleanup included on every
                      visit
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-[18px] text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      schedule
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">
                      ₹100 discount applied automatically if arrival exceeds
                      your 90-min window
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Need urgent help? Call dispatch directly.
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {DISPATCH_PHONE}
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
