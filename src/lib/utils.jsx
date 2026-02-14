import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"
export async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Request failed ${response.status}: ${errorText}`);
  }
  return response.json();
}
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
