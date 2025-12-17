import { Routes } from '@angular/router';
import { Home } from '../Component/home/home';
import { Login } from '../Component/login/login';
import { Regiter } from '../Component/regiter/regiter';
import { AuthGuard } from '../Service/auth.guard';


export const routes: Routes = [
    {
        path: 'home',
        component: Home
        // canActivate: [AuthGuard]
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'register',
        component: Regiter
    },
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    }
];
