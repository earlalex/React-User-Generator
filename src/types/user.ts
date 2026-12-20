export type GenderFilter = 'all' | 'female' | 'male';

export interface RandomUserApiName {
  title: string;
  first: string;
  last: string;
}

export interface RandomUserApiDob {
  date: string;
  age: number;
}

export interface RandomUserApiPicture {
  large: string;
  medium: string;
  thumbnail: string;
}

export interface RandomUserApiLocation {
  city: string;
  state: string;
  country: string;
}

export interface RandomUserApiLogin {
  uuid: string;
  username: string;
}

export interface RandomUserApiRecord {
  gender: string;
  name: RandomUserApiName;
  email: string;
  phone: string;
  dob: RandomUserApiDob;
  picture: RandomUserApiPicture;
  location: RandomUserApiLocation;
  login: RandomUserApiLogin;
  nat: string;
}

export interface RandomUserApiResponse {
  results: RandomUserApiRecord[];
  info?: {
    seed?: string;
    results?: number;
    page?: number;
    version?: string;
  };
}

export interface UserProfile {
  id: string;
  fullName: string;
  firstName: string;
  lastName: string;
  gender: string;
  age: number;
  email: string;
  phone: string;
  avatarUrl: string;
  city: string;
  country: string;
  nationality: string;
  username: string;
}

export interface UserQueryOptions {
  count: number;
  gender?: GenderFilter;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isRandomUserApiRecord(
  value: unknown,
): value is RandomUserApiRecord {
  if (!isRecord(value)) {
    return false;
  }

  const { name, dob, picture, location, login } = value;

  return (
    typeof value.gender === 'string' &&
    typeof value.email === 'string' &&
    typeof value.phone === 'string' &&
    typeof value.nat === 'string' &&
    isRecord(name) &&
    typeof name.first === 'string' &&
    typeof name.last === 'string' &&
    isRecord(dob) &&
    typeof dob.age === 'number' &&
    isRecord(picture) &&
    typeof picture.large === 'string' &&
    isRecord(location) &&
    typeof location.city === 'string' &&
    typeof location.country === 'string' &&
    isRecord(login) &&
    typeof login.uuid === 'string'
  );
}

export function isRandomUserApiResponse(
  value: unknown,
): value is RandomUserApiResponse {
  if (!isRecord(value) || !Array.isArray(value.results)) {
    return false;
  }
  return value.results.every(isRandomUserApiRecord);
}

export function mapApiRecordToUserProfile(
  record: RandomUserApiRecord,
): UserProfile {
  const firstName = record.name.first.trim();
  const lastName = record.name.last.trim();

  return {
    id: record.login.uuid,
    fullName: `${firstName} ${lastName}`.trim(),
    firstName,
    lastName,
    gender: record.gender,
    age: record.dob.age,
    email: record.email,
    phone: record.phone,
    avatarUrl: record.picture.large,
    city: record.location.city,
    country: record.location.country,
    nationality: record.nat,
    username: record.login.username,
  };
}
