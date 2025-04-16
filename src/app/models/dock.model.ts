export interface Dock {
  id: number;
  size: 'SMALL' | 'MEDIUM' | 'LARGE';
  is_reserved: boolean;
  reservedUntil: string;
  maintenance: boolean;
}
