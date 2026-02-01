import { Injectable } from '@angular/core';
import { User, UsersCollection } from '../Interfaces/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private users: UsersCollection = {};

  getAllUsers(): UsersCollection {
    return { ...this.users };
  }

  getUser(id: string): User | undefined {
    return this.users[id];
  }

  createUser(newUser: Omit<User, 'id'>): void {
    const id = crypto.randomUUID();

    this.users = { ...this.users, [id]: { ...newUser, id } };
  }

  updateUser(id: string, updates: Partial<Omit<User, 'id'>>): void {
    if (!this.users[id]) {
      return;
    }

    this.users = { ...this.users, [id]: { ...this.users[id], ...updates } };
  }

  deleteUser(id: string): void {
    if (!this.users[id]) {
      return;
    }

    const { [id]: _, ...rest } = this.users;

    this.users = rest;
  }
}
