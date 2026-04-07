import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { LayoutComponent } from '../components/layout.component';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, LayoutComponent],
  template: `
    <app-layout>
      <div class="product-list-container">
        <div class="page-header">
          <h1>Our Products</h1>
          <p class="subtitle">Discover amazing products at great prices</p>
        </div>

        <div class="product-grid">
          <mat-card *ngFor="let product of products" class="product-card" routerLink="/products/{{ product.id }}">
            <div class="product-image-container">
              <img mat-card-image [src]="product.image" [alt]="product.name">
            </div>
            <mat-card-content>
              <h3 class="product-title">{{ product.name }}</h3>
              <p class="product-description">{{ product.description }}</p>
              <div class="product-price">
                <span class="price">{{ product.price | currency:'INR':'symbol':'1.0-0' }}</span>
              </div>
            </mat-card-content>
            <mat-card-actions>
              <button mat-raised-button style="background-color: #86BC25; color: white;">View Details</button>
            </mat-card-actions>
          </mat-card>
        </div>
      </div>
    </app-layout>
  `,
  styleUrls: ['./product-list.page.css']
})
export class ProductListComponent {
  products: Product[] = [];

  constructor(private productService: ProductService) {
    this.products = this.productService.getProducts();
  }
}