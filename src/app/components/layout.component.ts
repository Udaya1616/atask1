import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [FormsModule, MatSidenavModule, MatListModule, MatIconModule, MatButtonModule, MatToolbarModule, MatDividerModule, MatFormFieldModule, MatInputModule, RouterModule],
  template: `
    <mat-sidenav-container class="sidenav-container">
      <mat-sidenav mode="side" opened class="sidenav">
        <div class="sidenav-header">
          <div class="brand-logo">
            <span class="deloiitekart-text">Dkart</span>
          </div>
          <div class="brand-info">
            <span class="brand-name">DeloitteKart</span>
            <span class="brand-tagline">Search Gold</span>
          </div>
        </div>
        <mat-nav-list class="nav-list">
          <a mat-list-item routerLink="/dashboard" routerLinkActive="active">
            <mat-icon>dashboard</mat-icon>
            <span>Dashboard</span>
          </a>
          <a mat-list-item routerLink="/products" routerLinkActive="active">
            <mat-icon>shopping_cart</mat-icon>
            <span>Products</span>
          </a>
          <a mat-list-item routerLink="/search" routerLinkActive="active">
            <mat-icon>search</mat-icon>
            <span>Search</span>
          </a>
          <mat-divider></mat-divider>
          <a mat-list-item (click)="logout()">
            <mat-icon>logout</mat-icon>
            <span>Logout</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>
      <mat-sidenav-content class="content">
        <mat-toolbar class="top-toolbar">
          <span class="spacer"></span>
          <div class="top-search">
            <mat-form-field appearance="outline" class="search-field">
              <mat-icon matPrefix>search</mat-icon>
              <input matInput placeholder="Search products, brands..." [(ngModel)]="searchQuery" (keydown.enter)="search()">
            </mat-form-field>
            <button mat-raised-button color="accent" (click)="search()">Search</button>
          </div>
        </mat-toolbar>
        <div class="page-content">
          <ng-content></ng-content>
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .sidenav-container {
      height: 100vh;
    }
    .sidenav {
      width: 280px;
      background: #ffffff;
      border-right: 1px solid #f1f3f4;
      box-shadow: 2px 0 8px rgba(0, 0, 0, 0.08);
    }
    .sidenav-header {
      height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #000000 0%, #345a22 100%);
      color: #ffffff;
      padding: 16px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .brand-logo {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: #86BC25;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 12px;
      backdrop-filter: blur(10px);
      position: relative;
      overflow: hidden;
    }
    .brand-logo::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent);
      transform: rotate(45deg);
      transition: all 0.5s ease;
    }
    .deloiitekart-text {
      color: white;
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.5px;
      text-transform: lowercase;
      z-index: 1;
      position: relative;
    }
    .brand-info {
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }
    .brand-name {
      font-size: 1.2em;
      font-weight: 700;
      letter-spacing: 0.5px;
    }
    .brand-tagline {
      font-size: 0.85em;
      opacity: 0.9;
      font-weight: 400;
    }
    .nav-list {
      padding: 24px 16px;
    }
    mat-list-item {
      height: 56px;
      margin: 8px 0;
      border-radius: 12px;
      padding: 0 16px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;
    }
    mat-list-item::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      width: 4px;
      background: #86BC25;
      transform: scaleY(0);
      transition: transform 0.3s ease;
      border-radius: 0 4px 4px 0;
    }
    mat-list-item:hover {
      background: linear-gradient(135deg, rgba(40, 116, 240, 0.08) 0%, rgba(26, 115, 232, 0.08) 100%);
      transform: translateX(4px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    mat-list-item.active {
      background: linear-gradient(135deg, #2874f0 0%, #1a73e8 100%);
      color: #ffffff;
      transform: translateX(4px);
      box-shadow: 0 4px 16px rgba(40, 116, 240, 0.3);
    }
    mat-list-item.active::before {
      transform: scaleY(1);
    }
    mat-list-item mat-icon {
      margin-right: 16px;
      font-size: 24px;
      width: 24px;
      height: 24px;
    }
    mat-list-item span {
      font-weight: 500;
      font-size: 15px;
      letter-spacing: 0.2px;
    }
    mat-divider {
      margin: 16px 0;
      border-top-color: #e8eaed;
    }
    .content {
      display: flex;
      flex-direction: column;
      height: 100vh;
    }
    .top-toolbar {
      background: #ffffff;
      border-bottom: 1px solid #f0f0f0;
      min-height: 64px;
      padding: 0 24px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
    }
    .spacer {
      flex: 1 1 auto;
    }
    .top-search {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 320px;
      flex: 1 1 400px;
      max-width: 600px;
    }
    .search-field {
      width: 100%;
      background: #f0f0f0;
      border-radius: 6px;
      transition: all 0.3s ease;
      border: 1px solid transparent;
    }
    .search-field:hover {
      background: #e8e8e8;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    .search-field.mat-focused {
      background: #ffffff;
      box-shadow: 0 4px 12px rgba(40, 116, 240, 0.2);
      border-color: #2874f0;
    }
    .search-field .mat-form-field-flex {
      border-radius: 6px;
    }
    .search-field input {
      padding: 12px 16px;
      font-size: 14px;
      color: #333;
    }
    .search-field input::placeholder {
      color: #666;
    }
    .page-content {
      flex: 1;
      padding: 24px;
      background: #fafbfc;
      overflow-y: auto;
    }
    @media (max-width: 768px) {
      .sidenav {
        width: 240px;
      }
      .content {
        padding: 16px;
      }
      .top-search {
        min-width: 280px;
      }
    }
  `]
})
export class LayoutComponent {
  searchQuery = '';

  constructor(private authService: AuthService, private router: Router) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  search() {
    if (this.searchQuery?.trim()) {
      this.router.navigate(['/search'], { queryParams: { q: this.searchQuery.trim() } });
    } else {
      this.router.navigate(['/search']);
    }
  }
}