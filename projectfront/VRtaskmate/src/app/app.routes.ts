import { Routes } from '@angular/router';
import { Home } from './home/home';
import {CregisterComponent } from './cregister/cregister';
import { EmpregisterComponent } from './empregister/empregister';
import { Login } from './login/login';
import { Logout } from './logout/logout';
import { NavbarComponent } from './navbar/navbar';
import { Welcome } from './welcome/welcome';
import { Emplogin } from './emplogin/emplogin';
import { Headlogin } from './headlogin/headlogin';
import { Dashboard } from './dashboard/dashboard';
import { TaskassignComponent } from './taskassign/taskassign';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'cregister',component:CregisterComponent},
    {path:'login',component:Login},
    {path:'logout',component:Logout},
    {path:'welcome',component:Welcome},
    {path:'taskassign',component:TaskassignComponent},
    {path:'empregister/:cname',component:EmpregisterComponent},
    {path:'emplogin/:task',component:Emplogin},
    {path:'headlogin',component:Headlogin},
    {path:'dashboard',component:Dashboard},
];
