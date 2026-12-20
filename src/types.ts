export type TradeId = 'plumbing' | 'electrician' | 'carpenter';

export type TradeFilter = 'all' | TradeId;

export type AppRoute =
  | { name: 'home'; scrollTo?: string }
  | { name: 'service'; slug: string }
  | { name: 'profile' };

export interface ServiceAddOn {
  id: string;
  label: string;
  description: string;
  price: number;
}

export interface ServiceItem {
  slug: string;
  trade: TradeId;
  tradeLabel: string;
  title: string;
  price: number;
  duration: string;
  summary: string;
  detailDescription: string;
  scope: string[];
  exclusions: string[];
  imageUrl: string;
  imageAlt: string;
  leadProviderId: string;
  addOns: ServiceAddOn[];
}

export interface TradeShowcase {
  id: TradeId;
  title: string;
  description: string;
  startingPrice: number;
  imageUrl: string;
  imageAlt: string;
  icon: string;
}

export interface ServiceProvider {
  id: string;
  name: string;
  roleTitle: string;
  trade: TradeId;
  tradeLabel: string;
  icon: string;
  experienceYears: number;
  jobs: number;
  specialty: string;
  detailNote: string;
  rating: number;
  reviews: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  line: string;
  isDefault: boolean;
}

export interface WarrantyRecord {
  id: string;
  serviceTitle: string;
  completedDate: string;
  validUntil: string;
  status: 'Active' | 'Expired';
}

export interface BookingRecord {
  id: string;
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
  createdAt: string;
}

export interface ProfileSettings {
  fullName: string;
  phone: string;
  email: string;
  preferredWindow: string;
  memberSince: string;
  baseVisitsCount: number;
  smsAlerts: boolean;
  emailInvoices: boolean;
  seasonalCheckups: boolean;
  paymentMethod: 'upi' | 'cash' | 'card';
}

export interface AppState {
  selectedProviderId: string;
  providers: ServiceProvider[];
  addresses: SavedAddress[];
  warranties: WarrantyRecord[];
  bookings: BookingRecord[];
  profile: ProfileSettings;
}
