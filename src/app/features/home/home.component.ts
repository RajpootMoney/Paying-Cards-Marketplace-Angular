import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../api/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/product.model';
import { Observable } from 'rxjs';

/**
 * Enterprise Grade Practice: Container/Presentational Pattern
 * This is a container component that handles logic and data fetching.
 * In a more complex app, the product cards would be presentational components.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <main class="min-h-screen">
      <!-- Hero Section -->
      <section class="bg-primary text-white py-16">
        <div class="container mx-auto px-4 text-center">
          <h1 class="text-4xl md:text-6xl font-bold mb-6">The Ultimate Card Marketplace</h1>
          <p class="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
            Buy, sell, and trade your favorite TCG cards with collectors worldwide.
            Secure transactions and verified sellers.
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <button class="bg-secondary hover:bg-secondary-dark text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105">
              Browse Cards
            </button>
            <button class="bg-white text-primary hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition-all">
              Start Selling
            </button>
          </div>
        </div>
      </section>

      <!-- Featured Categories -->
      <section class="py-12 bg-white">
        <div class="container mx-auto px-4">
          <h2 class="text-3xl font-bold mb-8">Featured Categories</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div *ngFor="let cat of categories" class="group cursor-pointer">
              <div class="bg-gray-100 rounded-2xl p-8 text-center group-hover:bg-primary/5 transition-colors border-2 border-transparent group-hover:border-primary/20">
                <div class="text-4xl mb-4">{{cat.icon}}</div>
                <h3 class="font-bold text-lg">{{cat.name}}</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Featured Products -->
      <section class="py-16 bg-gray-50">
        <div class="container mx-auto px-4">
          <div class="flex justify-between items-end mb-8">
            <div>
              <h2 class="text-3xl font-bold">Latest Arrivals</h2>
              <p class="text-gray-600">Discover recently listed treasures from our community.</p>
            </div>
            <button class="text-primary font-semibold hover:underline">View All</button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div *ngFor="let product of (products$ | async)" class="bg-white rounded-xl shadow-sm hover:shadow-xl transition-shadow overflow-hidden group">
              <div class="relative h-64 overflow-hidden">
                <img [src]="product.imageUrl" [alt]="product.name" class="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500">
                <div class="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-primary shadow-sm border">
                  {{product.condition}}
                </div>
              </div>
              <div class="p-6">
                <p class="text-xs text-gray-500 font-medium uppercase mb-1">{{product.category}}</p>
                <h3 class="font-bold text-lg mb-2 line-clamp-1">{{product.name}}</h3>
                <div class="flex items-center justify-between mt-4">
                  <span class="text-2xl font-bold text-gray-900">\${{product.price | number:'1.2-2'}}</span>
                  <button 
                    (click)="cartService.addToCart(product)"
                    class="bg-primary hover:bg-primary-dark text-white p-2 rounded-lg transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="py-20 bg-gray-900 text-white">
        <div class="container mx-auto px-4 text-center">
          <h2 class="text-3xl md:text-5xl font-bold mb-8">Ready to sell your collection?</h2>
          <p class="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">Join thousands of sellers and get the best price for your rare cards. Simple listing process and low fees.</p>
          <button class="bg-secondary hover:bg-secondary-dark text-white font-bold py-4 px-12 rounded-full text-lg shadow-lg shadow-secondary/20 transition-all">
            Open Your Shop
          </button>
        </div>
      </section>
    </main>
  `
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);
  cartService = inject(CartService);
  
  products$!: Observable<Product[]>;
  
  categories = [
    { name: 'Magic: The Gathering', icon: '🪄' },
    { name: 'Pokémon TCG', icon: '⚡' },
    { name: 'Yu-Gi-Oh!', icon: '🃏' },
    { name: 'Sports Cards', icon: '🏀' }
  ];

  ngOnInit() {
    this.products$ = this.productService.getProducts();
  }
}

