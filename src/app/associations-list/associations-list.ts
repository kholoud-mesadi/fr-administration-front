import { Component, OnInit, signal, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { Association } from '../association';
import { User } from '../user';
import { ApiHelperService } from '../services/api-helper.service';
import { TokenStorageService } from '../services/token-storage.service';

@Component({
  selector: 'app-associations-list',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './associations-list.html',
  styleUrl: './associations-list.css'
})
export class AssociationsList implements OnInit {

  displayedColumns = ['id', 'name', 'members', 'actions'];

  dataSource = signal<Association[]>([]);
  users = signal<User[]>([]);

  searchText = signal('');

  filteredAssociations = computed(() => {
    const search = this.searchText().trim().toLowerCase();

    return this.dataSource().filter(association =>
      association.name.toLowerCase().includes(search) ||
      association.id.toString().includes(search)
    );
  });

  errorMessage = signal('');
  successMessage = signal('');

  showForm = signal(false);
  editingId = signal<number | null>(null);
  deletingId = signal<number | null>(null);

  associationForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    idUsers: new FormControl<number[]>([], {
      nonNullable: true
    })
  });

  constructor(
    private api: ApiHelperService,
    private router: Router,
    private tokenStorage: TokenStorageService
  ) {}

  ngOnInit(): void {
    this.loadAssociations();
    this.loadUsers();
  }

  loadAssociations(): void {
    this.api.get<Association[]>('/associations').subscribe({
      next: (associations) => {
        this.dataSource.set(associations);
      },
      error: (error) => {
        this.handleError(error.status);
      }
    });
  }

  loadUsers(): void {
    this.api.get<User[]>('/users').subscribe({
      next: (users) => {
        this.users.set(users);
      },
      error: (error) => {
        this.handleError(error.status);
      }
    });
  }

  addAssociation(): void {
    this.editingId.set(null);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.associationForm.reset({
      name: '',
      idUsers: []
    });

    this.showForm.set(true);
  }

  editAssociation(association: Association): void {
    this.editingId.set(association.id);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.associationForm.reset({
      name: association.name,
      idUsers: association.members.map(member => member.id)
    });

    this.showForm.set(true);
  }

  saveAssociation(): void {

    if (this.associationForm.invalid) {
      this.associationForm.markAllAsTouched();
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    const data = this.associationForm.getRawValue();
    const id = this.editingId();

    const request = id === null
      ? this.api.post<Association>('/associations', data)
      : this.api.put<Association>('/associations/' + id, data);

    request.subscribe({
      next: () => {

        this.successMessage.set(
          id === null
            ? 'Association ajoutée avec succès.'
            : 'Association modifiée avec succès.'
        );

        this.cancelForm();
        this.loadAssociations();
      },
      error: (error) => {
        this.handleError(error.status);
      }
    });
  }

  cancelForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.associationForm.reset();
  }

  deleteAssociation(id: number): void {

    this.errorMessage.set('');
    this.successMessage.set('');

    this.api.delete<boolean>('/associations/' + id).subscribe({
      next: () => {
        this.deletingId.set(null);
        this.successMessage.set(
          'Association supprimée avec succès.'
        );
        this.loadAssociations();
      },
      error: (error) => {
        this.handleError(error.status);
      }
    });
  }

  handleError(status: number): void {

    if (status === 401) {
      this.tokenStorage.clear();
      void this.router.navigate(['/']);
    } else {
      this.errorMessage.set(
        'Une erreur est survenue pendant cette opération.'
      );
    }
  }
}