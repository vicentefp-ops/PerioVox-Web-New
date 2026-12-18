import { regions, type Region } from './countries';

export type ReachCountry = { code: string; longitude: number; latitude: number; region: number };
export type ReachSnapshot = { version: 1; countries: ReachCountry[]; updatedAt: string };

export const initialReach: ReachSnapshot = {
  version: 1,
  updatedAt: '2026-12-18T00:00:00Z',
  countries: regions.flatMap((region, index) => region.countries.map(([code, longitude, latitude]) => ({ code, longitude, latitude, region: index }))),
};

export function readReachSnapshot(value: unknown): ReachSnapshot | null {
  if (!value || typeof value !== 'object') return null;
  const { version, countries, updatedAt } = value as ReachSnapshot;
  if (version !== 1 || !Array.isArray(countries) || countries.length > 250 || typeof updatedAt !== 'string' || !Number.isFinite(Date.parse(updatedAt))) return null;
  const codes = new Set<string>();
  for (const country of countries) {
    if (!country || typeof country.code !== 'string' || !/^[A-Z]{2}$/.test(country.code) || codes.has(country.code) ||
      !Number.isFinite(country.longitude) || Math.abs(country.longitude) > 180 ||
      !Number.isFinite(country.latitude) || Math.abs(country.latitude) > 90 ||
      !Number.isInteger(country.region) || country.region < 0 || country.region >= regions.length) return null;
    codes.add(country.code);
  }
  return { version: 1, countries: countries.map(({ code, longitude, latitude, region }) => ({ code, longitude, latitude, region })), updatedAt };
}

export function reachRegions(snapshot: ReachSnapshot): Region[] {
  return regions.map((region, index) => ({
    ...region,
    countries: snapshot.countries.filter(country => country.region === index).map(({ code, longitude, latitude }) => [code, longitude, latitude]),
  }));
}
