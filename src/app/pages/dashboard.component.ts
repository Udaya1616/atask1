import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { LayoutComponent } from '../components/layout.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule, LayoutComponent],
  template: `
    <app-layout>
      <div class="dashboard-container">
        <!-- Quick Categories -->
        <section class="quick-categories">
          <div class="categories-grid">
            <div class="category-item" *ngFor="let category of categories" [routerLink]="category.link">
              <div class="category-icon" [style.background-color]="category.color">
                <mat-icon>{{ category.icon }}</mat-icon>
              </div>
              <span class="category-name">{{ category.name }}</span>
            </div>
          </div>
        </section>

        <!-- Deal Sections -->
        <section class="deals-section" *ngFor="let deal of deals">
          <div class="deal-header">
            <div class="deal-title">
              <mat-icon [style.color]="deal.color">{{ deal.icon }}</mat-icon>
              <div>
                <h2>{{ deal.title }}</h2>
                <p>{{ deal.subtitle }}</p>
              </div>
            </div>
            <button mat-button class="view-all-btn">
              View All <mat-icon>arrow_forward</mat-icon>
            </button>
          </div>
          <div class="deal-products">
            <mat-card class="product-card" *ngFor="let product of deal.products" [routerLink]="'/products/' + product.id">
              <img mat-card-image [src]="product.image" [alt]="product.name">
              <mat-card-content>
                <div class="product-brand">{{ product.brand }}</div>
                <h4 class="product-name">{{ product.name }}</h4>
                <div class="product-rating">
                  <mat-icon class="star-icon">star</mat-icon>
                  <span>{{ product.rating }}</span>
                  <span class="reviews">({{ product.reviews }})</span>
                </div>
                <div class="product-price">
                  <span class="current-price">{{ product.price | currency:'INR':'symbol':'1.0-0' }}</span>
                  <span class="original-price">{{ product.originalPrice | currency:'INR':'symbol':'1.0-0' }}</span>
                  <span class="discount">{{ product.discount }}</span>
                </div>
              </mat-card-content>
            </mat-card>
          </div>
        </section>

        <!-- Electronics Deals -->
        <section class="electronics-section">
          <div class="section-header">
            <h2>Electronics Bestsellers</h2>
            <button mat-button routerLink="/products" class="view-all-btn">
              View All <mat-icon>arrow_forward</mat-icon>
            </button>
          </div>
          <div class="products-grid">
            <mat-card class="product-card" *ngFor="let product of electronicsDeals" [routerLink]="'/products/' + product.id">
              <img mat-card-image [src]="product.image" [alt]="product.name">
              <mat-card-content>
                <div class="product-brand">{{ product.brand }}</div>
                <h4 class="product-name">{{ product.name }}</h4>
                <div class="product-rating">
                  <mat-icon class="star-icon">star</mat-icon>
                  <span>{{ product.rating }}</span>
                  <span class="reviews">({{ product.reviews }})</span>
                </div>
                <div class="product-price">
                  <span class="current-price">{{ product.price | currency:'INR':'symbol':'1.0-0' }}</span>
                  <span class="original-price">{{ product.originalPrice | currency:'INR':'symbol':'1.0-0' }}</span>
                  <span class="discount">{{ product.discount }}</span>
                </div>
              </mat-card-content>
              <mat-card-actions>
                <button mat-raised-button style="background-color: #86BC25; color: white;" class="add-to-cart-btn">Add to Cart</button>
              </mat-card-actions>
            </mat-card>
          </div>
        </section>

        <!-- Bottom Banner -->
        <section class="bottom-banner">
          <mat-card class="banner-card">
            <mat-card-content>
              <div class="banner-content">
                <div class="banner-text">
                  <h3>Free Delivery on Orders Above ₹499</h3>
                  <p>Get your favorite products delivered to your doorstep</p>
                </div>
                <button mat-raised-button style="background-color: #86BC25; color: white;" class="banner-btn">
                  <mat-icon>local_shipping</mat-icon>
                  Shop Now
                </button>
              </div>
            </mat-card-content>
          </mat-card>
        </section>
      </div>
    </app-layout>
  `,
  styleUrls: ['./dashboard.page.css']
})
export class DashboardComponent {
  categories = [
    { name: 'Mobiles', icon: 'smartphone', color: '#2874f0', link: '/products?category=mobiles' },
    { name: 'Electronics', icon: 'laptop', color: '#ff9f43', link: '/products?category=electronics' },
    { name: 'Fashion', icon: 'checkroom', color: '#ee5a24', link: '/products?category=fashion' },
    { name: 'Home', icon: 'home', color: '#00cec9', link: '/products?category=home' },
    { name: 'Appliances', icon: 'kitchen', color: '#a29bfe', link: '/products?category=appliances' },
    { name: 'Beauty', icon: 'spa', color: '#fd79a8', link: '/products?category=beauty' },
    { name: 'Sports', icon: 'sports_soccer', color: '#00b894', link: '/products?category=sports' },
    { name: 'Books', icon: 'menu_book', color: '#e17055', link: '/products?category=books' }
  ];

