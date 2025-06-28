import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject, of } from 'rxjs';
import { catchError, map, retry, timeout } from 'rxjs/operators';
import { NlsQueryRequest, NlsQueryResponse, NlsHistoryDto, ApiResponse, NlsStatisticsDto } from './smart-search.models';

/**
 * Service for Smart Search API communication
 * Handles HTTP requests, error handling, and caching
 */
@Injectable({
  providedIn: 'root'
})
export class SmartSearchService {
  private readonly baseUrl: string;
  private readonly timeout: number = 30000; // 30 seconds
  private readonly maxRetries: number = 2;

  // Cache for example queries
  private exampleQueriesCache = new Map<string, string[]>();
  
  // Loading states
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  constructor(private http: HttpClient) {
    // Get base URL from environment or default
    this.baseUrl = this.getApiBaseUrl();
  }

  /**
   * Process natural language query
   */
  processQuery(request: NlsQueryRequest): Observable<NlsQueryResponse> {
    this.setLoading(true);
    
    return this.http.post<ApiResponse<NlsQueryResponse>>(`${this.baseUrl}/nls/query`, request)
      .pipe(
        timeout(this.timeout),
        retry(this.maxRetries),
        map(response => this.extractData(response)),
        catchError(error => this.handleError(error)),
        map(response => {
          this.setLoading(false);
          return response;
        })
      );
  }

  /**
   * Get user query history
   */
  getUserHistory(userId: number, moduleType?: string, page: number = 0, size: number = 20): Observable<NlsHistoryDto[]> {
    let params = new HttpParams()
      .set('userId', userId.toString())
      .set('page', page.toString())
      .set('size', size.toString());

    if (moduleType) {
      params = params.set('moduleType', moduleType);
    }

    return this.http.get<ApiResponse<NlsHistoryDto[]>>(`${this.baseUrl}/nls/history`, { params })
      .pipe(
        timeout(this.timeout),
        map(response => this.extractData(response)),
        catchError(error => this.handleError(error))
      );
  }

  /**
   * Get usage statistics
   */
  getStatistics(startDate?: string, endDate?: string): Observable<NlsStatisticsDto> {
    let params = new HttpParams();
    
    if (startDate) {
      params = params.set('startDate', startDate);
    }
    if (endDate) {
      params = params.set('endDate', endDate);
    }

    return this.http.get<ApiResponse<NlsStatisticsDto>>(`${this.baseUrl}/nls/statistics`, { params })
      .pipe(
        timeout(this.timeout),
        map(response => this.extractData(response)),
        catchError(error => this.handleError(error))
      );
  }

  /**
   * Get user cost summary
   */
  getUserCost(userId: number, startDate?: string, endDate?: string): Observable<number> {
    let params = new HttpParams();
    
    if (startDate) {
      params = params.set('startDate', startDate);
    }
    if (endDate) {
      params = params.set('endDate', endDate);
    }

    return this.http.get<ApiResponse<number>>(`${this.baseUrl}/nls/cost/${userId}`, { params })
      .pipe(
        timeout(this.timeout),
        map(response => this.extractData(response)),
        catchError(error => this.handleError(error))
      );
  }

  /**
   * Validate query for security
   */
  validateQuery(request: NlsQueryRequest): Observable<any> {
    return this.http.post<ApiResponse<any>>(`${this.baseUrl}/nls/validate`, request)
      .pipe(
        timeout(this.timeout),
        map(response => this.extractData(response)),
        catchError(error => this.handleError(error))
      );
  }

  /**
   * Health check
   */
  healthCheck(): Observable<string> {
    return this.http.get<ApiResponse<string>>(`${this.baseUrl}/nls/health`)
      .pipe(
        timeout(5000), // Shorter timeout for health check
        map(response => this.extractData(response)),
        catchError(error => this.handleError(error))
      );
  }

  /**
   * Get example queries for a module (with caching)
   */
  getExampleQueries(moduleType: string): Observable<string[]> {
    // Check cache first
    if (this.exampleQueriesCache.has(moduleType)) {
      return of(this.exampleQueriesCache.get(moduleType)!);
    }

    // Return default examples for now - this could be an API call in the future
    const examples = this.getDefaultExamples(moduleType);
    this.exampleQueriesCache.set(moduleType, examples);
    return of(examples);
  }

