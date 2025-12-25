import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Enterprise Grade Practice: Functional Route Guards
 * Angular 17+ uses functional guards which are simpler and more testable.
 * This guard prevents unauthorized users from accessing sensitive routes.
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // Redirect to login if not authenticated
  return router.createUrlTree(['/auth/login'], {
    queryParams: { returnUrl: state.url }
  });
};

/**
 * Role-based guard to ensure only sellers can access certain pages.
 */
export const sellerGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isSeller()) {
    return true;
  }

  // Redirect to home if not a seller
  return router.createUrlTree(['/']);
};

