/**
 * AngularDataService Extension for Natural Language Search
 * 
 * This file demonstrates how to extend the existing AngularDataService
 * to add Natural Language Search (NLS) functionality following TIP's patterns.
 * 
 * These methods should be added to the existing AngularDataService class:
 * Location: client/src/sm_client/app/common/dataservice/angularDataService.service.ts
 * 
 * @author Agent 6 - Frontend Service Integration Agent
 * @version 1.0.0
 */

import { Observable } from 'rxjs';

/**
 * ADD THESE METHODS TO THE EXISTING AngularDataService CLASS
 * 
 * Location: client/src/sm_client/app/common/dataservice/angularDataService.service.ts
 * 
 * Insert these methods near the end of the AngularDataService class,
 * following the existing pattern of other service methods.
 */

// ============================================================================
// NATURAL LANGUAGE SEARCH METHODS - ADD TO AngularDataService CLASS
// ============================================================================

/**
 * Perform natural language search
 * 
 * This method integrates with the backend NLS API to convert natural language
 * queries into structured query parameters for TIP modules.
 * 
 * @param request NlsSearchRequest containing query, moduleType, userId, businessUnit
 * @returns Observable<any> HTTP response with AI-generated query parameters
 * 
 * Usage Example:
 * ```typescript
 * const request = {
 *   query: "Show all high priority NCs created last week",
 *   moduleType: "NC",
 *   userId: "jsmith",
 *   businessUnit: "PLANT1"
 * };
 * 
 * this.angularDataService.nlsSearch(request).subscribe(
 *   result => {
 *     if (result.body.messageType === 'error') {
 *       console.error(result.body.message);
 *     } else {
 *       // Use result.body.queryParams with existing query system
 *       this.queryNc({ params: result.body.queryParams });
 *     }
 *   },
 *   error => console.error('Search failed:', error)
 * );
 * ```
 */
nlsSearch(request: any): Observable<any> {
  return this.doPut<any>('nls/search', request);
}

/**
 * Get NLS query history for user
 * 
 * This method retrieves the user's recent natural language search queries
 * for a specific module, enabling search history functionality.
 * 
 * @param params Object containing userId, moduleType, and optional limit
 * @returns Observable<any> HTTP response with array of recent queries
 * 
 * Usage Example:
 * ```typescript
 * const params = {
 *   userId: "jsmith",
 *   moduleType: "NC",
 *   limit: 10
 * };
 * 
 * this.angularDataService.nlsHistory(params).subscribe(
 *   result => {
 *     const recentQueries = result.body.questions.map(item => item.question);
 *     console.log('Recent searches:', recentQueries);
 *   },
 *   error => console.error('History load failed:', error)
 * );
 * ```
 */
nlsHistory(params: any): Observable<any> {
  return this.doGet<any>('nls/history', params);
}

// ============================================================================
// IMPLEMENTATION NOTES
// ============================================================================

/**
 * INTEGRATION INSTRUCTIONS:
 * 
 * 1. Open the existing AngularDataService file:
 *    client/src/sm_client/app/common/dataservice/angularDataService.service.ts
 * 
 * 2. Locate the end of the AngularDataService class (before the closing brace)
 * 
 * 3. Add the two methods above (nlsSearch and nlsHistory) to the class
 * 
 * 4. Ensure proper spacing and formatting consistent with existing methods
 * 
 * 5. No additional imports are needed - the methods use existing infrastructure
 * 
 * PATTERN COMPLIANCE:
 * 
 * - nlsSearch() uses doPut() following TIP's pattern for data modification operations
 * - nlsHistory() uses doGet() following TIP's pattern for data retrieval operations  
 * - Both methods use generic typing <any> consistent with existing methods
 * - Error handling is delegated to the existing doPut/doGet error handling
 * - Authentication and session management handled by existing infrastructure
 * 
 * API ENDPOINTS:
 * 
 * These methods assume the following backend REST endpoints exist:
 * - POST /api/nls/search - for natural language search processing
 * - GET  /api/nls/history - for retrieving user query history
 * 
 * The base URL is automatically prepended by the existing getBaseApiUrl() method.
 * 
 * RESPONSE FORMAT:
 * 
 * Both methods return the standard TIP HTTP response format:
 * {
 *   body: { 
 *     // Response data specific to each endpoint
 *     message?: string,
 *     messageType?: string,
 *     // ... other fields
 *   },
 *   headers: HttpHeaders,
 *   status: number,
 *   statusText: string
 * }
 * 
 * ERROR HANDLING:
 * 
 * Errors are handled by the existing AngularDataService error handling:
 * - 401 errors trigger automatic logout
 * - Network errors are logged to console
 * - Loading panels are managed automatically
 * - Errors are propagated as observables for component handling
 */

// ============================================================================
// EXAMPLE INTEGRATION WITH EXISTING SERVICE
// ============================================================================

/**
 * Example of how these methods integrate with existing TIP patterns:
 * 
 * // In a component (e.g., ncList.component.ts):
 * 
 * export class NcListComponent {
 *   
 *   constructor(private angularDataService: AngularDataService) {}
 *   
 *   onSmartSearchResult(result: any): void {
 *     // result.params contains the AI-generated query parameters
 *     // Use with existing queryNc method
 *     this.queryNc({
 *       params: result.params,
 *       querySource: 'NLS'
 *     });
 *   }
 *   
 *   loadSearchHistory(): void {
 *     const params = {
 *       userId: this.angularDataService.getUser().getUserData().loginId,
 *       moduleType: 'NC'
 *     };
 *     
 *     this.angularDataService.nlsHistory(params).subscribe(
 *       result => {
 *         this.recentSearches = result.body.questions;
 *       },
 *       error => {
 *         console.error('Failed to load search history:', error);
 *       }
 *     );
 *   }
 * }
 */