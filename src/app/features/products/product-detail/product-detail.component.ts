import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../../api/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../core/models/product.model';

/**
 * Enterprise Grade Practice: Dynamic Routing & State Access
 * We use ActivatedRoute to get parameters from the URL.
 * We use Signals for local component state and global service state.
 */
@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mx-auto px-4 py-8" *ngIf="product(); else loading">
      <!-- Breadcrumbs -->
      <nav class="flex mb-8 text-sm text-gray-500">
        <a routerLink="/" class="hover:text-primary">Home</a>
        <span class="mx-2">/</span>
        <a routerLink="/products" class="hover:text-primary">Marketplace</a>
        <span class="mx-2">/</span>
        <span class="text-gray-900 font-medium">{{ product()?.name }}</span>
      </nav>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 rounded-3xl shadow-sm border">
        <!-- Image Gallery -->
        <div class="space-y-4">
          <div class="aspect-[3/4] bg-gray-50 rounded-2xl overflow-hidden border">
            <img [src]="product()?.imageUrl" [alt]="product()?.name" class="w-full h-full object-contain p-8">
          </div>
          <div class="grid grid-cols-4 gap-4">
            <div *ngFor="let i of [1,2,3,4]" class="aspect-square bg-gray-100 rounded-lg border cursor-pointer hover:border-primary transition-colors"></div>
          </div>
        </div>

        <!-- Product Info -->
        <div class="flex flex-col">
          <div class="mb-6">
            <span class="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full uppercase tracking-wider">
              {{ product()?.category }}
            </span>
            <h1 class="text-4xl font-extrabold text-gray-900 mt-4 mb-2">{{ product()?.name }}</h1>
            <div class="flex items-center gap-4 text-sm text-gray-500">
              <span class="flex items-center gap-1">
                <span class="w-2 h-2 rounded-full bg-green-500"></span>
                In Stock: {{ product()?.stock }}
              </span>
              <span>•</span>
              <span>Condition: <span class="font-bold text-gray-900">{{ product()?.condition }}</span></span>
            </div>
          </div>

          <div class="mb-8">
            <p class="text-4xl font-bold text-primary mb-2">\${{ product()?.price | number:'1.2-2' }}</p>
            <p class="text-gray-600 leading-relaxed">{{ product()?.description }}</p>
          </div>

          <div class="space-y-4 mt-auto">
            <div class="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300">
              <div class="text-2xl">🛡️</div>
              <div>
                <p class="text-sm font-bold">Buyer Protection</p>
                <p class="text-xs text-gray-500">Get the card you ordered or your money back.</p>
              </div>
            </div>

            <div class="flex gap-4">
              <button 
                (click)="addToCart()"
                class="flex-1 bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Add to Cart
              </button>
              <button class="px-6 py-4 border-2 border-gray-200 rounded-xl hover:border-red-500 hover:text-red-500 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Seller Info & Other Listings -->
      <div class="mt-12 bg-white rounded-3xl border p-8">
        <h2 class="text-2xl font-bold mb-6">About the Seller</h2>
        <div class="flex items-center gap-6">
          <div class="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary text-2xl font-bold">JD</div>
          <div>
            <h3 class="font-bold text-lg">John_Doe_Cards</h3>
            <div class="flex items-center gap-2 text-sm">
              <span class="text-yellow-500">★★★★★</span>
              <span class="text-gray-500">(450 sales)</span>
              <span class="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-bold uppercase">Pro Seller</span>
            </div>
          </div>
          <button class="ml-auto px-6 py-2 border rounded-lg hover:bg-gray-50 font-semibold transition-colors">Contact Seller</button>
        </div>
      </div>
    </div>

    <ng-template #loading>
      <div class="container mx-auto px-4 py-32 text-center">
        <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
        <p class="text-gray-500 font-medium">Loading card details...</p>
      </div>
    </ng-template>
  `
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  product = signal<Product | undefined>(undefined);

  ngOnInit() {
    // Enterprise Grade Practice: Handling route parameters
    const productId = this.route.snapshot.paramMap.get('id');
    if (productId) {
      this.productService.getProductById(productId).subscribe(p => {
        this.product.set(p);
      });
    }
  }

  addToCart() {
    const p = this.product();
    if (p) {
      this.cartService.addToCart(p);
    }
  }
}

