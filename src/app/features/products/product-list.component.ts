import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../api/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/product.model';
import { FormsModule } from '@angular/forms';

import { RouterLink } from '@angular/router';

/**
 * Enterprise Grade Practice: Signals for State Management
 * Angular Signals provide a reactive way to manage state within a component.
 * It's more efficient than traditional change detection for complex UI logic.
 */
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col md:flex-row gap-8">
        
        <!-- Sidebar Filters -->
        <aside class="w-full md:w-64 space-y-8">
          <div>
            <h3 class="font-bold text-lg mb-4">Filters</h3>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Search</label>
                <input 
                  type="text" 
                  [ngModel]="searchQuery()" 
                  (ngModelChange)="searchQuery.set($event)"
                  placeholder="Card name..." 
                  class="w-full border rounded-lg px-3 py-2"
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select 
                  [ngModel]="selectedCategory()" 
                  (ngModelChange)="selectedCategory.set($event)"
                  class="w-full border rounded-lg px-3 py-2"
                >
                  <option value="">All Categories</option>
                  <option *ngFor="let cat of categories" [value]="cat">{{cat}}</option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Price Range</label>
                <div class="flex items-center gap-2">
                  <input type="number" placeholder="Min" class="w-full border rounded-lg px-2 py-1 text-sm">
                  <span>-</span>
                  <input type="number" placeholder="Max" class="w-full border rounded-lg px-2 py-1 text-sm">
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 class="font-bold text-lg mb-4">Condition</h3>
            <div class="space-y-2">
              <label *ngFor="let cond of conditions" class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" class="rounded text-primary">
                <span class="text-sm text-gray-600">{{cond}}</span>
              </label>
            </div>
          </div>
        </aside>

        <!-- Product Grid -->
        <div class="flex-1">
          <div class="flex justify-between items-center mb-6">
            <p class="text-gray-600">{{filteredProducts().length}} items found</p>
            <div class="flex items-center gap-2">
              <span class="text-sm text-gray-500">Sort by:</span>
              <select class="border rounded-lg px-2 py-1 text-sm">
                <option>Newest First</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div *ngFor="let product of filteredProducts()" class="bg-white border rounded-xl overflow-hidden hover:shadow-md transition-shadow group">
              <div class="aspect-[3/4] bg-gray-50 relative cursor-pointer" [routerLink]="['/products', product.id]">
                <img [src]="product.imageUrl" [alt]="product.name" class="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform">
                <button class="absolute top-2 right-2 p-2 bg-white/80 rounded-full shadow-sm hover:bg-white text-gray-400 hover:text-red-500 transition-colors" (click)="$event.stopPropagation()">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
              <div class="p-4">
                <div class="flex justify-between items-start mb-1">
                  <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 uppercase">{{product.category}}</span>
                  <span class="text-xs font-semibold text-gray-500">{{product.condition}}</span>
                </div>
                <h3 [routerLink]="['/products', product.id]" class="font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors cursor-pointer">{{product.name}}</h3>
                <p class="text-lg font-bold text-gray-900">\${{product.price | number:'1.2-2'}}</p>
                
                <div class="mt-4 flex gap-2">
                  <button 
                    (click)="cartService.addToCart(product)"
                    class="flex-1 bg-primary text-white py-2 rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors"
                  >
                    Add to Cart
                  </button>
                  <button [routerLink]="['/products', product.id]" class="px-3 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div *ngIf="filteredProducts().length === 0" class="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed">
            <div class="text-6xl mb-4">🔍</div>
            <h3 class="text-xl font-bold mb-2">No cards found</h3>
            <p class="text-gray-500">Try adjusting your filters or search terms.</p>
            <button (click)="resetFilters()" class="mt-6 text-primary font-semibold hover:underline">Clear all filters</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  cartService = inject(CartService);

  // Signals for reactive state management
  products = signal<Product[]>([]);
  searchQuery = signal<string>('');
  selectedCategory = signal<string>('');

  // Computed signal for derived state (filtering)
  filteredProducts = computed(() => {
    const query = this.searchQuery().toLowerCase();
    const category = this.selectedCategory();
    
    return this.products().filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query);
      const matchesCategory = category === '' || p.category === category;
      return matchesSearch && matchesCategory;
    });
  });

  categories = ['Magic: The Gathering', 'Pokemon', 'Yu-Gi-Oh!', 'Sports Cards'];
  conditions = ['Mint', 'Near Mint', 'Lightly Played', 'Moderately Played', 'Heavily Played', 'Damaged'];

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      this.products.set(data);
    });
  }

  resetFilters() {
    this.searchQuery.set('');
    this.selectedCategory.set('');
  }
}

