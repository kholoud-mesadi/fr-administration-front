import { Routes } from '@angular/router';

import { Login } from './login/login';
import { UsersList } from './users-list/users-list';
import { AssociationsList } from './associations-list/associations-list';
import { UserDetail } from './user-detail/user-detail';
import { AssociationDetail } from './association-detail/association-detail';
import { authGuard } from './services/auth-guard';

export const routes: Routes = [

  {
    path: 'users/:id',
    component: UserDetail,
    canActivate: [authGuard]
  },
  {
    path: 'users',
    component: UsersList,
    canActivate: [authGuard]
  },
  {
    path: 'associations/:id',
    component: AssociationDetail,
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