import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Auth } from '../../Service/auth';
import { Router, RouterLink } from '@angular/router';
import { LoginDTO } from '../../Type/User';
import { InputComponent } from '../../UI/Input';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, InputComponent, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  form = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  })
  constructor(private authService: Auth, private router: Router) {}

  Login() {
    if (this.form.invalid) return;
    this.authService.Login(this.form.value as LoginDTO).subscribe({
      next: (res) => {
        console.log('Login successful', res);
        this.router.navigate(['/home']);
      },
      error: (err) => {
             alert('Register failed'+ err)
        console.error('Login failed', err);
      }
    });
  }   

}