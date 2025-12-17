import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../Type/User';
import { LoginDTO } from '../Type/User';
import { Observable, tap } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class Auth {
  constructor(private httpClient: HttpClient) {}
  private apiUrl = 'https://localhost:7136/api/User';
  
  Login(data: LoginDTO): Observable<any> {
    return this.httpClient.post<any>(`${this.apiUrl}/Login`, data).pipe(
      tap((response) => {
        if (response.token) {
          localStorage.setItem('token', response.token);
        }
      })
    );
  }
  
  Register(data: User): Observable<any> {
    return this.httpClient.post<any>(`${this.apiUrl}/Register`, data);
  }
  
  getUserProfile(): Observable<User> {
    if (typeof localStorage === 'undefined') {
      return new Observable(observer => observer.error('Not in browser context'));
    }
    let token = localStorage.getItem('token');
    let response = this.httpClient.get<User>(`${this.apiUrl}/profile?token=${token}`);
    return response;
  }
}
