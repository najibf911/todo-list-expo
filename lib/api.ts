import axios from 'axios';
import Constants from 'expo-constants';

const extra = (Constants?.expoConfig as any)?.extra ?? {};
const baseURL = process.env.EXPO_PUBLIC_API_BASE_URL || extra.apiBaseUrl;

if (!baseURL) {
  // eslint-disable-next-line no-console
  console.warn('API base URL is not configured. Set extra.apiBaseUrl in app.json or EXPO_PUBLIC_API_BASE_URL env.');
}

export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export type ApiListResponse<T> = T[];

export function setApiBaseUrl(url: string) {
  (api.defaults as any).baseURL = url;
}
