import { User } from './user';

export interface Minute {
  id: number;
  content: string;
  date: string;
  idAssociation: number;
  voters: User[];
}