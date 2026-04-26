import { Component, inject } from '@angular/core';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule,RouterLink, MatSelectModule,MatInputModule,MatFormFieldModule,MatIconModule,MatDividerModule,MatButtonModule],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css'
})
export class SignUpComponent {
  private readonly fb =inject(FormBuilder)
  private readonly authService =inject(AuthService)
  private readonly router =inject(Router)
  isloading:boolean=false
  msg:string=""


  signupform:FormGroup=this.fb.group({
    name:[null,[Validators.required,Validators.minLength(2),Validators.maxLength(20)]],
    email:[null,[Validators.required,Validators.email]],
    password:[null,[Validators.required,Validators.pattern(/^[A-Z]\d{3}$/)]],  //have a capital letter then 3 no
    phone:[null,[Validators.required,Validators.pattern(/^(?:01[0125]\d{8}|(?:\+20|0020)1[0125]\d{8})$/)]],   //egypt no only
    age:[null,[Validators.required,Validators.pattern(/^(1[2-9]|[2-9][0-9])$/)]]  // age from 12 to 99 only
  })

  submitform():void{
    if(this.signupform.valid){
      this.isloading=true
      console.log(this.signupform.value);
      this.authService.getsignup(this.signupform.value).subscribe({
        next:(res)=>{
          console.log(res);
          if(res.msg==="done"){
            //navigate to login
            this.router.navigate(['/sign-in'])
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
