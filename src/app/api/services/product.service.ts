import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { Product } from '../../core/models/product.model';

/**
 * Enterprise Grade Practice: Domain-specific API Service
 * Separating API calls by domain (Products, Users, Orders) keeps the code organized.
 */
@Injectable({
  providedIn: 'root'
})
export class ProductService extends BaseApiService {
  
  /**
   * Mocking data for now as requested.
   * Later this will use this.http.get<Product[]>(`${this.baseUrl}/products`)
   */
  getProducts(): Observable<Product[]> {
    this.logger.log('Fetching products from API...');
    
    // Returning mock data for now
    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Black Lotus',
        description: 'The rarest and most powerful Magic card.',
        price: 25000,
        imageUrl: 'https://images.gatherer.wizards.com/Handlers/Image.ashx?multiverseid=600&type=card',
        category: 'Magic: The Gathering',
        stock: 1,
        condition: 'M'
      },
      {
        id: '2',
        name: 'Charizard (1st Edition Shadowless)',
        description: 'Iconic Pokemon card from the Base Set.',
        price: 15000,
        imageUrl: 'https://images.pokemon.com/legacy/assets/cms2/img/cards/web/BS1/BS1_EN_4.png',
        category: 'Pokemon',
        stock: 2,
        condition: 'NM'
      }
    ];

    return of(mockProducts);
  }

  getProductById(id: string): Observable<Product | undefined> {
    this.logger.log(`Fetching product with id: ${id}`);
    // Mock implementation
    return of({
      id: id,
      name: 'Mock Product',
      description: 'Detailed description here...',
      price: 100,
      imageUrl: '',
      category: 'TCG',
      stock: 10,
      condition: 'NM'
    });
  }
}

