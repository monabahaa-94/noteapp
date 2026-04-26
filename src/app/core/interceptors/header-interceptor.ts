import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  const cookieService =inject(CookieService)
  if(cookieService.check('token')){
    console.log(cookieService.get('token'));
    req=req.clone({
    setHeaders:{'3b8ny__token':cookieService.get('token')}  //(3b8ny__) a word must add to this header in this token only(as a security)
  })
  }
  
  return next(req);
};
