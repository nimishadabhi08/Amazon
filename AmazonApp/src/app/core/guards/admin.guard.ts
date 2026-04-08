import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = (route, state) => {
  const auth=inject(AuthService);
  const router=inject(Router);
  // if(auth.getUserRole()!=='Admin')
  // {
  //   router.navigate(['/']);
  //   return false;
  // }
  if(!auth.isLoggedIn()){
   return router.createUrlTree(['/auth']);
  }
  const role=auth.getUserRole();
  if(role!=='Admin'){
    return router.createUrlTree(['/dashboard/user-dashboard']);
  }
  return true;
};
