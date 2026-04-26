import { Routes } from '@angular/router';
import { SignInComponent } from './features/sign-in/sign-in.component';
import { SignUpComponent } from './features/sign-up/sign-up.component';
import { NotesComponent } from './features/notes/notes.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { authGuard } from './core/guards/auth-guard';
import { loggedGuard } from './core/guards/logged-guard';
import { AuthlayoutComponent } from './core/layouts/authlayout/authlayout.component';
import { MainlayoutComponent } from './core/layouts/mainlayout/mainlayout.component';

export const routes: Routes = [

    {path:'',redirectTo:'sign-up',pathMatch:'full'},
    {path:'',component:AuthlayoutComponent,canActivate:[loggedGuard],children:[
        {path:'sign-in',component:SignInComponent,title:'sign-in'},
    {path:'sign-up',component:SignUpComponent,title:'sign-up'},
    ]},
    {path:'',component:MainlayoutComponent,canActivate:[authGuard],children:[
        {path:'notes',component:NotesComponent,title:'notes'},
    ]},
    {path:'**',component:NotFoundComponent,title:'not-found'}//wildcard
];
