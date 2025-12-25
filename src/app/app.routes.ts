import { Routes } from '@angular/router';
import { authGuard, sellerGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    title: 'Home - Cards Marketplace'
  },
  {
    path: 'products',
    loadComponent: () => import('./features/products/product-list.component').then(m => m.ProductListComponent),
    title: 'Marketplace - Cards Marketplace'
  },
  {
    path: 'products/:id',
    loadComponent: () => import('./features/products/product-detail/product-detail.component').then(m => m.ProductDetailComponent),
    title: 'Card Details - Cards Marketplace'
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent),
    title: 'Your Cart - Cards Marketplace'
  },
  {
    path: 'checkout',
    canActivate: [authGuard],
    loadComponent: () => import('./features/cart/checkout/checkout.component').then(m => m.CheckoutComponent),
    title: 'Checkout - Cards Marketplace'
  },
  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent),
    title: 'Login - Cards Marketplace'
  },
  {
    path: 'auth/register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent),
    title: 'Join Us - Cards Marketplace'
  },
  {
    path: 'seller/dashboard',
    canActivate: [authGuard, sellerGuard],
    loadComponent: () => import('./features/seller/seller-dashboard.component').then(m => m.SellerDashboardComponent),
    title: 'Seller Dashboard - Cards Marketplace'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
