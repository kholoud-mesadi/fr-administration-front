import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {

  clear(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('isLoggedIn');
  }

  save(token: string): void {
    localStorage.setItem('token', token);
    localStorage.setItem('isLoggedIn', 'true');
  }

  getToken(): string {
    return localStorage.getItem('token') ?? '';
  }

  isLogged(): boolean {
    return !!this.getToken();
  }
}