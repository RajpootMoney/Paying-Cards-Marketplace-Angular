import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { LoggerService } from '../../core/services/logger.service';

/**
 * Enterprise Grade Practice: Base API Service
 * Using a base class for API services ensures consistent error handling
 * and centralizes common logic (like setting base URLs or headers).
 */
@Injectable({
  providedIn: 'root'
})
export abstract class BaseApiService {
  protected http = inject(HttpClient);
  protected logger = inject(LoggerService);
  
  // This would come from environment configuration in a real app
  protected readonly baseUrl = 'https://api.cards-marketplace.com/api'; 

  protected handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred!';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    
    this.logger.error('API Error', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}

