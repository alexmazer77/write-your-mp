export interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  title: string;
  organization: string;
  role: 'advisor' | 'provider' | 'industry_group' | 'advocacy' | 'other';
  roleDescription?: string;
  streetAddress: string;
  city: string;
  province: string;
  postalCode: string;
  personalNote?: string; // Optional personal context for the letter
}

export interface MPInfo {
  name: string;
  firstName: string;
  lastName: string;
  party: string;
  riding: string;
  email: string;
  province: string;
  url?: string;
  photoUrl?: string;
}

export interface GeneratedLetter {
  content: string;
  mpInfo: MPInfo;
  userInfo: UserInfo;
  generatedAt: string;
}

export const PROVINCES = [
  { code: 'AB', name: 'Alberta' },
  { code: 'BC', name: 'British Columbia' },
  { code: 'MB', name: 'Manitoba' },
  { code: 'NB', name: 'New Brunswick' },
  { code: 'NL', name: 'Newfoundland and Labrador' },
  { code: 'NS', name: 'Nova Scotia' },
  { code: 'NT', name: 'Northwest Territories' },
  { code: 'NU', name: 'Nunavut' },
  { code: 'ON', name: 'Ontario' },
  { code: 'PE', name: 'Prince Edward Island' },
  { code: 'QC', name: 'Quebec' },
  { code: 'SK', name: 'Saskatchewan' },
  { code: 'YT', name: 'Yukon' },
] as const;

export const ROLE_OPTIONS = [
  { value: 'advisor', label: 'Benefits / Group Retirement Advisor' },
  { value: 'provider', label: 'Workplace Retirement Plan Provider' },
  { value: 'industry_group', label: 'Industry Group / Association' },
  { value: 'advocacy', label: 'Advocacy Organization' },
  { value: 'other', label: 'Other' },
] as const;
