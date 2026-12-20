import { FormEvent, useState } from 'react';
import {
  ARRIVAL_WINDOWS,
  DISPATCH_PHONE,
  getInitials,
} from '../data/catalog';
import {
  BookingRecord,
  ProfileSettings,
  SavedAddress,
  WarrantyRecord,
} from '../types';

interface ProfileScreenProps {
  profile: ProfileSettings;
  addresses: SavedAddress[];
  warranties: WarrantyRecord[];
  bookings: BookingRecord[];
  onSaveProfile: (next: ProfileSettings) => void;
  onSetDefaultAddress: (id: string) => void;
  onAddAddress: (label: string, line: string) => void;
  onUpdatePreferences: (patch: Partial<ProfileSettings>) => void;
}

const PAYMENT_OPTIONS: {
  id: 'upi' | 'cash' | 'card';
  label: string;
}[] = [
  { id: 'upi', label: 'UPI on Completion' },
  { id: 'cash', label: 'Cash on Completion' },
  { id: 'card', label: 'Card •••• 4821' },
];

export function ProfileScreen({
  profile,
  addresses,
  warranties,
  bookings,
  onSaveProfile,
  onSetDefaultAddress,
  onAddAddress,
  onUpdatePreferences,
}: ProfileScreenProps) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone);
  const [email, setEmail] = useState(profile.email);
  const [preferredWindow, setPreferredWindow] = useState(
    profile.preferredWindow
  );
  const [showSavedPill, setShowSavedPill] = useState(false);

  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newLine, setNewLine] = useState('');

  const [showDeleteNotice, setShowDeleteNotice] = useState(false);

  const totalVisits = profile.baseVisitsCount + bookings.length;
  const activeWarrantiesCount = warranties.filter(
    (w) => w.status === 'Active'
  ).length;

  const handleProfileSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...profile,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      preferredWindow,
    });
    setShowSavedPill(true);
    window.setTimeout(() => setShowSavedPill(false), 3000);
  };

  const handleAddAddressSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim() || !newLine.trim()) return;
    onAddAddress(newLabel.trim(), newLine.trim());
    setNewLabel('');
    setNewLine('');
    setShowAddAddress(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
      {/* Identity Header */}
      <section className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-md">
          <div className="w-14 h-14 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <span className="font-headline text-headline-md">
              {getInitials(profile.fullName)}
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <h1 className="font-headline text-headline-md text-light-on-surface">
                {profile.fullName}
              </h1>
              <span
                role="status"
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-success text-on-success font-body text-label-sm"
              >
                <span>Verified Homeowner</span>
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {profile.email} · {profile.phone} · Member since{' '}
              {profile.memberSince}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-gutter-md shrink-0">
          <div className="flex flex-col sm:items-end">
            <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
              {totalVisits} Visits
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {activeWarrantiesCount} active{' '}
              {activeWarrantiesCount === 1 ? 'warranty' : 'warranties'}
            </span>
          </div>
        </div>
      </section>

      {/* Main 12-Column Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Saved Addresses & Active Warranties (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-gutter-xl">
          {/* Saved Service Addresses */}
          <section className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Saved Addresses
              </h2>
              <button
                type="button"
                onClick={() => setShowAddAddress((prev) => !prev)}
                className="inline-flex items-center gap-1 text-light-primary font-body text-label-lg hover:underline cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  add
                </span>
                <span>Add</span>
              </button>
            </header>

            <div className="flex flex-col gap-gutter-sm">
              {addresses.map((addr) => (
                <label
                  key={addr.id}
                  className={`rounded border p-gutter-md flex items-start gap-gutter-sm cursor-pointer transition-colors duration-state-change ${
                    addr.isDefault
                      ? 'border-light-primary bg-light-surface-container-low'
                      : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-outline'
                  }`}
                >
                  <input
                    type="radio"
                    name="default-address"
                    checked={addr.isDefault}
                    onChange={() => onSetDefaultAddress(addr.id)}
                    className="form-radio mt-1 shrink-0"
                  />
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center gap-gutter-xs">
                      <span className="font-body text-title-md text-light-on-surface">
                        {addr.label}
                      </span>
                      {addr.isDefault && (
                        <span className="px-1.5 py-0.5 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                          Default
                        </span>
                      )}
                    </div>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {addr.line}
                    </span>
                  </div>
                </label>
              ))}
            </div>

            {showAddAddress && (
              <form
                onSubmit={handleAddAddressSubmit}
                className="pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-sm"
              >
                <input
                  type="text"
                  required
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  placeholder="Label (e.g. Studio)"
                  className="form-field font-body"
                />
                <input
                  type="text"
                  required
                  value={newLine}
                  onChange={(e) => setNewLine(e.target.value)}
                  placeholder="Flat, Building & Locality"
                  className="form-field font-body"
                />
                <div className="flex items-center justify-end gap-gutter-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddAddress(false);
                      setNewLabel('');
                      setNewLine('');
                    }}
                    className="px-gutter-md py-2 rounded border border-light-outline text-light-on-surface font-body text-label-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-gutter-md py-2 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container cursor-pointer"
                  >
                    Save Address
                  </button>
                </div>
              </form>
            )}
          </section>

          {/* Active 90-Day Warranties */}
          <section className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Active Warranties
              </h2>
              <span
                className="material-symbols-outlined text-light-primary text-[20px]"
                aria-hidden="true"
              >
                verified_user
              </span>
            </header>

            <div className="flex flex-col gap-gutter-sm">
              {warranties.map((warranty) => (
                <div
                  key={warranty.id}
                  className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-xs"
                >
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-body text-title-md text-light-on-surface">
                      {warranty.serviceTitle}
                    </span>
                    <span className="font-label text-label-sm text-success shrink-0">
                      {warranty.status}
                    </span>
                  </div>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Completed {warranty.completedDate} · Valid until{' '}
                    {warranty.validUntil}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Scheduled Bookings (shown once user schedules a visit) */}
          {bookings.length > 0 && (
            <section className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
              <header className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Scheduled Visits
                </h2>
                <span
                  className="material-symbols-outlined text-light-primary text-[20px]"
                  aria-hidden="true"
                >
                  event_available
                </span>
              </header>

              <div className="flex flex-col gap-gutter-sm">
                {bookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-xs"
                  >
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span className="font-body text-title-md text-light-on-surface">
                        {booking.serviceTitle}
                      </span>
                      <span className="font-mono text-mono-md text-light-primary tabular-nums shrink-0">
                        ₹{booking.total}
                      </span>
                    </div>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {booking.providerName} · {booking.day}, {booking.slot}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column: Account Settings Forms (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
          {/* Personal Details */}
          <section className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-lg">
            <header className="border-b border-light-outline-variant pb-gutter-md flex items-center justify-between gap-gutter-md">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Personal Details
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Used by technicians for arrival calls and digital warranty
                  invoices.
                </p>
              </div>
              {showSavedPill && (
                <span
                  role="status"
                  className="px-2.5 py-1 rounded-sm bg-success text-on-success font-label text-label-sm shrink-0"
                >
                  Saved
                </span>
              )}
            </header>

            <form
              onSubmit={handleProfileSubmit}
              className="flex flex-col gap-gutter-md"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="profile-name"
                    className="font-body text-label-lg text-light-on-surface"
                  >
                    Full Name
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="form-field font-body"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="profile-phone"
                    className="font-body text-label-lg text-light-on-surface"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="profile-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="form-field font-body"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="profile-email"
                    className="font-body text-label-lg text-light-on-surface"
                  >
                    Email Address
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-field font-body"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="profile-window"
                    className="font-body text-label-lg text-light-on-surface"
                  >
                    Preferred Arrival Window
                  </label>
                  <select
                    id="profile-window"
                    value={preferredWindow}
                    onChange={(e) => setPreferredWindow(e.target.value)}
                    className="form-field font-body"
                  >
                    {ARRIVAL_WINDOWS.map((win) => (
                      <option key={win} value={win}>
                        {win}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-gutter-sm flex justify-end">
                <button
                  type="submit"
                  className="px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
                >
                  <span>Save Profile</span>
                </button>
              </div>
            </form>
          </section>

          {/* Notifications & Payment Preferences */}
          <section className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-lg">
            <header className="border-b border-light-outline-variant pb-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Visit Alerts &amp; Payment
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Control how Shiv HomeService contacts you on visit days and your
                default checkout method.
              </p>
            </header>

            <div className="flex flex-col gap-gutter-md">
              <label className="flex items-center justify-between gap-gutter-md py-gutter-xs cursor-pointer">
                <div className="flex flex-col">
                  <span className="font-body text-title-md text-light-on-surface">
                    15-Min Technician Arrival SMS &amp; WhatsApp
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Receive technician name, ID, and live arrival ETA before
                    dispatch.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={profile.smsAlerts}
                  onChange={(e) =>
                    onUpdatePreferences({ smsAlerts: e.target.checked })
                  }
                  className="form-checkbox w-5 h-5 rounded-sm shrink-0"
                />
              </label>

              <label className="flex items-center justify-between gap-gutter-md py-gutter-xs border-t border-light-outline-variant pt-gutter-md cursor-pointer">
                <div className="flex flex-col">
                  <span className="font-body text-title-md text-light-on-surface">
                    Email Itemized Warranty Invoices
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Automatic PDF-free digital receipt listing labor and MRP
                    spare parts.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={profile.emailInvoices}
                  onChange={(e) =>
                    onUpdatePreferences({ emailInvoices: e.target.checked })
                  }
                  className="form-checkbox w-5 h-5 rounded-sm shrink-0"
                />
              </label>

              <label className="flex items-center justify-between gap-gutter-md py-gutter-xs border-t border-light-outline-variant pt-gutter-md cursor-pointer">
                <div className="flex flex-col">
                  <span className="font-body text-title-md text-light-on-surface">
                    Seasonal Home Maintenance Checkups
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Twice-yearly reminders for monsoon drain checks and
                    electrical earthing.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={profile.seasonalCheckups}
                  onChange={(e) =>
                    onUpdatePreferences({ seasonalCheckups: e.target.checked })
                  }
                  className="form-checkbox w-5 h-5 rounded-sm shrink-0"
                />
              </label>
            </div>

            <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
              <span className="font-body text-label-lg text-light-on-surface">
                Default Post-Job Payment Method
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                {PAYMENT_OPTIONS.map((option) => {
                  const active = profile.paymentMethod === option.id;
                  return (
                    <label
                      key={option.id}
                      className={`rounded border p-gutter-md flex items-center gap-gutter-sm cursor-pointer transition-colors duration-state-change ${
                        active
                          ? 'border-light-primary bg-light-surface-container-low'
                          : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-outline'
                      }`}
                    >
                      <input
                        type="radio"
                        name="pay-method"
                        checked={active}
                        onChange={() =>
                          onUpdatePreferences({ paymentMethod: option.id })
                        }
                        className="form-radio shrink-0"
                      />
                      <span className="font-body text-body-md text-light-on-surface">
                        {option.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Account Actions (Isolated at Bottom) */}
          <section className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-title-md text-light-on-surface">
                Account Security &amp; Closure
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Deleting your account removes saved addresses and active
                warranty reminders.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <button
                type="button"
                onClick={() => setShowDeleteNotice(true)}
                className="px-gutter-md py-2 rounded border border-light-error text-light-error bg-light-surface-container-lowest font-body text-label-lg hover:bg-light-error-container hover:text-light-on-error-container transition-colors duration-state-change cursor-pointer"
              >
                <span>Delete Account</span>
              </button>
            </div>
          </section>
          {showDeleteNotice && (
            <p className="font-body text-body-md text-light-error">
              To close your account while active 90-day warranties remain,
              please call dispatch at {DISPATCH_PHONE}.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
