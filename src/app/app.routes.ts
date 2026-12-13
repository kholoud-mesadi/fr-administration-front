import { Routes } from '@angular/router';

import { UsersList } from './users-list/users-list';
import { AssociationsList } from './associations-list/associations-list';
import { Login } from './login/login';

import { authGuard } from './services/auth-guard';

export const routes: Routes = [
  {
    path: 'users',
    component: UsersList,
    canActivate: [authGuard]
  },
  {
    path: 'associations',
    component: AssociationsList,
    canActivate: [authGuard]
  },
  {
    path: '',
    component: Login
  },
  {
    path: '**',
    redirectTo: ''
  }
];