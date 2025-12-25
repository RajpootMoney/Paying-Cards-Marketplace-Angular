import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header.component';

/**
 * Enterprise Grade Practice: Root Component Structure
 * The root component should be minimal, usually just containing the main layout
 * structure like Header, Footer, and the Router Outlet.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  template: `
    <div class="flex flex-col min-h-screen">
      <app-header></app-header>
      
      <div class="flex-grow">
        <router-outlet></router-outlet>
      </div>
      
      <!-- Enterprise Grade Practice: Consistent Footer -->
      <footer class="bg-gray-100 border-t py-12">
        <div class="container mx-auto px-4">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div class="col-span-1 md:col-span-2">
              <h3 class="text-xl font-bold text-primary mb-4">CardsMarketplace</h3>
              <p class="text-gray-600 max-w-sm">The premier destination for card collectors and enthusiasts. Buy, sell, and trade with confidence.</p>
            </div>
            <div>
              <h4 class="font-bold mb-4 uppercase text-xs tracking-widest text-gray-500">Links</h4>
              <ul class="space-y-2 text-gray-600">
                <li><a href="#" class="hover:text-primary">About Us</a></li>
                <li><a href="#" class="hover:text-primary">Contact</a></li>
                <li><a href="#" class="hover:text-primary">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 class="font-bold mb-4 uppercase text-xs tracking-widest text-gray-500">Legal</h4>
              <ul class="space-y-2 text-gray-600">
                <li><a href="#" class="hover:text-primary">Terms of Service</a></li>
                <li><a href="#" class="hover:text-primary">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div class="mt-12 pt-8 border-t text-center text-gray-500 text-sm">
            &copy; 2025 CardsMarketplace. All rights reserved. Built with Angular & .NET.
          </div>
        </div>
      </footer>
    </div>
  `
})
export class AppComponent {}
