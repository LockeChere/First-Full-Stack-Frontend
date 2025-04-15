import {User} from './user.model';

export interface Ship {
  id: number;
  size: string;
  owner: User;
  isReserved: boolean;
  reservedUntil: string;
  maintenance: boolean;
}
