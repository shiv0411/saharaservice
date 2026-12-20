import { AppRoute } from '../types';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md text-light-on-surface">
            Shiv HomeService
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Plumbing, Electrical &amp; Carpentry · Mon–Sun, 7:30 AM – 9:00 PM
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-lg">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home', scrollTo: 'catalog' })}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
          >
            Rate Card
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home', scrollTo: 'trades' })}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
          >
            Trades
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home', scrollTo: 'crew' })}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
          >
            Technicians
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home', scrollTo: 'warranty' })}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
          >
            90-Day Warranty
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'profile' })}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
          >
            Account
          </button>
        </div>
      </div>
    </footer>
  );
}
