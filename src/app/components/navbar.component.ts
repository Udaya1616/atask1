import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, MatToolbarModule, MatButtonModule],
  template: `
    <mat-toolbar style="background-color: #86BC25; color: white;">
      <button mat-button routerLink="/dashboard" class="logo-button">
        My App
      </button>
      <span class="spacer"></span>
      <button mat-button routerLink="/dashboard">Dashboard</button>
      <button mat-button routerLink="/products">Products</button>
      <button mat-button routerLink="/search">Search</button>
      <button mat-button (click)="logout()"> Logout</button>
    </mat-toolbar>
  `,
  styles: [`
    .spacer { flex: 1 1 auto; }
    button { margin: 0 12px; font-size: 1rem; }
    span:first-child { margin-right: 30px; font-weight: 600; font-size: 1.2rem; }
  `]
})
export class NavbarComponent {
  constructor(private authService: AuthService, private router: Router) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}