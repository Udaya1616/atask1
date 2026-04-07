import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { LayoutComponent } from '../components/layout.component';
import { SearchBarComponent } from '../components/search-bar.component';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, LayoutComponent, SearchBarComponent],
  template: `
    <app-layout>
      <div class="search-container">
        <h2>Search Products</h2>
        <app-search-bar (search)="onSearch($event)"></app-search-bar>
        <div class="results" *ngIf="filteredProducts.length > 0">
          <div class="product-grid">
            <mat-card *ngFor="let product of filteredProducts" class="product-card">
              <img mat-card-image [src]="product.image" [alt]="product.name">
              <mat-card-header>
                <mat-card-title>{{ product.name }}</mat-card-title>
                <mat-card-subtitle>{{ product.price | currency:'₹':'symbol':'1.0-0' }}</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <p>{{ product.description }}</p>
              </mat-card-content>
              <mat-card-actions>
                <button mat-raised-button style="background-color: #86BC25; color: white;" routerLink="/products/{{ product.id }}">View Details</button>
              </mat-card-actions>
            </mat-card>
          </div>
        </div>
        <div *ngIf="filteredProducts.length === 0 && query" class="no-results">
          <mat-card class="no-results-card">
            <mat-card-content>
              <h3>No Results Found</h3>
              <p>No products match your search for "<strong>{{ query }}</strong>". Try a different search term.</p>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </app-layout>
  `,
  styleUrls: ['./search.page.css']
})
export class SearchComponent implements OnInit {
  filteredProducts: Product[] = [];
  query = '';
  private searchSubject = new Subject<string>();

  constructor(private productService: ProductService, private route: ActivatedRoute) {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(query => {
      this.query = query;
      this.filteredProducts = this.productService.searchProducts(query);
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const q = params['q'] || '';
      if (q.trim()) {
        this.onSearch(q.trim());
      }
    });
  }

  onSearch(query: string) {
    this.searchSubject.next(query);
  }
}