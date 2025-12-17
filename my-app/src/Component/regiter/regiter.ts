import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../Service/auth';
import { User } from '../../Type/User';
import { InputComponent } from '../../UI/Input';

@Component({
  selector: 'app-regiter',
  imports: [InputComponent, ReactiveFormsModule, RouterLink],
  templateUrl: './regiter.html',
  styleUrl: './regiter.css',
})
export class Regiter {
  constructor(private authService: Auth, private router: Router) {}

  form = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', [Validators.required]),
  }, { validators: this.passwordMatchValidator })

  passwordMatchValidator(group: FormGroup) {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    if (password && confirmPassword && password !== confirmPassword) {
      group.get('confirmPassword')?.setErrors({ mismatch: true });
      return { mismatch: true };
    } else {
      const errors = group.get('confirmPassword')?.errors;
      if (errors) {
        delete errors['mismatch'];
        if (Object.keys(errors).length === 0) {
          group.get('confirmPassword')?.setErrors(null);
        }
      }
    }
    return null;
  }

  Register = () => {
    if (this.form.invalid) return;
    const formValue = this.form.value;
    this.authService.Register({
      userName: formValue.username || '',
      password: formValue.password || ''
    }).subscribe({
      next: () => {
        console.log('Register successful');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert('Register failed'+ err)
        console.error('Register failed', err);
      }
    });
  }
}