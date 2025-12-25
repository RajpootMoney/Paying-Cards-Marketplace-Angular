import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../api/services/product.service';
import { AuthService } from '../../core/services/auth.service';

/**
 * Enterprise Grade Practice: Protected Feature Modules
 * The Seller Dashboard would be protected by a guard.
 * It uses domain-specific services to manage its own listings.
 */
@Component({
  selector: 'app-seller-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50 pb-12">
      <!-- Dashboard Header -->
      <div class="bg-white border-b py-8 mb-8">
        <div class="container mx-auto px-4">
          <div class="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 class="text-3xl font-bold text-gray-900">Seller Dashboard</h1>
              <p class="text-gray-500">Welcome back, {{ authService.user()?.name }}</p>
            </div>
            <button class="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
              List New Card
            </button>
          </div>
        </div>
      </div>

      <div class="container mx-auto px-4">
        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div *ngFor="let stat of stats" class="bg-white p-6 rounded-2xl border shadow-sm">
            <p class="text-sm font-bold text-gray-500 uppercase mb-2">{{ stat.label }}</p>
            <p class="text-3xl font-bold text-gray-900">{{ stat.value }}</p>
            <p class="text-xs mt-2" [class.text-green-600]="stat.positive" [class.text-gray-400]="!stat.positive">
              {{ stat.trend }} vs last month
            </p>
          </div>
        </div>

        <!-- Recent Listings Table -->
        <div class="bg-white rounded-3xl border shadow-sm overflow-hidden">
          <div class="p-6 border-b flex justify-between items-center">
            <h2 class="text-xl font-bold">Your Active Listings</h2>
            <div class="flex gap-2">
              <input type="text" placeholder="Search your cards..." class="text-sm border rounded-lg px-4 py-2 w-64">
              <select class="text-sm border rounded-lg px-4 py-2">
                <option>All Sets</option>
              </select>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left">
              <thead class="bg-gray-50 text-gray-500 uppercase text-xs font-bold">
                <tr>
                  <th class="px-6 py-4">Card</th>
                  <th class="px-6 py-4">Set / Category</th>
                  <th class="px-6 py-4">Price</th>
                  <th class="px-6 py-4">Stock</th>
                  <th class="px-6 py-4">Status</th>
                  <th class="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                <tr *ngFor="let product of (products$ | async)" class="hover:bg-gray-50 transition-colors">
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 bg-gray-100 rounded border p-1">
                        <img [src]="product.imageUrl" class="w-full h-full object-contain">
                      </div>
                      <span class="font-bold text-gray-900">{{ product.name }}</span>
                    </div>
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-600">{{ product.category }}</td>
                  <td class="px-6 py-4 font-bold text-gray-900">\${{ product.price }}</td>
                  <td class="px-6 py-4 text-sm">{{ product.stock }}</td>
                  <td class="px-6 py-4">
                    <span class="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase tracking-wider">
                      Active
                    </span>
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex gap-2">
                      <button class="p-2 hover:bg-gray-200 rounded-lg text-gray-500 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button class="p-2 hover:bg-red-50 rounded-lg text-gray-500 hover:text-red-500 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div class="p-6 bg-gray-50 border-t text-center">
            <button class="text-primary font-bold hover:underline">View All Listing History</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SellerDashboardComponent {
  productService = inject(ProductService);
  authService = inject(AuthService);

  products$ = this.productService.getProducts();

  stats = [
    { label: 'Total Revenue', value: '$12,450.00', trend: '+15%', positive: true },
    { label: 'Active Listings', value: '84', trend: '+4', positive: true },
    { label: 'Items Sold', value: '1,240', trend: '+124', positive: true },
    { label: 'Seller Rating', value: '4.95', trend: 'Stable', positive: false },
  ];
}

