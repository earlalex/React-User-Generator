import { useState } from 'react';
import type { UserProfile } from '../types/user';

interface UserCardProps {
  user: UserProfile;
}

function getInitials(firstName: string, lastName: string): string {
  const first = firstName.charAt(0).toUpperCase();
  const last = lastName.charAt(0).toUpperCase();
  return `${first}${last}` || '?';
}

export function UserCard({ user }: UserCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(user.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  return (
    <figure className="user-card">
      <div className="user-avatar-wrap">
        {!imageFailed ? (
          <img
            className="user-avatar"
            loading="lazy"
            src={user.avatarUrl}
            alt={`Portrait of ${user.fullName}`}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="user-avatar-fallback" aria-hidden="true">
            {getInitials(user.firstName, user.lastName)}
          </div>
        )}
        <span className="nat-badge" title={`Nationality: ${user.nationality}`}>
          {user.nationality}
        </span>
      </div>

      <figcaption className="user-details">
        <h2 className="user-name">{user.fullName}</h2>
        <p className="user-meta">
          {user.age} yrs • <span className="user-gender">{user.gender}</span>
        </p>
        <p className="user-location">
          {user.city}, {user.country}
        </p>
      </figcaption>

      <div className="contact-actions">
        <a
          className="contact-link"
          href={`tel:${user.phone}`}
          title={`Phone: ${user.phone}`}
          aria-label={`Call ${user.fullName} at ${user.phone}`}
        >
          <span aria-hidden="true">☎️</span>
          <span>Call</span>
        </a>
        <a
          className="contact-link"
          href={`mailto:${user.email}`}
          title={`Email: ${user.email}`}
          aria-label={`Email ${user.fullName} at ${user.email}`}
        >
          <span aria-hidden="true">📧</span>
          <span>Email</span>
        </a>
        <button
          type="button"
          className="contact-link"
          onClick={() => void handleCopyEmail()}
          title={`Copy email: ${user.email}`}
          aria-label={`Copy ${user.fullName}'s email address`}
        >
          <span aria-hidden="true">{copied ? '✓' : '📋'}</span>
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
    </figure>
  );
}
