import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

export const loggedGuard: CanActivateFn = (route, state) => {
 const cookieService =inject(CookieService)
  const router =inject(Router)

  if(cookieService.get('token')){
    //if user is logged in navigate to notes
    return router.parseUrl('/notes')
  }
  else{
    return true
  }
};
