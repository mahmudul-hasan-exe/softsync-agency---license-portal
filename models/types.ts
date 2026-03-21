
export type Platform = 'android' | 'ios' | 'both' | 'web' | 'flutter';

export interface License {
  id: string;
  packageName: string; // Primary/Legacy field
  androidIdentifier?: string;
  iosIdentifier?: string;
  clientName: string;
  platform: 'android' | 'ios' | 'both';
  status: 'active' | 'inactive';
  createdAt: string;
  secretKey: string;
}
