import { Component, OnInit, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { User } from '../user';
import { ApiHelperService } from '../services/api-helper.service';
import { TokenStorageService } from '../services/token-storage.service';

@Component({
  selector: 'app-users-list',
  imports: [MatTableModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css'
})
export class UsersList implements OnInit {

  displayedColumns: string[] = [
    'id',
    'lastname',
    'firstname',
    'age'
  ];

  dataSource = signal<User[]>([]);
  errorMessage = signal('');

  constructor(
    private api: ApiHelperService,
    private router: Router,
    private tokenStorage: TokenStorageService
  ) {}

  ngOnInit(): void {

    this.api.get<User[]>('/users').subscribe({

      next: (users: User[]) => {
        this.dataSource.set(users);
      },

      error: (error) => {

        if (error.status === 401) {
          this.tokenStorage.clear();
          void this.router.navigate(['/']);
        } else {
          this.errorMessage.set(
            'Impossible de charger les utilisateurs.'
          );
        }

      }
    });
  }
}