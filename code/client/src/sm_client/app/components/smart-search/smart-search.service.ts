import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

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

  constructor(private angularDataService: AngularDataService) {}

  search(query: string, moduleType: string): Observable<NlsSearchResponse> {
    const userData = this.angularDataService.getUser().getUserData();
    
    const request: NlsSearchRequest = {
      query: query.trim(),
      moduleType,
      userId: userData.loginId,
      businessUnit: userData.businessUnit
    };

    return this.angularDataService.nlsSearch(request)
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

  getRecentQueries(moduleType: string): Observable<string[]> {
    const userData = this.angularDataService.getUser().getUserData();
    
    const params = {
      userId: userData.loginId,
      moduleType: moduleType
    };

    return this.angularDataService.nlsHistory(params)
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
    } else {
      return 'Search failed. Please try again.';
    }
  }
}