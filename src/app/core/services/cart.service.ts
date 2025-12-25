import { Injectable, signal, computed } from '@angular/core';
import { CartItem, Product } from '../models/product.model';

/**
 * Enterprise Grade Practice: Global State Management with Signals
 * For many applications, Angular Signals can replace complex state management
 * libraries like NgRx. This service provides a simple way to manage the cart state globally.
 */
@Injectable({
  providedIn: 'root'
})
export class CartService {
  // Private signal for the cart items
  private cartItems = signal<CartItem[]>([]);

  // Public computed signals for derived state
  items = this.cartItems.asReadonly();
  
  totalCount = computed(() => 
    this.cartItems().reduce((acc, item) => acc + item.quantity, 0)
  );

  totalPrice = computed(() => 
    this.cartItems().reduce((acc, item) => acc + (item.product.price * item.quantity), 0)
  );

  addToCart(product: Product) {
    const currentItems = this.cartItems();
    const existingItem = currentItems.find(item => item.product.id === product.id);

    if (existingItem) {
      this.cartItems.update(items => items.map(item => 
        item.product.id === product.id 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
    } else {
      this.cartItems.update(items => [...items, { product, quantity: 1 }]);
    }
  }

  removeFromCart(productId: string) {
    this.cartItems.update(items => items.filter(item => item.product.id !== productId));
  }

  clearCart() {
    this.cartItems.set([]);
  }
}

