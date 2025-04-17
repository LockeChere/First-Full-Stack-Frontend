import {Reservation} from './reservation';

export interface Dock {
  level: number;
  id: number;
  size: 'SMALL' | 'MEDIUM' | 'LARGE';
  currentReservation: Reservation | null;
  maintenance: boolean;
}
