import { FormEvent, useEffect, useMemo, useState } from 'react';
import { BOOKING_DAYS, BOOKING_SLOTS } from '../data/catalog';
import { ServiceItem, ServiceProvider } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface ServiceDetailScreenProps {
  service: ServiceItem;
  assignedProvider: ServiceProvider;
  defaultPhone: string;
  defaultAddress: string;
  onBackToCatalog: () => void;
  onConfirmBooking: (payload: {
    serviceTitle: string;
    tradeLabel: string;
    providerName: string;
    day: string;
    slot: string;
    total: number;
    phone: string;
    address: string;
    note?: string;
    addOns: string[];
  }) => void;
}

export function ServiceDetailScreen({
  service,
  assignedProvider,
  defaultPhone,
  defaultAddress,
  onBackToCatalog,
  onConfirmBooking,
}: ServiceDetailScreenProps) {
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [selectedDay, setSelectedDay] = useState(BOOKING_DAYS[0]);
  const [selectedSlot, setSelectedSlot] = useState(BOOKING_SLOTS[0]);
  const [phone, setPhone] = useState(defaultPhone);
  const [address, setAddress] = useState(defaultAddress);
  const [note, setNote] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setSelectedAddOnIds([]);
    setSelectedDay(BOOKING_DAYS[0]);
    setSelectedSlot(BOOKING_SLOTS[0]);
    setPhone(defaultPhone);
    setAddress(defaultAddress);
    setNote('');
    setConfirmed(false);
  }, [service.slug, defaultPhone, defaultAddress]);

  const selectedAddOns = useMemo(
    () => service.addOns.filter((a) => selectedAddOnIds.includes(a.id)),
    [service.addOns, selectedAddOnIds]
  );

  const addOnTotal = useMemo(
    () => selectedAddOns.reduce((sum, a) => sum + a.price, 0),
    [selectedAddOns]
  );

  const total = service.price + addOnTotal;

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onConfirmBooking({
      serviceTitle: service.title,
      tradeLabel: service.tradeLabel,
      providerName: assignedProvider.name,
      day: selectedDay,
      slot: selectedSlot,
      total,
      phone: phone.trim(),
      address: address.trim(),
      note: note.trim() || undefined,
      addOns: selectedAddOns.map((a) => a.label),
    });
    setConfirmed(true);
  };

  const scrollToBookingPanel = () => {
    const panel = document.getElementById('booking-panel');
    if (panel) {
      panel.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
      {/* Contextual Breadcrumb / Back Link */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-gutter-sm text-body-md text-light-on-surface-variant"
      >
        <button
          type="button"
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-gutter-xs text-light-primary font-body text-label-lg hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm cursor-pointer"
        >
          <span
            className="material-symbols-outlined text-[18px]"
            aria-hidden="true"
          >
            arrow_back
          </span>
          <span>Service Catalog</span>
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-body text-body-md">{service.tradeLabel}</span>
        <span aria-hidden="true">/</span>
        <span className="font-body text-body-md text-light-on-surface">
          {service.title}
        </span>
      </nav>

      {/* Main 12-Column Detail + Booking Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Service Detail & Scope (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
          {/* Service Title & Key Specs */}
          <section className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm"
              >
                <span>
                  {service.tradeLabel} · {service.duration}
                </span>
              </span>

              <span
                role="status"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-success text-on-success font-body text-label-sm"
              >
                <span>90-Day Warranty</span>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-gutter-sm">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                {service.title}
              </h1>
              <div className="flex items-baseline gap-gutter-xs shrink-0">
                <span className="font-mono text-headline-md text-light-primary tabular-nums">
                  ₹{service.price}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  base visit
                </span>
              </div>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {service.detailDescription}
            </p>
          </section>

          {/* Service Photo */}
          <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
            <ResilientImage
              src={service.imageUrl}
              alt={service.imageAlt}
              className="w-full aspect-[16/9] object-cover"
              fallbackIcon={assignedProvider.icon}
              fallbackLabel={service.title}
            />
          </div>

          {/* Optional Add-On Tasks */}
          <section className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Add Related Tasks to This Visit
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Bundle extra {service.tradeLabel.toLowerCase()} fixes into the
                same callout to save on separate visit charges.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {service.addOns.map((addOn) => {
                const checked = selectedAddOnIds.includes(addOn.id);
                return (
                  <label
                    key={addOn.id}
                    className={`rounded border p-gutter-md flex items-center justify-between gap-gutter-md cursor-pointer transition-colors duration-state-change ease-state-change ${
                      checked
                        ? 'border-light-primary bg-light-surface-container-low'
                        : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-outline'
                    }`}
                  >
                    <div className="flex items-start gap-gutter-md">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddOn(addOn.id)}
                        className="form-checkbox mt-1 w-4 h-4 rounded-sm shrink-0"
                      />
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-body text-title-md text-light-on-surface">
                          {addOn.label}
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          {addOn.description}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                      +₹{addOn.price}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Scope Checklist: Included vs Parts Policy */}
          <section className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-md text-light-on-surface">
                Included in Base Visit
              </h2>
              <ul className="flex flex-col gap-gutter-xs text-body-md text-light-on-surface-variant">
                {service.scope.map((item) => (
                  <li key={item} className="flex items-start gap-gutter-xs">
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

            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-md text-light-on-surface">
                Spare Parts &amp; Exclusions
              </h2>
              <ul className="flex flex-col gap-gutter-xs text-body-md text-light-on-surface-variant">
                {service.exclusions.map((item) => (
                  <li key={item} className="flex items-start gap-gutter-xs">
                    <span
                      className="material-symbols-outlined text-[16px] text-light-secondary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      info
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Assigned Technician Preview */}
          <section className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <span className="w-11 h-11 rounded bg-light-surface-variant text-light-on-surface-variant flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[22px]"
                  aria-hidden="true"
                >
                  {assignedProvider.icon}
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-body text-title-md text-light-on-surface">
                  {assignedProvider.name} · {assignedProvider.roleTitle}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {assignedProvider.experienceYears} yrs experience ·{' '}
                  {assignedProvider.detailNote}
                </span>
              </div>
            </div>
            <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
              {assignedProvider.rating.toFixed(1)} ★ ({assignedProvider.jobs}{' '}
              jobs)
            </span>
          </section>
        </div>

        {/* Right Column: Sticky Booking & Slot Checkout (5 cols) */}
        <aside id="booking-panel" className="lg:col-span-5 lg:sticky lg:top-24 scroll-mt-24">
          <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-lg">
            <header className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                  Instant Slot Booking
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Schedule Your Visit
                </h2>
              </div>
              <span className="font-label text-label-sm text-success shrink-0">
                No Advance Pay
              </span>
            </header>

            {!confirmed ? (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-gutter-lg"
              >
                {/* 1. Date Picker */}
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg text-light-on-surface">
                    1. Select Day
                  </span>
                  <div className="grid grid-cols-3 gap-gutter-xs">
                    {BOOKING_DAYS.map((day) => {
                      const active = selectedDay === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setSelectedDay(day)}
                          className={`px-gutter-sm py-2.5 rounded border font-body text-label-sm text-center transition-colors duration-state-change cursor-pointer ${
                            active
                              ? 'border-light-primary bg-light-primary text-light-on-primary'
                              : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. 90-Min Arrival Window */}
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg text-light-on-surface">
                    2. Choose 90-Min Arrival Window
                  </span>
                  <div className="grid grid-cols-2 gap-gutter-xs">
                    {BOOKING_SLOTS.map((slot) => {
                      const active = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`px-gutter-sm py-2.5 rounded border font-mono text-label-sm tabular-nums text-center transition-colors duration-state-change cursor-pointer ${
                            active
                              ? 'border-light-primary bg-light-surface-variant text-light-on-surface'
                              : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Address & Contact */}
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-body text-label-lg text-light-on-surface">
                    3. Visit Address &amp; Phone
                  </span>
                  <input
                    type="tel"
                    required
                    aria-label="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone number (e.g. +91 98204 51290)"
                    className="form-field font-body"
                  />
                  <input
                    type="text"
                    required
                    aria-label="House, Flat and Locality"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Flat 402, Shanti Residency, Sector 14"
                    className="form-field font-body"
                  />
                  <input
                    type="text"
                    aria-label="Issue or Gate Note"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional note (e.g. Kitchen sink mixer dripping)"
                    className="form-field font-body"
                  />
                </div>

                {/* Price Summary */}
                <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm text-body-md text-light-on-surface-variant">
                    <span>{service.title}</span>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                      ₹{service.price}
                    </span>
                  </div>
                  {selectedAddOns.length > 0 && (
                    <div className="flex items-center justify-between gap-gutter-sm text-body-md text-light-on-surface-variant">
                      <span>Selected Add-Ons ({selectedAddOns.length})</span>
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                        ₹{addOnTotal}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-gutter-sm text-body-md text-light-on-surface-variant">
                    <span>Inspection &amp; Callout Fee</span>
                    <span className="font-label text-label-sm text-success">
                      Waived
                    </span>
                  </div>
                  <div className="pt-gutter-xs mt-gutter-xs border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-title-md text-light-on-surface">
                      Estimated Labor Total
                    </span>
                    <span className="font-mono text-title-lg text-light-primary tabular-nums">
                      ₹{total}
                    </span>
                  </div>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    event_available
                  </span>
                  <span>
                    Confirm {service.tradeLabel} Visit — ₹{total}
                  </span>
                </button>

                <p className="font-label text-label-sm text-light-on-surface-variant text-center">
                  Pay via UPI or cash after completion. Spare parts billed at
                  MRP only with your approval.
                </p>
              </form>
            ) : (
              <div className="flex flex-col gap-gutter-md">
                <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm text-success">
                    <span
                      className="material-symbols-outlined text-[24px]"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-headline text-title-lg">
                      Booking Confirmed
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {assignedProvider.name} is scheduled for {selectedDay} (
                    {selectedSlot}) and will call 15 minutes before arrival.
                    Estimated labor total: ₹{total}.
                  </p>
                </div>

                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmed(false);
                      scrollToBookingPanel();
                    }}
                    className="flex-1 py-2.5 rounded border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span>Modify Slot</span>
                  </button>
                  <button
                    type="button"
                    onClick={onBackToCatalog}
                    className="flex-1 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg text-center hover:bg-light-primary-container cursor-pointer"
                  >
                    <span>Back to Catalog</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
