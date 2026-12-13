import { Component, OnInit, signal, computed } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { User } from '../user';
import { ApiHelperService } from '../services/api-helper.service';
import { TokenStorageService } from '../services/token-storage.service';

@Component({
  selector: 'app-users-list',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css'
})
export class UsersList implements OnInit {

  displayedColumns = [
    'id', 'lastname', 'firstname', 'age', 'actions'
  ];

  dataSource = signal<User[]>([]);

  searchText = signal('');

  filteredUsers = computed(() => {
    const search = this.searchText().trim().toLowerCase();

    return this.dataSource().filter(user =>
      user.lastName.toLowerCase().includes(search) ||
      user.firstName.toLowerCase().includes(search) ||
      `${user.firstName} ${user.lastName}`
        .toLowerCase().includes(search) ||
      user.id.toString().includes(search)
    );
  });

  errorMessage = signal('');
  successMessage = signal('');

  showForm = signal(false);
  editingId = signal<number | null>(null);
  deletingId = signal<number | null>(null);

  userForm = new FormGroup({
    lastname: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    firstname: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    age: new FormControl(18, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0)]
    }),
    password: new FormControl('', {
      nonNullable: true
    })
  });

  constructor(
    private api: ApiHelperService,
    private router: Router,
    private tokenStorage: TokenStorageService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.api.get<User[]>('/users').subscribe({
      next: (users) => {
        this.dataSource.set(users);
      },
      error: (error) => {
        this.handleError(error.status);
      }
    });
  }

  addUser(): void {
    this.editingId.set(null);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.userForm.reset({
      lastname: '',
      firstname: '',
      age: 18,
      password: ''
    });

    this.userForm.controls.password.setValidators(
      Validators.required
    );

    this.userForm.controls.password.updateValueAndValidity();
    this.showForm.set(true);
  }

  editUser(user: User): void {
    this.editingId.set(user.id);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.userForm.controls.password.clearValidators();

    this.userForm.reset({
      lastname: user.lastName,
      firstname: user.firstName,
      age: user.age,
      password: ''
    });

    this.userForm.controls.password.updateValueAndValidity();
    this.showForm.set(true);
  }

  saveUser(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    const values = this.userForm.getRawValue();

    const data = {
      lastname: values.lastname,
      firstname: values.firstname,
      age: values.age,
      ...(values.password ? { password: values.password } : {})
    };

    const id = this.editingId();

    const request = id === null
      ? this.api.post<User>('/users', data)
      : this.api.put<User>('/users/' + id, data);

    request.subscribe({
      next: () => {
        this.successMessage.set(
          id === null
            ? 'Utilisateur ajouté avec succès.'
            : 'Utilisateur modifié avec succès.'
        );

        this.cancelForm();
        this.loadUsers();
      },
      error: (error) => {
        this.handleError(error.status);
      }
    });
  }

  cancelForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.userForm.reset();
  }

  deleteUser(id: number): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    this.api.delete<boolean>('/users/' + id).subscribe({
      next: () => {
        this.deletingId.set(null);
        this.successMessage.set(
          'Utilisateur supprimé avec succès.'
        );
        this.loadUsers();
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