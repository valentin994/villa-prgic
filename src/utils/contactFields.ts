export interface AddressParts {
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export function joinAddress(parts: AddressParts): string {
  const cityLine = [parts.postalCode, parts.city].filter(Boolean).join(" ");
  return [parts.street, cityLine, parts.country].filter(Boolean).join(", ");
}

export function joinPhone(dialCode: string, localNumber: string): string {
  const trimmed = localNumber.trim();
  return trimmed ? `${dialCode} ${trimmed}` : "";
}
