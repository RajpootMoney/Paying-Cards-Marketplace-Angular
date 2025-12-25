import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../core/services/cart.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-8">Your Shopping Cart</h1>

      <div *ngIf="cartService.items().length > 0; else emptyCart" class="flex flex-col lg:flex-row gap-8">
        <!-- Cart Items List -->
        <div class="flex-1 space-y-4">
          <div *ngFor="let item of cartService.items()" class="bg-white p-4 rounded-xl border flex gap-4 items-center">
            <div class="w-20 h-20 bg-gray-50 rounded overflow-hidden">
              <img [src]="item.product.imageUrl" [alt]="item.product.name" class="w-full h-full object-contain p-2">
            </div>
            <div class="flex-1">
              <h3 class="font-bold text-gray-900">{{item.product.name}}</h3>
              <p class="text-sm text-gray-500">{{item.product.category}} - {{item.product.condition}}</p>
            </div>
            <div class="flex items-center gap-4">
              <div class="flex items-center border rounded-lg">
                <button (click)="updateQuantity(item.product.id, -1)" class="px-3 py-1 hover:bg-gray-100">-</button>
                <span class="px-3 py-1 font-bold">{{item.quantity}}</span>
                <button (click)="updateQuantity(item.product.id, 1)" class="px-3 py-1 hover:bg-gray-100">+</button>
              </div>
              <p class="font-bold w-24 text-right">\${{ (item.product.price * item.quantity) | number:'1.2-2' }}</p>
              <button (click)="cartService.removeFromCart(item.product.id)" class="text-red-500 hover:text-red-700 p-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="w-full lg:w-96">
          <div class="bg-white p-6 rounded-xl border sticky top-24">
            <h2 class="text-xl font-bold mb-6">Order Summary</h2>
            <div class="space-y-4 mb-6">
              <div class="flex justify-between text-gray-600">
                <span>Subtotal ({{cartService.totalCount()}} items)</span>
                <span>\${{cartService.totalPrice() | number:'1.2-2'}}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span class="text-green-600 font-medium">Free</span>
              </div>
              <div class="pt-4 border-t flex justify-between font-bold text-xl">
                <span>Total</span>
                <span class="text-primary">\${{cartService.totalPrice() | number:'1.2-2'}}</span>
              </div>
            </div>
            <button class="w-full bg-secondary hover:bg-secondary-dark text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-secondary/20">
              Proceed to Checkout
            </button>
            <p class="text-center text-xs text-gray-500 mt-4 italic">Secure checkout powered by Stripe</p>
          </div>
        </div>
      </div>

      <ng-template #emptyCart>
        <div class="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed">
          <div class="text-8xl mb-6">🛒</div>
          <h2 class="text-2xl font-bold mb-2">Your cart is empty</h2>
          <p class="text-gray-500 mb-8">Looks like you haven't added any cards yet.</p>
          <a routerLink="/products" class="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-dark transition-colors">
            Start Shopping
          </a>
        </div>
      </ng-template>
    </div>
  `
})
export class CartComponent {
  cartService = inject(CartService);

  updateQuantity(productId: string, delta: number) {
    // Logic to update quantity could be added to CartService
    // For now we'll just show the concept
  }
}

