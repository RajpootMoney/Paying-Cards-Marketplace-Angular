import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';

/**
 * Enterprise Grade Practice: Dynamic Header Logic
 * We use the AuthService to conditionally show Login or User Profile.
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="bg-white shadow-md sticky top-0 z-50">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        <!-- Logo -->
        <a routerLink="/" class="text-2xl font-bold text-primary flex items-center gap-2">
          <span class="bg-primary text-white p-1 rounded">CM</span>
          <span>CardsMarketplace</span>
        </a>

        <!-- Search Bar (Placeholder) -->
        <div class="hidden md:flex flex-1 max-w-md mx-8">
          <div class="relative w-full">
            <input 
              type="text" 
              placeholder="Search for cards, sets, or players..." 
              class="w-full pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <div class="absolute left-3 top-2.5 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Navigation -->
        <nav class="flex items-center gap-6">
          <a routerLink="/products" routerLinkActive="text-primary font-semibold" class="text-gray-600 hover:text-primary transition-colors">Marketplace</a>
          <a *ngIf="authService.isSeller()" routerLink="/seller/dashboard" class="text-gray-600 hover:text-primary transition-colors">Dashboard</a>
          <a *ngIf="!authService.isSeller()" routerLink="/auth/register" class="text-gray-600 hover:text-primary transition-colors">Sell</a>
          
          <!-- Cart Icon -->
          <a routerLink="/cart" class="relative text-gray-600 hover:text-primary transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span *ngIf="cartService.totalCount() > 0" class="absolute -top-2 -right-2 bg-secondary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-bounce">
              {{ cartService.totalCount() }}
            </span>
          </a>

          <!-- User Profile / Login -->
          <div class="flex items-center gap-4">
            <ng-container *ngIf="authService.isAuthenticated(); else loginBtn">
              <div class="relative group">
                <button class="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors">
                  <div class="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                    {{ authService.user()?.name?.[0] }}
                  </div>
                  <span class="hidden sm:inline text-sm font-medium">{{ authService.user()?.name }}</span>
                </button>
                <!-- Dropdown -->
                <div class="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <div class="p-2">
                    <a routerLink="/profile" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">My Profile</a>
                    <a *ngIf="authService.isSeller()" routerLink="/seller/dashboard" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">Seller Dashboard</a>
                    <button (click)="logout()" class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg">Logout</button>
                  </div>
                </div>
              </div>
            </ng-container>
            
            <ng-template #loginBtn>
              <a routerLink="/auth/login" class="bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-primary-dark transition-colors">
                Login
              </a>
            </ng-template>
          </div>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HeaderComponent {
  cartService = inject(CartService);
  authService = inject(AuthService);
  private router = inject(Router);

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}

