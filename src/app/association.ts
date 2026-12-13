export interface Member {
  id: number;
  name: string;
  firstname: string;
  age: number;
  role: string;
}

export interface Association {
  id: number;
  name: string;
  members: Member[];
}