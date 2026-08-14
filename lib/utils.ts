import { countryCities } from "@/shared/data";
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export const countryNames = countryCities.map(c => c.name).sort();

export function getCitiesForCountry(countryName: string): string[] {
  const found = countryCities.find(c => c.name === countryName);
  return found ? found.cities.sort() : [];
}