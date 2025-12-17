import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../../Type/User';
import { Auth } from '../../Service/auth';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  username: string = '';
  isLoading: boolean = true;
  
  constructor(private Auth: Auth) {}
  
  ngOnInit() {
    this.Auth.getUserProfile().subscribe({
      next: (res) => {
        console.log('User profile loaded', res);
        this.username = res.userName;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load user profile', err);
        this.isLoading = false;
      }
    });
  }
}
