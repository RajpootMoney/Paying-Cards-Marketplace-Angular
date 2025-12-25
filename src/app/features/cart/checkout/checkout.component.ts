import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../../../core/services/cart.service';
import { Router } from '@angular/router';

/**
 * Enterprise Grade Practice: Stepper-like UI without heavy libraries
 * Managing multi-step checkout with component state and reactive forms.
 */
@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container mx-auto px-4 py-12">
      <div class="max-w-5xl mx-auto">
        <h1 class="text-3xl font-bold mb-8 text-center">Checkout</h1>

        <!-- Progress Stepper -->
        <div class="flex items-center justify-center mb-12">
          <div *ngFor="let step of [1, 2, 3]; let last = last" class="flex items-center">
            <div 
              class="w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors"
              [class.bg-primary]="currentStep() >= step"
              [class.text-white]="currentStep() >= step"
              [class.bg-gray-200]="currentStep() < step"
              [class.text-gray-500]="currentStep() < step"
            >
              {{ step }}
            </div>
            <div *ngIf="!last" class="w-20 h-1 bg-gray-200 mx-2" [class.bg-primary]="currentStep() > step"></div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <!-- Form Steps -->
          <div class="lg:col-span-2">
            <form [formGroup]="checkoutForm" (ngSubmit)="nextStep()">
              <!-- Step 1: Shipping -->
              <div *ngIf="currentStep() === 1" class="space-y-6">
                <h2 class="text-2xl font-bold mb-4">Shipping Address</h2>
                <div class="grid grid-cols-2 gap-4">
                  <div class="col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input type="text" formControlName="fullName" class="w-full p-3 border rounded-xl focus:ring-2 focus:ring-primary/20">
                  </div>
                  <div class="col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <input type="text" formControlName="address" class="w-full p-3 border rounded-xl focus:ring-2 focus:ring-primary/20">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">City</label>
                    <input type="text" formControlName="city" class="w-full p-3 border rounded-xl focus:ring-2 focus:ring-primary/20">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                    <input type="text" formControlName="zipCode" class="w-full p-3 border rounded-xl focus:ring-2 focus:ring-primary/20">
                  </div>
                </div>
              </div>

              <!-- Step 2: Payment -->
              <div *ngIf="currentStep() === 2" class="space-y-6">
                <h2 class="text-2xl font-bold mb-4">Payment Method</h2>
                <div class="bg-gray-50 p-6 rounded-2xl border-2 border-primary/20 space-y-4">
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-8 bg-gray-200 rounded"></div>
                    <span class="font-bold">Credit / Debit Card</span>
                    <span class="ml-auto text-primary text-2xl font-bold">Stripe</span>
                  </div>
                  <p class="text-sm text-gray-500 italic">This is a mock payment integration for demonstration.</p>
                </div>
              </div>

              <!-- Step 3: Review -->
              <div *ngIf="currentStep() === 3" class="space-y-6">
                <h2 class="text-2xl font-bold mb-4">Final Review</h2>
                <div class="bg-gray-50 p-6 rounded-2xl space-y-4">
                  <div>
                    <p class="text-sm font-bold text-gray-500 uppercase">Deliver to:</p>
                    <p class="font-medium">{{ checkoutForm.value.fullName }}</p>
                    <p class="text-gray-600">{{ checkoutForm.value.address }}, {{ checkoutForm.value.city }}</p>
                  </div>
                  <div class="pt-4 border-t">
                    <p class="text-sm font-bold text-gray-500 uppercase">Payment:</p>
                    <p class="font-medium">Card ending in **** 4242</p>
                  </div>
                </div>
              </div>

              <div class="mt-12 flex justify-between">
                <button 
                  type="button" 
                  *ngIf="currentStep() > 1" 
                  (click)="prevStep()"
                  class="px-8 py-3 font-bold text-gray-600 hover:text-gray-900"
                >
                  Back
                </button>
                <button 
                  type="submit" 
                  [disabled]="checkoutForm.invalid"
                  class="ml-auto px-12 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-all disabled:opacity-50"
                >
                  {{ currentStep() === 3 ? 'Complete Order' : 'Next Step' }}
                </button>
              </div>
            </form>
          </div>

          <!-- Order Summary Sidebar -->
          <div class="lg:col-span-1">
            <div class="bg-white p-6 rounded-3xl border sticky top-24">
              <h3 class="text-xl font-bold mb-6">Order Summary</h3>
              <div class="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                <div *ngFor="let item of cartService.items()" class="flex justify-between text-sm">
                  <span class="text-gray-600">{{item.quantity}}x {{item.product.name}}</span>
                  <span class="font-bold">\${{item.product.price * item.quantity | number:'1.2-2'}}</span>
                </div>
              </div>
              <div class="pt-4 border-t space-y-2 mb-6 text-sm text-gray-600">
                <div class="flex justify-between">
                  <span>Subtotal</span>
                  <span>\${{cartService.totalPrice() | number:'1.2-2'}}</span>
                </div>
                <div class="flex justify-between">
                  <span>Shipping</span>
                  <span class="text-green-600">Free</span>
                </div>
                <div class="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t">
                  <span>Total</span>
                  <span class="text-primary">\${{cartService.totalPrice() | number:'1.2-2'}}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CheckoutComponent {
  private fb = inject(FormBuilder);
  cartService = inject(CartService);
  private router = inject(Router);

  currentStep = signal(1);

  checkoutForm = this.fb.group({
    fullName: ['', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
    zipCode: ['', Validators.required],
    paymentMethod: ['card', Validators.required]
  });

  nextStep() {
    if (this.currentStep() < 3) {
      this.currentStep.update(s => s + 1);
    } else {
      // Final submission logic
      alert('Order placed successfully!');
      this.cartService.clearCart();
      this.router.navigate(['/']);
    }
  }

  prevStep() {
    if (this.currentStep() > 1) {
      this.currentStep.update(s => s - 1);
    }
  }
}

