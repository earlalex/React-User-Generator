import { FilterBar } from './components/FilterBar';
import { UserCard } from './components/UserCard';
import { useUsers } from './hooks/useUsers';
import './styles/app.css';

export default function App() {
  const {
    users,
    filteredUsers,
    count,
    genderFilter,
    searchQuery,
    status,
    error,
    hasLoadedOnce,
    setCount,
    setGenderFilter,
    setSearchQuery,
    loadUsers,
    clearUsers,
  } = useUsers(12);

  const isLoading = status === 'loading';

  return (
    <main className="app-layout">
      <FilterBar
        count={count}
        totalLoaded={users.length}
        visibleCount={filteredUsers.length}
        genderFilter={genderFilter}
        searchQuery={searchQuery}
        isLoading={isLoading}
        hasLoadedOnce={hasLoadedOnce}
        onCountChange={setCount}
        onGenderChange={setGenderFilter}
        onSearchChange={setSearchQuery}
        onGenerate={() => void loadUsers()}
        onClear={clearUsers}
      />

      <section className="results-section" aria-label="Generated User Profiles">
        {error ? (
          <div className="status-banner status-banner--error" role="alert">
            <div>
              <strong>Failed to load users</strong>
              <p>{error}</p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => void loadUsers()}
            >
              Retry
            </button>
          </div>
        ) : null}

        {isLoading ? (
          <div className="user-grid" aria-busy="true" aria-label="Loading users">
            {Array.from({ length: Math.min(count, 8) }, (_, index) => (
              <div key={index} className="user-card user-card--skeleton" />
            ))}
          </div>
        ) : filteredUsers.length > 0 ? (
          <div className="user-grid">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">
              👥
            </span>
            <h2>
              {users.length === 0
                ? 'Ready to Generate Profiles'
                : 'No Matching Profiles'}
            </h2>
            <p>
              {users.length === 0
                ? 'Select between 1 and 1,000 users in the generator panel and press Load Users.'
                : 'Try clearing your search query or switching the gender filter back to All.'}
            </p>
            {users.length === 0 ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => void loadUsers()}
              >
                Load {count} User(s)
              </button>
            ) : null}
          </div>
        )}
      </section>
    </main>
  );
}
