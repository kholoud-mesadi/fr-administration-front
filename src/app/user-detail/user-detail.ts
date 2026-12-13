import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { forkJoin } from 'rxjs';

import { User } from '../user';
import { Association } from '../association';
import { ApiHelperService } from '../services/api-helper.service';

@Component({
  selector: 'app-user-detail',
  imports: [
    RouterLink,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './user-detail.html',
  styleUrl: './user-detail.css'
})
export class UserDetail implements OnInit {

  user = signal<User | null>(null);

  associations = signal<Association[]>([]);

  errorMessage = signal('');

  loading = signal(true);

  constructor(
    private route: ActivatedRoute,
    private api: ApiHelperService
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    forkJoin({
      user: this.api.get<User>('/users/' + id),
      associations: this.api.get<Association[]>('/associations')
    }).subscribe({

      next: (result) => {

        this.user.set(result.user);

        this.associations.set(
          result.associations.filter(association =>
            association.members.some(member => member.id === id)
          )
        );

        this.loading.set(false);
      },

      error: (error) => {

        this.loading.set(false);

        this.errorMessage.set(
          error.status === 404
            ? 'Utilisateur introuvable.'
            : 'Impossible de récupérer les informations.'
        );
      }

    });
  }

  getRole(association: Association): string {

    const member = association.members.find(
      member => member.id === this.user()?.id
    );

    return member?.role || 'Membre';
  }

}