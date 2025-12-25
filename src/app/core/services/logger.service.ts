import { Injectable } from '@angular/core';

/**
 * Enterprise Grade Practice: Core Singleton Service
 * Services in 'core' are meant to be singletons that provide global functionality.
 * This service handles logging across the application, which can be easily swapped
 * with a more complex logging mechanism (like Application Insights) later.
 */
@Injectable({
  providedIn: 'root'
})
export class LoggerService {
  log(message: string, data?: any) {
    console.log(`[LOG] ${message}`, data || '');
  }

  error(message: string, error?: any) {
    console.error(`[ERROR] ${message}`, error || '');
  }

  warn(message: string, data?: any) {
    console.warn(`[WARN] ${message}`, data || '');
  }
}

