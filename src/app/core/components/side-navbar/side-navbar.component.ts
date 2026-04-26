import { Component, inject } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSidenavModule} from '@angular/material/sidenav';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-side-navbar',
  imports: [MatButtonModule,MatSelectModule,MatFormFieldModule,MatSidenavModule],
  templateUrl: './side-navbar.component.html',
  styleUrl: './side-navbar.component.css'
})
export class SideNavbarComponent {
private readonly authService =inject(AuthService)

signout():void{
  this.authService.logout()
}

}