  /**
   * Clear example queries cache
   */
  clearExampleCache(): void {
    this.exampleQueriesCache.clear();
  }

  /**
   * Get current loading state
   */
  isLoading(): boolean {
    return this.loadingSubject.value;
  }

  // Private helper methods

  private getApiBaseUrl(): string {
    // In a real application, this would come from environment configuration
    if (typeof window !== 'undefined') {
      const hostname = window.location.hostname;
      const port = window.location.port;
      const protocol = window.location.protocol;
      
      // Development detection
      if (hostname === 'localhost' || hostname === '127.0.0.1') {
        return `${protocol}//${hostname}:8080/api`;
      }
      
      // Production - assume same origin
      return `${protocol}//${hostname}${port ? ':' + port : ''}/api`;
    }
    
    // Fallback for server-side rendering
    return '/api';
  }

  private extractData<T>(response: ApiResponse<T>): T {
    if (response.success) {
      return response.data as T;
    } else {
      throw new Error(response.message || 'API request failed');
    }
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    this.setLoading(false);
    
    let errorMessage = 'An unexpected error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Network error: ${error.error.message}`;
    } else {
      // Server-side error
      if (error.status === 0) {
        errorMessage = 'Unable to connect to the server. Please check your internet connection.';
      } else if (error.status >= 400 && error.status < 500) {
        // Client errors
        if (error.error?.message) {
          errorMessage = error.error.message;
        } else {
          switch (error.status) {
            case 400:
              errorMessage = 'Invalid request. Please check your input.';
              break;
            case 401:
              errorMessage = 'Authentication required. Please log in.';
              break;
            case 403:
              errorMessage = 'Access denied. You do not have permission to perform this action.';
              break;
            case 404:
              errorMessage = 'Service not found. Please try again later.';
              break;
            case 429:
              errorMessage = 'Too many requests. Please wait before trying again.';
              break;
            default:
              errorMessage = `Request failed with status ${error.status}`;
          }
        }
      } else if (error.status >= 500) {
        // Server errors
        errorMessage = 'Server error. Please try again later.';
      }
    }

    console.error('SmartSearch API Error:', {
      status: error.status,
      message: error.message,
      url: error.url,
      timestamp: new Date().toISOString()
    });

    return throwError(() => new Error(errorMessage));
  }

  private setLoading(loading: boolean): void {
    this.loadingSubject.next(loading);
  }

  private getDefaultExamples(moduleType: string): string[] {
    const examples: { [key: string]: string[] } = {
      'NC': [
        'Show me all high priority NCs created last week',
        'Find NCs assigned to john.smith with status NEW',
        'What NCs are there for part number A12345?',
        'Show open NCs with due date in the next 3 days',
        'Find all NCs with traceability information',
        'Show NCs created by inspector jones in the last month',
        'Find closed NCs for supplier ABC Corp',
        'What are the pending NCs for work order WO-12345?',
        'Show NCs with quantity greater than 100',
        'Find NCs that need physical accountability check'
      ],
      'IP': [
        'Show me all in-process items for work center 100',
        'Find items scheduled for production today',
        'What is the status of work order WO-12345?',
        'Show overdue production items',
        'Find items with quality holds'
      ],
      'DM': [
        'Show me demand for part A12345',
        'Find all open sales orders',
        'What is the delivery status for customer XYZ?',
        'Show overdue shipments',
        'Find items with shortage alerts'
      ]
    };

    return examples[moduleType] || [
      'Show me recent items',
      'Find items with status NEW',
      'What items are overdue?',
      'Show high priority items'
    ];
  }
}

/**
 * Interceptor service for handling common HTTP concerns
 */
@Injectable()
export class SmartSearchInterceptor {
  constructor() {}

  /**
   * Add common headers and handle responses
   */
  intercept(req: any, next: any): Observable<any> {
    // Add common headers
    const authReq = req.clone({
      setHeaders: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        // Add authentication headers if available
        // 'Authorization': `Bearer ${this.getAuthToken()}`
      }
    });

    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        // Global error handling
        if (error.status === 401) {
          // Handle unauthorized - redirect to login
          console.warn('Unauthorized access - redirecting to login');
          // this.router.navigate(['/login']);
        }
        
        return throwError(() => error);
      })
    );
  }

  private getAuthToken(): string | null {
    // Get authentication token from storage
    if (typeof window !== 'undefined') {
      return localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token');
    }
    return null;
  }
}