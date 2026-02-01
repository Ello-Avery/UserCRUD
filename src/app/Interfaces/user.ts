export interface User {
  id: string;
  name: string;
  age: number;
}

export interface UsersCollection {
  [id: string]: User;
}
