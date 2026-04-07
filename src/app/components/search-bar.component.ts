import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatIconModule],
  template: `
    <mat-form-field appearance="outline" class="search-field">
      <mat-label>Search Products</mat-label>
      <input matInput [(ngModel)]="query" (input)="onSearch()">
      <mat-icon matSuffix fontcol>search</mat-icon>
    </mat-form-field>
  `,
  styles: [`
    .search-field { width: 100%; max-width: 400px; }
  `]
})
export class SearchBarComponent {
  @Output() search = new EventEmitter<string>();
  query = '';

  onSearch() {
    this.search.emit(this.query);
  }
}