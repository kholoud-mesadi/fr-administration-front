import { Component } from '@angular/core';
import { ApiHelperService } from '../services/api-helper.service';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  constructor(private api: ApiHelperService) {}

  login(): void {

    const username =
      (document.getElementById('username') as HTMLInputElement).value;

    const password =
      (document.getElementById('password') as HTMLInputElement).value;

    this.api.post<{ access_token: string }>('/auth/login', {
      username,
      password
    }).subscribe({
      next: (response) => {
        console.log('Authentification réussie');
        console.log('JWT reçu:', !!response.access_token);
      },
      error: (error) => {
        console.error('Erreur de connexion:', error.status);
      }
    });
  }
}