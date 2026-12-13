import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { TokenStorageService } from './token-storage.service';

export const authGuard: CanActivateFn = () => {

  const tokenStorage = inject(TokenStorageService);
  const router = inject(Router);

  if (tokenStorage.isLogged()) {
    return true;
  }

  return router.createUrlTree(['/']);
};