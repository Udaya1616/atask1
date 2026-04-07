import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { LayoutComponent } from '../components/layout.component';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatIconModule, LayoutComponent],
  template: `
    <app-layout>
      <div class="product-details-container" *ngIf="product">
        <div class="back-button-section">
          <button mat-icon-button (click)="goBack()" class="back-btn" title="Go back">
            <mat-icon>arrow_back</mat-icon>
          </button>
          <span class="back-label">Back</span>
        </div>
        <div class="product-main">
          <div class="product-image-section">
            <img [src]="product.image" [alt]="product.name" class="main-image">
          </div>

          <div class="product-info-section">
            <h1 class="product-title">{{ product.name }}</h1>
            <div class="product-price-section">
              <span class="current-price">{{ product.price | currency:'INR':'symbol':'1.0-0' }}</span>
            </div>

            <div class="product-description">
              <h3>Description</h3>
              <p>{{ product.description }}</p>
            </div>

            <div class="product-meta">
              <div class="meta-item">
                <span class="label">Product ID:</span>
                <span class="value">{{ product.id }}</span>
              </div>
            </div>

            <div class="action-buttons">
              <button mat-raised-button style="background-color: #86BC25; color: white;" class="add-to-cart-btn">
                <mat-icon>add_shopping_cart</mat-icon>
                Add to Cart
              </button>
              <button mat-stroked-button style="color: #86BC25; border-color: #86BC25;" class="buy-now-btn">
                <mat-icon>flash_on</mat-icon>
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      <mat-card *ngIf="!product" class="not-found-card">
        <mat-card-content>
          <h3>Product Not Found</h3>
          <p>The product you're looking for doesn't exist.</p>
          <button mat-raised-button color="accent" routerLink="/products">View All Products</button>
        </mat-card-content>
      </mat-card>
    </app-layout>
  `,
  styleUrls: ['./product-details.page.css']
})
export class ProductDetailsComponent implements OnInit {
  product: Product | undefined;

  constructor(private route: ActivatedRoute, private productService: ProductService, private location: Location) {}

  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.product = this.productService.getProductById(id);
  }

  goBack() {
    this.location.back();
  }
}