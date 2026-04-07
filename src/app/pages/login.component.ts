import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatCardModule, MatIconModule, CommonModule],
  template: `
    <div class="login-shell">
      <section class="brand-panel">
        <div class="brand-badge">Deloitte<span>Kart</span></div>
        <h1>Welcome back</h1>
        <p>Sign in to search products, browse listings, and view detailed product information</p>
        <div class="feature-list">
          <div class="feature-item">
            <mat-icon>check_circle</mat-icon>
            <span>Quickly search and find products you need</span>
          </div>
          <div class="feature-item">
            <mat-icon>check_circle</mat-icon>
            <span>Browse a wide range of products in one place</span>
          </div>
          <div class="feature-item">
            <mat-icon>check_circle</mat-icon>
            <span>View detailed product information instantly</span>
          </div>
        </div>
      </section>

      <mat-card class="login-card">
        <div class="login-top">
          <div>
            <h2>Login to your account</h2>
            <p>Checkout faster with your DeloitteKart profile.</p>
          </div>
          <div class="login-badge">Secure</div>
        </div>
        <mat-card-content>
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="fill">
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" type="email" placeholder="Enter your email">
              <mat-error *ngIf="loginForm.get('email')?.invalid && loginForm.get('email')?.touched">
                Please enter a valid email
              </mat-error>
            </mat-form-field>
            <mat-form-field appearance="fill">
              <mat-label>Password</mat-label>
              <input matInput formControlName="password" type="password" placeholder="Enter your password">
              <mat-error *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched">
                Password is required
              </mat-error>
            </mat-form-field>
            <button mat-raised-button style="background-color: #86BC25; color: white;" type="submit" [disabled]="loginForm.invalid">Login</button>
          </form>
          <p class="hint">Use udaya&#64;gmail.com / udaya12345</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styleUrls: ['./login.page.css']
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      if (this.authService.login(email, password)) {
        this.router.navigate(['/dashboard']);
      } else {
        alert('Invalid credentials');
      }
    }
  }
}