import {User} from './user.model';

export interface Ship {
  id?: number;
  size?: string;
  imgUrl?: string,
  owner?: User;
  isReserved?: boolean;
  reservedUntil?: string;
  maintenance?: boolean;
  carryingDangerous?: boolean;
  shipTypeId?: string
}
