// This file shows the methods that should be added to the existing AngularDataService
// Location: client/src/sm_client/app/common/dataservice/angularDataService.service.ts

/**
 * Perform natural language search
 * @param request - The natural language search request
 * @returns Observable containing the search response
 */
nlsSearch(request: any): Observable<any> {
  return this.doPut<any>('nls/search', request);
}

/**
 * Get NLS query history for user
 * @param params - Parameters including userId and moduleType
 * @returns Observable containing the user's query history
 */
nlsHistory(params: any): Observable<any> {
  return this.doGet<any>('nls/history', params);
}