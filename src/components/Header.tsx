import { AppRoute } from '../types';

interface HeaderProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onBookClick: () => void;
}

export function Header({ route, onNavigate, onBookClick }: HeaderProps) {
  const isServicesActive = route.name === 'service';
  const isProfileActive = route.name === 'profile';

  const handleNavSection = (sectionId: string) => {
    onNavigate({ name: 'home', scrollTo: sectionId });
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'home' })}
          className="flex items-center gap-gutter-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm shrink-0 cursor-pointer"
        >
          <span className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              home_repair_service
            </span>
          </span>
          <span className="flex flex-col min-w-0">
            <span className="font-headline text-title-md text-light-on-surface leading-none whitespace-nowrap">
              Shiv HomeService
            </span>
            <span className="hidden sm:block font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
              Plumbing · Electrical · Carpentry
            </span>
          </span>
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-lg"
        >
          <button
            type="button"
            onClick={() => handleNavSection('catalog')}
            className={`font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change cursor-pointer ${
              isServicesActive
                ? 'text-light-primary hover:text-light-primary-container'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleNavSection('trades')}
            className="font-body text-label-lg whitespace-nowrap shrink-0 text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            Trades
          </button>
          <button
            type="button"
            onClick={() => handleNavSection('crew')}
            className="font-body text-label-lg whitespace-nowrap shrink-0 text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            Our Crew
          </button>
          <button
            type="button"
            onClick={() => handleNavSection('warranty')}
            className="font-body text-label-lg whitespace-nowrap shrink-0 text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            Warranty
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'profile' })}
            className={`font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change cursor-pointer ${
              isProfileActive
                ? 'text-light-primary hover:text-light-primary-container'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Account
          </button>
        </nav>

        <div className="flex items-center gap-gutter-sm sm:gap-gutter-md shrink-0">
          <div className="hidden lg:flex items-center gap-gutter-xs">
            <span
              role="status"
              aria-label="Technicians on duty"
              className="inline-block w-2.5 h-2.5 rounded-full bg-success"
            />
            <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
              3 crews on duty
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ name: 'profile' })}
            aria-label="Profile & Account Settings"
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded border transition-colors duration-state-change ease-state-change cursor-pointer ${
              isProfileActive
                ? 'border-light-primary text-light-primary bg-light-surface-container-low'
                : 'border-light-outline-variant text-light-on-surface bg-light-surface-container-lowest hover:bg-light-surface-container-low'
            }`}
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              person
            </span>
          </button>

          <button
            type="button"
            onClick={onBookClick}
            className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 cursor-pointer"
          >
            <span>Book Visit</span>
          </button>
        </div>
      </div>
    </header>
  );
}
