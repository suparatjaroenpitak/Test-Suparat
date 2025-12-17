import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from './auth';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard {
  constructor(private authService: Auth, private router: Router) {}

  canActivate(): boolean {
    if (typeof localStorage === 'undefined') {
      return false;
    }
    
    const token = localStorage.getItem('token');
    if (token) {
      return true;
    }
    
    this.router.navigate(['/login']);
    return false;
  }
}
