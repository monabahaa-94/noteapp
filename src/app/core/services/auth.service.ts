import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';
import { jwtDecode } from "jwt-decode";
import { Decodetoken } from '../interfaces/decodetoken.interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly httpClient =inject(HttpClient)
  private readonly cookieService =inject(CookieService)
  private readonly router =inject(Router)

  getsignup(data:object):Observable<any>{
    return this.httpClient.post(environment.baseurl +`users/signUp`,data)
  }

  getsignin(data:object):Observable<any>{
    return this.httpClient.post(environment.baseurl +`users/signIn`,data)
  }

  logout():void{
  //remove token
  this.cookieService.delete('token')
  //navigate to sign-in
  this.router.navigate(['/sign-in'])
  }

  decodetoken():Decodetoken{
    let token!:Decodetoken
    try {
     token= jwtDecode(this.cookieService.get('token'))
    } catch (error) {
      this.logout()
    }
   return token
  }
}
