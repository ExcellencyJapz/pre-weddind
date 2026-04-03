import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getGoogleMapsEmbedUrl(input: string): string {
  if (!input) return '';
  // If it's an iframe tag, extract the src
  const match = input.match(/src="([^"]+)"/);
  if (match && match[1]) {
    return match[1];
  }
  
  return input;
}
