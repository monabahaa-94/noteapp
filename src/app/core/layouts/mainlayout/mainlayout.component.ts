import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideNavbarComponent } from "../../components/side-navbar/side-navbar.component";

@Component({
  selector: 'app-mainlayout',
  imports: [RouterOutlet, SideNavbarComponent],
  templateUrl: './mainlayout.component.html',
  styleUrl: './mainlayout.component.css'
})
export class MainlayoutComponent {

}
