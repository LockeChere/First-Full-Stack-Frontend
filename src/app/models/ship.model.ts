import {User} from './user.model';

export interface Ship {
  imgUrl: string;
  shipTypeId: string;
  size: string;
  carryingDangerous: boolean;
}