  featuredProducts = [
    {
      id: 1,
      name: 'PTron Studio W Wireless Headphones',
      price: 1799,
      originalPrice: 3990,
      discount: '55% off',
      image: 'https://m.media-amazon.com/images/I/51tM5eJfqWL._SX679_.jpg',
      rating: 4.2,
      reviews: 15420,
      brand: 'PTron'
    },
    {
      id: 2,
      name: 'Customized School Bag - Spider Man',
      price: 1299,
      originalPrice: 1999,
      discount: '35% off',
      image: 'https://homafy.com/wp-content/uploads/2026/03/trolley-bag.jpeg',
      rating: 4.5,
      reviews: 892,
      brand: 'Homafy'
    }
  ];

  electronicsDeals = [
    {
      id: 4,
      name: 'boAt Rockerz 550 Wireless Headphones',
      price: 1799,
      originalPrice: 3990,
      discount: '55% off',
      image: 'https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Home%20Theatres%20and%20Audio%20Systems/Images/246220_0_mQCcgy5bQ.png?updatedAt=1762777211390?tr=w-360',
      rating: 4.2,
      reviews: 45210,
      brand: 'boAt'
    },
    {
      id: 6,
      name: 'Sony WH-1000XM5 Wireless Headphones',
      price: 29990,
      originalPrice: 39990,
      discount: '25% off',
      image: 'https://m.media-amazon.com/images/I/61BGLYEN-xL._SY879_.jpgg',
      rating: 4.4,
      reviews: 2156,
      brand: 'Sony'
    },
    {
      id: 8,
      name: 'JBL T600BTNC Wireless Headphones',
      price: 3999,
      originalPrice: 5999,
      discount: '33% off',
      image: 'https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Headphones%20and%20Earphones/Images/273057_0_oFZOBhmlR.png?updatedAt=1767798616007?tr=w-360',
      rating: 4.1,
      reviews: 3821,
      brand: 'JBL'
    },
    {
      id: 3,
      name: 'Customized School Bag - Avengers',
      price: 1499,
      originalPrice: 2299,
      discount: '35% off',
      image: 'https://m.media-amazon.com/images/I/71g1N3pOoSL._AC_UY1100_.jpg',
      rating: 4.6,
      reviews: 1247,
      brand: 'Homafy'
    }
  ];

  deals = [
    {
      title: 'No Cost EMI',
      subtitle: 'Ditch the extra interest!',
      icon: 'credit_card',
      color: '#2874f0',
      products: this.featuredProducts
    },
    {
      title: 'Exchange Offers',
      subtitle: 'Get up to ₹5000 off',
      icon: 'swap_horiz',
      color: '#00b894',
      products: this.electronicsDeals.slice(0, 2)
    }
  ];
}