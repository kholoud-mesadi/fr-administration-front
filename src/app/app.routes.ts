import { Routes } from '@angular/router';
import { UsersList } from './users-list/users-list';
import { Login } from './login/login';
import { AssociationsList } from './associations-list/associations-list';

export const routes: Routes = [
  { path: 'users', component: UsersList },
  { path: 'associations', component: AssociationsList },
  { path: '', component: Login }
];