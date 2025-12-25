import { Injectable, signal, computed } from '@angular/core';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'buyer' | 'seller' | 'admin';
}

/**
 * Enterprise Grade Practice: Centralized Authentication Service
 * Managing auth state in a single service ensures consistency.
 * We use Signals to provide a reactive, read-only view of the current user.
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Private signal for current user
  private currentUser = signal<User | null>(null);

  // Public read-only signals
  user = this.currentUser.asReadonly();
  isAuthenticated = computed(() => !!this.currentUser());
  isSeller = computed(() => this.currentUser()?.role === 'seller');

  login(email: string, password: string) {
    // Mock login logic - will be replaced by API call to .NET
    const mockUser: User = {
      id: '1',
      email: email,
      name: 'John Collector',
      role: 'seller'
    };
    
    this.currentUser.set(mockUser);
    localStorage.setItem('auth_token', 'mock-jwt-token');
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem('auth_token');
  }
}

