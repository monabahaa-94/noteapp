import { CookieService } from 'ngx-cookie-service';
import { Component, inject } from '@angular/core';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-sign-in',
  imports: [ReactiveFormsModule,RouterLink, MatSelectModule,MatInputModule,MatFormFieldModule,MatIconModule,MatDividerModule,MatButtonModule],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.css'
})
export class SignInComponent {
  private readonly fb =inject(FormBuilder)
  private readonly authService =inject(AuthService)
  private readonly router =inject(Router)
  private readonly cookieService =inject(CookieService)
  isloading:boolean=false
  msg:string=""


  signinform:FormGroup=this.fb.group({
    
    email:[null,[Validators.required,Validators.email]],
    password:[null,[Validators.required,Validators.pattern(/^[A-Z]\d{3}$/)]],  //have a capital letter then 3 no
    
  })

  submitform():void{
    if(this.signinform.valid){
      this.isloading=true
      console.log(this.signinform.value);
      this.authService.getsignin(this.signinform.value).subscribe({
        next:(res)=>{
          console.log(res);
          if(res.msg==="done"){
            //save token
            this.cookieService.set('token',res.token)

            //decode token
            console.log(this.authService.decodetoken());
            

            //navigate to login
            this.router.navigate(['/notes'])
            this.isloading=false
          }
        },
        error:(err)=>{
          console.log(err);
          this.msg=err.error.msg
          this.isloading=false
        }
      })
    }
    
    
  }

}
