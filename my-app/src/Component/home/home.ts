import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../../Type/User';
import { Auth } from '../../Service/auth';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Home implements OnInit {
  username: string = '';
  isLoading: boolean = true;
  
  constructor(private Auth: Auth, private cdr: ChangeDetectorRef) {}
  
  ngOnInit() {
    this.Auth.getUserProfile().subscribe({
      next: (res) => {
        console.log('User profile loaded', res);
        this.username = res.userName;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Failed to load user profile', err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }
}
