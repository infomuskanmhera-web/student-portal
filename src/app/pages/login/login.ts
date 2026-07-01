import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private fb = inject(FormBuilder);
  private sessionKey = 'studentLogin';

  loginDone = false;
  loginError = '';

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|in|org|net|edu)$/)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  loginUser(): void {
    this.loginDone = false;
    this.loginError = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.loginError = 'Please enter a correct email and password.';
      return;
    }

    const email = (this.loginForm.value.email || '').toLowerCase();

    const loginData = {
      email,
      loginTime: new Date().toLocaleString(),
    };

    sessionStorage.setItem(this.sessionKey, JSON.stringify(loginData));
    this.loginDone = true;
  }
}
