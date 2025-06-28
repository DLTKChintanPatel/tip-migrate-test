import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { HttpErrorResponse } from '@angular/common/http';

// Type definitions for the service
export interface NlsSearchRequest {
  query: string;
  moduleType: string;
  userId: string;
  businessUnit: string;
}

export interface NlsSearchResponse {
  queryId: string;
  queryParams: any;
  message?: string;
  messageType: string;
  promptTokens?: number;
  completionTokens?: number;
  cost?: number;
  fromCache: boolean;
}

export interface NlsHistoryResponse {
  questions: Array<{
    queryId: string;
    question: string;
    timestamp: string;
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class SmartSearchService {

  constructor(private angularDataService: any) {
    // Note: In actual implementation, this would be injected properly
    // as AngularDataService from the TIP framework
  }

  /**
   * Perform natural language search
   */
  search(query: string, moduleType: string): Observable<NlsSearchResponse> {
    // Get user data from the angular data service
    const userData = this.getUserData();
    
    const request: NlsSearchRequest = {
      query: query.trim(),
      moduleType,
      userId: userData.loginId,
      businessUnit: userData.businessUnit
    };

    // Call the backend NLS search endpoint
    return this.callNlsSearch(request)
      .pipe(
        map(result => {
          if (result && result.body) {
            return result.body as NlsSearchResponse;
          }
          throw new Error('Invalid response from server');
        }),
        catchError(error => {
          console.error('Smart search error:', error);
          
          // Return user-friendly error response
          const errorResponse: NlsSearchResponse = {
            queryId: '',
            queryParams: null,
            message: this.getErrorMessage(error),
            messageType: 'error',
            fromCache: false
          };
          
          return of(errorResponse);
        })
      );
  }

  /**
   * Get recent queries for the user and module
   */
  getRecentQueries(moduleType: string): Observable<string[]> {
    const userData = this.getUserData();
    
    const params = {
      userId: userData.loginId,
      moduleType: moduleType,
      limit: 10
    };

    return this.callNlsHistory(params)
      .pipe(
        map(result => {
          if (result && result.body && result.body.questions) {
            return result.body.questions.map((item: any) => item.question);
          }
          return [];
        }),
        catchError(error => {
          console.error('Error loading recent queries:', error);
          return of([]);
        })
      );
  }

  /**
   * Get full history response (including metadata)
   */
  getFullHistory(moduleType: string): Observable<NlsHistoryResponse> {
    const userData = this.getUserData();
    
    const params = {
      userId: userData.loginId,
      moduleType: moduleType,
      limit: 20
    };

    return this.callNlsHistory(params)
      .pipe(
        map(result => {
          if (result && result.body) {
            return result.body as NlsHistoryResponse;
          }
          return { questions: [] };
        }),
        catchError(error => {
          console.error('Error loading full history:', error);
          return of({ questions: [] });
        })
      );
  }

  // Private helper methods

  /**
   * Get user data from the angular data service
   */
  private getUserData(): any {
    // In actual implementation, this would use the TIP AngularDataService
    // For now, returning mock data structure
    if (this.angularDataService && this.angularDataService.getUser) {
      return this.angularDataService.getUser().getUserData();
    }
    
    // Mock user data for testing
    return {
      loginId: 'testUser',
      businessUnit: 'testBU',
      userId: 1
    };
  }

  /**
   * Call the NLS search endpoint
   */
  private callNlsSearch(request: NlsSearchRequest): Observable<any> {
    // In actual implementation, this would use AngularDataService.nlsSearch()
    if (this.angularDataService && this.angularDataService.nlsSearch) {
      return this.angularDataService.nlsSearch(request);
    }
    
    // Mock implementation for testing
    return this.mockNlsSearch(request);
  }

  /**
   * Call the NLS history endpoint
   */
  private callNlsHistory(params: any): Observable<any> {
    // In actual implementation, this would use AngularDataService.nlsHistory()
    if (this.angularDataService && this.angularDataService.nlsHistory) {
      return this.angularDataService.nlsHistory(params);
    }
    
    // Mock implementation for testing
    return this.mockNlsHistory(params);
  }

  /**
   * Mock NLS search for testing purposes
   */
  private mockNlsSearch(request: NlsSearchRequest): Observable<any> {
    // Simulate API delay
    return new Observable(observer => {
      setTimeout(() => {
        const mockResponse = {
          body: {
            queryId: 'mock-' + Date.now(),
            queryParams: {
              queryType: request.moduleType,
              conditions: JSON.stringify({
                relation: 'AND',
                conditions: [
                  {
                    columnValue: 1, // ncNumber
                    operationValue: 7, // LIKE
                    criteriaValue: [request.query]
                  }
                ]
              }),
              showLine: false,
              showTrace: false,
              limitToLevelOne: false
            },
            message: 'Search completed successfully',
            messageType: 'success',
            promptTokens: 150,
            completionTokens: 75,
            cost: 0.002,
            fromCache: false
          }
        };
        
        observer.next(mockResponse);
        observer.complete();
      }, 1000);
    });
  }

  /**
   * Mock NLS history for testing purposes
   */
  private mockNlsHistory(params: any): Observable<any> {
    return new Observable(observer => {
      setTimeout(() => {
        const mockHistory = {
          body: {
            questions: [
              {
                queryId: 'hist-1',
                question: 'Show high priority NCs',
                timestamp: new Date(Date.now() - 86400000).toISOString()
              },
              {
                queryId: 'hist-2',
                question: 'Find NCs assigned to me',
                timestamp: new Date(Date.now() - 172800000).toISOString()
              },
              {
                queryId: 'hist-3',
                question: 'Show NCs created last week',
                timestamp: new Date(Date.now() - 259200000).toISOString()
              }
            ]
          }
        };
        
        observer.next(mockHistory);
        observer.complete();
      }, 500);
    });
  }

  /**
   * Convert HTTP errors to user-friendly messages
   */
  private getErrorMessage(error: any): string {
    if (error.status === 400) {
      return 'Invalid search query. Please check your input and try again.';
    } else if (error.status === 401) {
      return 'Authentication required. Please log in and try again.';
    } else if (error.status === 403) {
      return 'You do not have permission to perform this search.';
    } else if (error.status === 429) {
      return 'Too many requests. Please wait a moment and try again.';
    } else if (error.status >= 500) {
      return 'Server error. Please try again later.';
    } else if (error.name === 'TimeoutError') {
      return 'Search timed out. Please try a simpler query.';
    } else if (error instanceof HttpErrorResponse) {
      return error.error?.message || 'Search failed. Please try again.';
    } else {
      return 'Search failed. Please try again.';
    }
  }

  /**
   * Validate search parameters
   */
  validateSearchRequest(request: NlsSearchRequest): boolean {
    if (!request.query || !request.query.trim()) {
      return false;
    }
    
    if (!request.moduleType) {
      return false;
    }
    
    if (request.query.length > 500) {
      return false;
    }
    
    return true;
  }

  /**
   * Clean and sanitize search query
   */
  sanitizeQuery(query: string): string {
    // Remove potentially dangerous characters
    return query
      .trim()
      .replace(/[<>\"']/g, '') // Remove HTML/script injection chars
      .replace(/\s+/g, ' '); // Normalize whitespace
  }
}