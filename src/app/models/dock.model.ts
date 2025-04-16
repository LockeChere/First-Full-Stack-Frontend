export interface Dock {
  level: number;
  id: number;
  size: 'SMALL' | 'MEDIUM' | 'LARGE';
  is_reserved: boolean;
  reservedUntil: string;
  maintenance: boolean;
}
