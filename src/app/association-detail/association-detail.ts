import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { forkJoin } from 'rxjs';

import { Association } from '../association';
import { Minute } from '../minute';
import { ApiHelperService } from '../services/api-helper.service';

@Component({
  selector: 'app-association-detail',
  imports: [
    RouterLink,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './association-detail.html',
  styleUrl: './association-detail.css'
})
export class AssociationDetail implements OnInit {

  association = signal<Association | null>(null);
  minutes = signal<Minute[]>([]);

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
      association: this.api.get<Association>(
        '/associations/' + id
      ),
      minutes: this.api.get<Minute[]>(
        '/associations/' + id + '/minutes'
      )
    }).subscribe({
      next: (result) => {
        this.association.set(result.association);
        this.minutes.set(result.minutes);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);

        this.errorMessage.set(
          error.status === 404
            ? 'Association introuvable.'
            : 'Impossible de récupérer les informations.'
        );
      }
    });
  }
}