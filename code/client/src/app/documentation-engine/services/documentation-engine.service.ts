import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  DocumentSource, 
  ParsedDocumentCollection, 
  DocumentSearchRequest,
  DocumentSearchResponse,
  DocumentStats,
  DocumentSyncResponse
} from '../models/documentation-engine.models';

/**
 * Angular service for Documentation Parsing & Integration Engine
 * Provides methods to interact with the backend documentation API
 */
@Injectable({
  providedIn: 'root'
})
export class DocumentationEngineService {

  private readonly baseUrl = '/api/documentation';

  constructor(private http: HttpClient) {}

  /**
   * Parse documents from multiple sources
   */
  parseDocuments(sources: DocumentSource[]): Observable<ParsedDocumentCollection> {
    const request = { sources };
    return this.http.post<ParsedDocumentCollection>(`${this.baseUrl}/parse`, request);
  }

  /**
   * Search parsed documents
   */
  searchDocuments(searchRequest: DocumentSearchRequest): Observable<DocumentSearchResponse> {
    if (searchRequest.useAdvanced) {
      return this.http.post<DocumentSearchResponse>(`${this.baseUrl}/search/advanced`, searchRequest);
    }

    let params = new HttpParams();
    
    if (searchRequest.query) {
      params = params.set('query', searchRequest.query);
    }
    if (searchRequest.filters?.sourceType) {
      params = params.set('sourceType', searchRequest.filters.sourceType);
    }
    if (searchRequest.filters?.tag) {
      params = params.set('tag', searchRequest.filters.tag);
    }
    if (searchRequest.filters?.dateFrom) {
      params = params.set('dateFrom', searchRequest.filters.dateFrom);
    }
    if (searchRequest.filters?.dateTo) {
      params = params.set('dateTo', searchRequest.filters.dateTo);
    }
    
    params = params.set('offset', searchRequest.offset.toString());
    params = params.set('limit', searchRequest.limit.toString());
    params = params.set('sortBy', searchRequest.sortBy);
    params = params.set('sortOrder', searchRequest.sortOrder);

    return this.http.get<DocumentSearchResponse>(`${this.baseUrl}/search`, { params });
  }

  /**
   * Get documentation statistics
   */
  getDocumentStats(): Observable<DocumentStats> {
    return this.http.get<DocumentStats>(`${this.baseUrl}/stats`);
  }

  /**
   * Synchronize all document sources
   */
  synchronizeAllSources(): Observable<DocumentSyncResponse> {
    return this.http.post<DocumentSyncResponse>(`${this.baseUrl}/sync`, {});
  }

  /**
   * Get supported document source types
   */
  getSupportedSourceTypes(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/source-types`);
  }

  /**
   * Health check
   */
  healthCheck(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/health`);
  }

  /**
   * Quick search (simple query string)
   */
  quickSearch(query: string, limit: number = 10): Observable<DocumentSearchResponse> {
    const searchRequest: DocumentSearchRequest = {
      query,
      offset: 0,
      limit,
      sortBy: 'relevance',
      sortOrder: 'desc',
      includeSnippets: true,
      includeFacets: false,
      filters: {},
      useAdvanced: false
    };

    return this.searchDocuments(searchRequest);
  }

  /**
   * Search by document type
   */
  searchByType(sourceType: string, limit: number = 20): Observable<DocumentSearchResponse> {
    const searchRequest: DocumentSearchRequest = {
      query: '',
      offset: 0,
      limit,
      sortBy: 'relevance',
      sortOrder: 'desc',
      includeSnippets: true,
      includeFacets: true,
      filters: { sourceType },
      useAdvanced: false
    };

    return this.searchDocuments(searchRequest);
  }

  /**
   * Search by tags
   */
  searchByTag(tag: string, limit: number = 20): Observable<DocumentSearchResponse> {
    const searchRequest: DocumentSearchRequest = {
      query: '',
      offset: 0,
      limit,
      sortBy: 'relevance',
      sortOrder: 'desc',
      includeSnippets: true,
      includeFacets: true,
      filters: { tag },
      useAdvanced: false
    };

    return this.searchDocuments(searchRequest);
  }

  /**
   * Get recent documents
   */
  getRecentDocuments(limit: number = 10): Observable<DocumentSearchResponse> {
    const searchRequest: DocumentSearchRequest = {
      query: '',
      offset: 0,
      limit,
      sortBy: 'date',
      sortOrder: 'desc',
      includeSnippets: true,
      includeFacets: false,
      filters: {},
      useAdvanced: false
    };

    return this.searchDocuments(searchRequest);
  }
}