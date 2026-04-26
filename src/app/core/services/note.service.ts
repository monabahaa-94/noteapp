import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class NoteService {
  private readonly httpClient = inject(HttpClient)
  private readonly cookieService =inject(CookieService)

  getaddnote(data:object):Observable<any>{
    return this.httpClient.post(environment.baseurl +`notes`,data,{headers:{token:`3b8ny__${this.cookieService.get('token')}`}})
  }

  getnotes():Observable<any>{
    return this.httpClient.get(environment.baseurl +`notes/allNotes`)
  }

  getusernotes():Observable<any>{
    return this.httpClient.get(environment.baseurl +`notes`,{headers:{token:`3b8ny__${this.cookieService.get('token')}`}})
  }

  getupdatenote(noteid:string,data:object):Observable<any>{
    return this.httpClient.put(environment.baseurl +`notes/${noteid}`,data,{headers:{token:`3b8ny__${this.cookieService.get('token')}`}})
  }

  getdeletenote(noteid:string):Observable<any>{
    return this.httpClient.delete(environment.baseurl +`notes/${noteid}`,{headers:{token:`3b8ny__${this.cookieService.get('token')}`}})
  }
}
