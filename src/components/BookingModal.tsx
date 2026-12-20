import { FormEvent, useEffect, useState } from 'react';
import { QUICK_MODAL_SLOTS } from '../data/catalog';
import { ServiceProvider } from '../types';

export interface QuickBookingTarget {
  serviceName: string;
  price: number;
  tradeLabel?: string;
  slug?: string;
}

interface BookingModalProps {
  target: QuickBookingTarget | null;
  provider: ServiceProvider;
  defaultPhone: string;
  defaultAddress: string;
  onClose: () => void;
  onConfirmBooking: (payload: {
    serviceTitle: string;
    tradeLabel: string;
    providerName: string;
    day: string;
    slot: string;
    total: number;
    phone: string;
    address: string;
  }) => void;
  onOpenDetail?: (slug: string) => void;
}

export function BookingModal({
  target,
  provider,
  defaultPhone,
  defaultAddress,
  onClose,
  onConfirmBooking,
  onOpenDetail,
}: BookingModalProps) {
  const [slot, setSlot] = useState(QUICK_MODAL_SLOTS[0]);
  const [phone, setPhone] = useState(defaultPhone);
  const [address, setAddress] = useState(defaultAddress);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (target) {
      setSlot(QUICK_MODAL_SLOTS[0]);
      setPhone(defaultPhone);
      setAddress(defaultAddress);
      setConfirmed(false);
    }
  }, [target, defaultPhone, defaultAddress]);

  useEffect(() => {
    if (!target) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [target, onClose]);

  if (!target) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parts = slot.split(', ');
    onConfirmBooking({
      serviceTitle: target.serviceName,
      tradeLabel: target.tradeLabel ?? provider.tradeLabel,
      providerName: provider.name,
      day: parts[0] ?? 'Today',
      slot: parts[1] ?? slot,
      total: target.price,
      phone: phone.trim(),
      address: address.trim(),
    });
    setConfirmed(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-lg max-h-[92vh] overflow-y-auto">
        <header className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Schedule Technician
            </span>
            <h2
              id="modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Book Service Visit
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              close
            </span>
          </button>
        </header>

        {!confirmed ? (
          <div className="flex flex-col gap-gutter-md">
            <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-body text-title-md text-light-on-surface">
                  {target.serviceName}
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums shrink-0">
                  ₹{target.price}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Assigned Provider: {provider.name} ({provider.rating.toFixed(1)}{' '}
                  ★)
                </span>
                {target.slug && onOpenDetail && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDetail(target.slug!);
                    }}
                    className="font-label text-label-sm text-light-primary hover:underline cursor-pointer"
                  >
                    Full details &amp; add-ons
                  </button>
                )}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="slot-select"
                  className="font-body text-label-lg text-light-on-surface"
                >
                  Preferred 90-Min Arrival Window
                </label>
                <select
                  id="slot-select"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="form-field font-body"
                >
                  {QUICK_MODAL_SLOTS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="phone-input"
                  className="font-body text-label-lg text-light-on-surface"
                >
                  Phone Number
                </label>
                <input
                  id="phone-input"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="form-field font-body"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="address-input"
                  className="font-body text-label-lg text-light-on-surface"
                >
                  House / Flat &amp; Locality
                </label>
                <input
                  id="address-input"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat 402, Shanti Residency, Sector 14"
                  className="form-field font-body"
                />
              </div>

              <div className="pt-gutter-sm flex items-center justify-end gap-gutter-sm">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-gutter-md py-2.5 rounded border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:bg-light-surface-container-low cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container cursor-pointer"
                >
                  Confirm Slot
                </button>
              </div>
            </form>
          </div>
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
                <span className="font-body text-title-md">Visit Confirmed</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {target.serviceName} with {provider.name} scheduled for {slot}.
                Our technician will call 15 minutes prior to arrival.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
