/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookingModal,
  QuickBookingTarget,
} from './components/BookingModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { RateModal } from './components/RateModal';
import {
  loadAppState,
  saveAppState,
  SERVICES,
} from './data/catalog';
import { HomeScreen } from './screens/HomeScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { ServiceDetailScreen } from './screens/ServiceDetailScreen';
import {
  AppRoute,
  AppState,
  ProfileSettings,
  ServiceProvider,
  TradeFilter,
} from './types';

function parseHashRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === '/profile') {
    return { name: 'profile' };
  }
  if (hash.startsWith('/service/')) {
    const slug = hash.slice('/service/'.length);
    if (SERVICES.some((s) => s.slug === slug)) {
      return { name: 'service', slug };
    }
  }
  return { name: 'home' };
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());
  const [activeTrade, setActiveTrade] = useState<TradeFilter>('all');
  const [bookingTarget, setBookingTarget] =
    useState<QuickBookingTarget | null>(null);
  const [ratingTargetId, setRatingTargetId] = useState<string | null>(null);

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    if (next.name === 'profile') {
      window.location.hash = '/profile';
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (next.name === 'service') {
      window.location.hash = `/service/${next.slug}`;
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.location.hash = '/';
    setRoute({ name: 'home' });
    if (next.scrollTo) {
      window.setTimeout(() => {
        const el = document.getElementById(next.scrollTo!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const selectedProvider = useMemo(() => {
    return (
      state.providers.find((p) => p.id === state.selectedProviderId) ??
      state.providers[0]
    );
  }, [state.providers, state.selectedProviderId]);

  const defaultAddress = useMemo(() => {
    return (
      state.addresses.find((a) => a.isDefault)?.line ??
      state.addresses[0]?.line ??
      ''
    );
  }, [state.addresses]);

  const activeService = useMemo(() => {
    if (route.name !== 'service') return null;
    return SERVICES.find((s) => s.slug === route.slug) ?? SERVICES[0];
  }, [route]);

  const detailProvider = useMemo(() => {
    if (!activeService) return selectedProvider;
    if (selectedProvider.trade === activeService.trade) {
      return selectedProvider;
    }
    return (
      state.providers.find((p) => p.id === activeService.leadProviderId) ??
      state.providers.find((p) => p.trade === activeService.trade) ??
      selectedProvider
    );
  }, [activeService, selectedProvider, state.providers]);

  const ratingTarget = useMemo(() => {
    if (!ratingTargetId) return null;
    return state.providers.find((p) => p.id === ratingTargetId) ?? null;
  }, [ratingTargetId, state.providers]);

  const handleSelectProvider = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      selectedProviderId: id,
    }));
  }, []);

  const handleSubmitRating = useCallback(
    (providerId: string, score: number) => {
      setState((prev) => ({
        ...prev,
        providers: prev.providers.map((p) => {
          if (p.id !== providerId) return p;
          const nextReviews = p.reviews + 1;
          const nextRating = Number(
            ((p.rating * p.reviews + score) / nextReviews).toFixed(1)
          );
          return {
            ...p,
            rating: nextRating,
            reviews: nextReviews,
          };
        }),
      }));
    },
    []
  );

  const handleConfirmBooking = useCallback(
    (payload: {
      serviceTitle: string;
      tradeLabel: string;
      providerName: string;
      day: string;
      slot: string;
      total: number;
      phone: string;
      address: string;
      note?: string;
      addOns?: string[];
    }) => {
      const record = {
        id: `bk-${Date.now()}`,
        serviceTitle: payload.serviceTitle,
        tradeLabel: payload.tradeLabel,
        providerName: payload.providerName,
        day: payload.day,
        slot: payload.slot,
        total: payload.total,
        phone: payload.phone,
        address: payload.address,
        note: payload.note,
        addOns: payload.addOns ?? [],
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        bookings: [record, ...prev.bookings],
      }));
    },
    []
  );

  const handleSaveProfile = useCallback((nextProfile: ProfileSettings) => {
    setState((prev) => ({
      ...prev,
      profile: nextProfile,
    }));
  }, []);

  const handleUpdatePreferences = useCallback(
    (patch: Partial<ProfileSettings>) => {
      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          ...patch,
        },
      }));
    },
    []
  );

  const handleSetDefaultAddress = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      addresses: prev.addresses.map((a) => ({
        ...a,
        isDefault: a.id === id,
      })),
    }));
  }, []);

  const handleAddAddress = useCallback((label: string, line: string) => {
    setState((prev) => ({
      ...prev,
      addresses: [
        ...prev.addresses,
        {
          id: `addr-${Date.now()}`,
          label,
          line,
          isDefault: false,
        },
      ],
    }));
  }, []);

  const handleHeaderBookClick = useCallback(() => {
    if (route.name === 'service') {
      const panel = document.getElementById('booking-panel');
      if (panel) {
        panel.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (route.name === 'profile') {
      navigate({ name: 'home', scrollTo: 'catalog' });
      return;
    }
    setBookingTarget({
      serviceName: 'General Inspection Visit',
      price: 299,
      tradeLabel: 'Inspection',
    });
  }, [route, navigate]);

  const handleOpenRateModal = useCallback((provider: ServiceProvider) => {
    setRatingTargetId(provider.id);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        route={route}
        onNavigate={navigate}
        onBookClick={handleHeaderBookClick}
      />

      <main className="flex-1 bg-light-surface">
        {route.name === 'home' && (
          <HomeScreen
            providers={state.providers}
            selectedProvider={selectedProvider}
            activeTrade={activeTrade}
            onTradeChange={setActiveTrade}
            onSelectProvider={handleSelectProvider}
            onOpenBookingModal={setBookingTarget}
            onOpenRateModal={handleOpenRateModal}
            onOpenServiceDetail={(slug) =>
              navigate({ name: 'service', slug })
            }
          />
        )}

        {route.name === 'service' && activeService && (
          <ServiceDetailScreen
            service={activeService}
            assignedProvider={detailProvider}
            defaultPhone={state.profile.phone}
            defaultAddress={defaultAddress}
            onBackToCatalog={() => navigate({ name: 'home' })}
            onConfirmBooking={handleConfirmBooking}
          />
        )}

        {route.name === 'profile' && (
          <ProfileScreen
            profile={state.profile}
            addresses={state.addresses}
            warranties={state.warranties}
            bookings={state.bookings}
            onSaveProfile={handleSaveProfile}
            onSetDefaultAddress={handleSetDefaultAddress}
            onAddAddress={handleAddAddress}
            onUpdatePreferences={handleUpdatePreferences}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <BookingModal
        target={bookingTarget}
        provider={selectedProvider}
        defaultPhone={state.profile.phone}
        defaultAddress={defaultAddress}
        onClose={() => setBookingTarget(null)}
        onConfirmBooking={handleConfirmBooking}
        onOpenDetail={(slug) => navigate({ name: 'service', slug })}
      />

      <RateModal
        provider={ratingTarget}
        onClose={() => setRatingTargetId(null)}
        onSubmitRating={handleSubmitRating}
      />
    </div>
  );
}
