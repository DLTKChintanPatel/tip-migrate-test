/**
 * Extension for AngularDataService to support Natural Language Search (NLS)
 * 
 * These methods should be added to the existing AngularDataService class:
 * Location: client/src/sm_client/app/common/dataservice/angularDataService.service.ts
 */

import { Observable } from 'rxjs';

// Add these interfaces to the existing service file or in a separate types file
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

export interface NlsHistoryRequest {
  userId: string;
  moduleType: string;
  limit?: number;
}

export interface NlsHistoryResponse {
  questions: Array<{
    queryId: string;
    question: string;
    timestamp: string;
  }>;
}

/**
 * Methods to be added to the existing AngularDataService class
 */

/**
 * Perform natural language search
 * Sends a natural language query to the backend for processing
 * 
 * @param request - The search request containing query, module type, and user context
 * @returns Observable<any> - The search response with query parameters
 */
nlsSearch(request: NlsSearchRequest): Observable<any> {
    // Validate request
    if (!request.query || !request.moduleType || !request.userId) {
        throw new Error('Invalid NLS search request: missing required fields');
    }
    
    // Use the existing doPut method to send the request
    return this.doPut<any>('nls/search', request);
}

/**
 * Get NLS query history for user
 * Retrieves the user's recent natural language search queries
 * 
 * @param params - Parameters including userId and moduleType
 * @returns Observable<any> - The history response with recent queries
 */
nlsHistory(params: NlsHistoryRequest): Observable<any> {
    // Validate parameters
    if (!params.userId || !params.moduleType) {
        throw new Error('Invalid NLS history request: missing required fields');
    }
    
    // Set default limit if not provided
    const requestParams = {
        ...params,
        limit: params.limit || 10
    };
    
    // Use the existing doGet method to retrieve history
    return this.doGet<any>('nls/history', requestParams);
}

/**
 * Get NLS service health status
 * Checks if the Natural Language Search service is available
 * 
 * @returns Observable<any> - The health status response
 */
nlsHealth(): Observable<any> {
    return this.doGet<any>('nls/health', {});
}

/**
 * Example of how to integrate these methods into existing AngularDataService
 * 
 * Add these methods to the existing class:
 * 
 * ```typescript
 * export class AngularDataService {
 *     // ... existing methods ...
 *     
 *     // Natural Language Search methods
 *     nlsSearch(request: NlsSearchRequest): Observable<any> {
 *         return this.doPut<any>('nls/search', request);
 *     }
 *     
 *     nlsHistory(params: NlsHistoryRequest): Observable<any> {
 *         return this.doGet<any>('nls/history', params);
 *     }
 *     
 *     nlsHealth(): Observable<any> {
 *         return this.doGet<any>('nls/health', {});
 *     }
 * }
 * ```
 */

/**
 * Usage examples:
 * 
 * 1. Performing a search:
 * ```typescript
 * const searchRequest: NlsSearchRequest = {
 *     query: "Show all high priority NCs created last week",
 *     moduleType: "NC",
 *     userId: this.userData.loginId,
 *     businessUnit: this.userData.businessUnit
 * };
 * 
 * this.angularDataService.nlsSearch(searchRequest).subscribe(
 *     response => {
 *         // Handle successful response
 *         console.log('Search results:', response.body);
 *     },
 *     error => {
 *         // Handle error
 *         console.error('Search failed:', error);
 *     }
 * );
 * ```
 * 
 * 2. Getting user history:
 * ```typescript
 * const historyRequest: NlsHistoryRequest = {
 *     userId: this.userData.loginId,
 *     moduleType: "NC",
 *     limit: 5
 * };
 * 
 * this.angularDataService.nlsHistory(historyRequest).subscribe(
 *     response => {
 *         // Handle history response
 *         const recentQueries = response.body.questions.map(q => q.question);
 *         console.log('Recent queries:', recentQueries);
 *     },
 *     error => {
 *         // Handle error
 *         console.error('Failed to load history:', error);
 *     }
 * );
 * ```
 */