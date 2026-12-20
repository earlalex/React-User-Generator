import type { FormEvent } from 'react';
import { MAX_USER_COUNT, MIN_USER_COUNT } from '../services/userApi';
import type { GenderFilter } from '../types/user';

interface FilterBarProps {
  count: number;
  totalLoaded: number;
  visibleCount: number;
  genderFilter: GenderFilter;
  searchQuery: string;
  isLoading: boolean;
  hasLoadedOnce: boolean;
  onCountChange: (value: number) => void;
  onGenderChange: (gender: GenderFilter) => void;
  onSearchChange: (query: string) => void;
  onGenerate: () => void;
  onClear: () => void;
}

const GENDER_OPTIONS: ReadonlyArray<{ value: GenderFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
];

export function FilterBar({
  count,
  totalLoaded,
  visibleCount,
  genderFilter,
  searchQuery,
  isLoading,
  hasLoadedOnce,
  onCountChange,
  onGenderChange,
  onSearchChange,
  onGenerate,
  onClear,
}: FilterBarProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onGenerate();
  };

  return (
    <aside className="creator-panel" aria-label="User Generator Controls">
      <div className="creator-brand">
        <span className="creator-icon" aria-hidden="true">
          👤
        </span>
        <div>
          <h1 className="creator-title">User Generator</h1>
          <p className="creator-subtitle">RandomUser.me API Directory</p>
        </div>
      </div>

      <form className="creator-form" onSubmit={handleSubmit}>
        <div className="control-group">
          <div className="control-header">
            <label htmlFor="user-quantity-range">How Many Users?</label>
            <input
              id="user-quantity-number"
              type="number"
              className="quantity-input"
              min={MIN_USER_COUNT}
              max={MAX_USER_COUNT}
              value={count}
              onChange={(event) => onCountChange(Number(event.target.value))}
              aria-label="Number of users to generate"
            />
          </div>

          <input
            id="user-quantity-range"
            type="range"
            min={MIN_USER_COUNT}
            max={MAX_USER_COUNT}
            step={1}
            value={count}
            onChange={(event) => onCountChange(Number(event.target.value))}
            title={`Generates between ${MIN_USER_COUNT} and ${MAX_USER_COUNT} users.`}
          />
          <div className="range-bounds" aria-hidden="true">
            <span>{MIN_USER_COUNT}</span>
            <span>{count} User(s)</span>
            <span>{MAX_USER_COUNT}</span>
          </div>
        </div>

        <div className="action-row">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
          >
            {isLoading
              ? 'Generating…'
              : hasLoadedOnce
                ? 'Load New Batch'
                : 'Load Users'}
          </button>

          {totalLoaded > 0 ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClear}
              disabled={isLoading}
            >
              Clear
            </button>
          ) : null}
        </div>
      </form>

      <div className="divider" />

      <div className="control-group">
        <label htmlFor="user-search">Filter Results</label>
        <input
          id="user-search"
          type="search"
          className="text-input"
          placeholder="Search name, email, or city…"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="control-group">
        <span className="control-label">Gender</span>
        <div className="segmented-group" role="group" aria-label="Filter by gender">
          {GENDER_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={
                genderFilter === option.value
                  ? 'segment-btn segment-btn--active'
                  : 'segment-btn'
              }
              aria-pressed={genderFilter === option.value}
              onClick={() => onGenderChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <p className="results-meta" aria-live="polite">
        {totalLoaded === 0
          ? 'Choose a count and click Load Users to fetch profiles.'
          : `Showing ${visibleCount} of ${totalLoaded} loaded profiles`}
      </p>
    </aside>
  );
}
