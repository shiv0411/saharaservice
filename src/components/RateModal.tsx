import { FormEvent, useEffect, useState } from 'react';
import { ServiceProvider } from '../types';

interface RateModalProps {
  provider: ServiceProvider | null;
  onClose: () => void;
  onSubmitRating: (providerId: string, score: number, comment: string) => void;
}

export function RateModal({
  provider,
  onClose,
  onSubmitRating,
}: RateModalProps) {
  const [score, setScore] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (provider) {
      setScore(5);
      setComment('');
      setSubmitted(false);
    }
  }, [provider]);

  useEffect(() => {
    if (!provider) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [provider, onClose]);

  if (!provider) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitRating(provider.id, score, comment.trim());
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rate-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-lg">
        <header className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Post-Service Feedback
            </span>
            <h2
              id="rate-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Rate Your Technician
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close rating dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              close
            </span>
          </button>
        </header>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-title-md text-light-on-surface">
                {provider.name}
              </span>
              <span className="font-label text-label-sm text-success">
                Completed Visit
              </span>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-light-on-surface">
                Tap a Star Rating
              </span>
              <div
                className="flex items-center gap-gutter-xs"
                role="group"
                aria-label="Star rating"
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const filled = star <= score;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setScore(star)}
                      aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
                      className="p-1.5 rounded hover:bg-light-surface-container-low cursor-pointer transition-colors duration-state-change"
                    >
                      <span
                        className={`material-symbols-outlined text-[28px] ${
                          filled
                            ? 'text-warning material-symbols-filled'
                            : 'text-light-outline'
                        }`}
                      >
                        star
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="rate-comment"
                className="font-body text-label-lg text-light-on-surface"
              >
                Short Review (Optional)
              </label>
              <textarea
                id="rate-comment"
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Arrived on time and fixed the mixer cleanly."
                className="form-field font-body resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={onClose}
                className="px-gutter-md py-2 rounded border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:bg-light-surface-container-low cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-gutter-lg py-2 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container cursor-pointer"
              >
                Submit Rating
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col gap-gutter-md">
            <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex items-center gap-gutter-sm text-success">
              <span
                className="material-symbols-outlined text-[22px] shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body text-body-md text-light-on-surface">
                Thank you! Your {score}-star rating for {provider.name} has been
                recorded.
              </span>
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
