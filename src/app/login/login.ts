import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiHelperService } from '../services/api-helper.service';
import { TokenStorageService } from '../services/token-storage.service';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  errorMessage = signal('');

  constructor(
    private api: ApiHelperService,
    private router: Router,
    private tokenStorage: TokenStorageService
  ) {}

  login(): void {

    const username =
      (document.getElementById('username') as HTMLInputElement).value;

    const password =
      (document.getElementById('password') as HTMLInputElement).value;

    this.errorMessage.set('');

    this.api.post<{ access_token: string }>('/auth/login', {
      username,
      password
    }).subscribe({
      next: (response: { access_token: string }) => {
        this.tokenStorage.save(response.access_token);
        void this.router.navigate(['/users']);
      },
      error: () => {
        this.errorMessage.set(
          'Identifiant ou mot de passe incorrect, ou serveur indisponible.'
        );
      }
    });
  }
}