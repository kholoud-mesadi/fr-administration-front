import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

import { TokenStorageService } from '../services/token-storage.service';

@Component({
  selector: 'app-nav',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule
  ],
  templateUrl: './nav.html',
  styleUrl: './nav.css'
})
export class Nav {

  constructor(
    private router: Router,
    private tokenStorage: TokenStorageService
  ) {}

  logout(): void {
    this.tokenStorage.clear();
    void this.router.navigate(['/']);
  }
}