import {
  isRandomUserApiResponse,
  mapApiRecordToUserProfile,
  type UserProfile,
  type UserQueryOptions,
} from '../types/user';

const RANDOM_USER_API_URL = 'https://randomuser.me/api/';
const REQUEST_TIMEOUT_MS = 12_000;

export const MIN_USER_COUNT = 1;
export const MAX_USER_COUNT = 1000;

export class UserApiError extends Error {
  readonly statusCode?: number;
  readonly isTimeout: boolean;

  constructor(message: string, options?: { statusCode?: number; isTimeout?: boolean }) {
    super(message);
    this.name = 'UserApiError';
    this.statusCode = options?.statusCode;
    this.isTimeout = options?.isTimeout ?? false;
  }
}

export function clampUserCount(value: number): number {
  if (!Number.isFinite(value)) {
    return MIN_USER_COUNT;
  }
  return Math.min(MAX_USER_COUNT, Math.max(MIN_USER_COUNT, Math.round(value)));
}

export async function fetchRandomUsers(
  options: UserQueryOptions,
  externalSignal?: AbortSignal,
): Promise<UserProfile[]> {
  const clampedCount = clampUserCount(options.count);
  const params = new URLSearchParams({
    results: String(clampedCount),
    inc: 'gender,name,email,phone,dob,picture,location,login,nat',
  });

  if (options.gender && options.gender !== 'all') {
    params.set('gender', options.gender);
  }

  const controller = new AbortController();
  let didTimeout = false;

  const handleExternalAbort = () => {
    controller.abort(externalSignal?.reason);
  };

  if (externalSignal) {
    if (externalSignal.aborted) {
      throw new DOMException('Request was cancelled.', 'AbortError');
    }
    externalSignal.addEventListener('abort', handleExternalAbort, { once: true });
  }

  const timeoutId = window.setTimeout(() => {
    didTimeout = true;
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${RANDOM_USER_API_URL}?${params.toString()}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new UserApiError(
        `RandomUser API returned HTTP ${response.status}. Please try again.`,
        { statusCode: response.status },
      );
    }

    const payload: unknown = await response.json();

    if (!isRandomUserApiResponse(payload)) {
      throw new UserApiError(
        'Received an unexpected payload structure from RandomUser API.',
      );
    }

    return payload.results.map(mapApiRecordToUserProfile);
  } catch (error) {
    if (didTimeout) {
      throw new UserApiError(
        'The request to RandomUser API timed out. Check your connection and retry.',
        { isTimeout: true },
      );
    }
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error;
    }
    if (error instanceof UserApiError) {
      throw error;
    }
    throw new UserApiError(
      error instanceof Error
        ? error.message
        : 'Unable to fetch random users right now.',
    );
  } finally {
    window.clearTimeout(timeoutId);
    externalSignal?.removeEventListener('abort', handleExternalAbort);
  }
}
