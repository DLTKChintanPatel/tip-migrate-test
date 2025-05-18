import { Injectable, OnDestroy, Inject, Optional } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { EditorTemplate, TemplateAccessType, TemplateFilter } from './editor-template.model';
import { RICH_TEXT_EDITOR_CONFIG } from './rich-text-editor.tokens';
import { RichTextEditorConfig } from './rich-text-editor.types';
import { LoggingService } from '../performance/logging/logging.service';
import { LogCategory } from '../performance/logging/logging.types';

/**
 * Service for handling editor template operations
 * 
 * This service integrates with the backend API to manage editor templates
 * including loading, saving, and managing template metadata.
 */
@Injectable({
  providedIn: 'root'
})
export class EditorTemplateService implements OnDestroy {
  /** API endpoint for template operations */
  private readonly API_ENDPOINT: string;
  
  /** Cache for recently loaded templates */
  private templateCache = new Map<string, { 
    template: EditorTemplate, 
    timestamp: number 
  }>();

  /** Cache expiration time in milliseconds (15 minutes) */
  private readonly CACHE_EXPIRATION = 15 * 60 * 1000;
  
  constructor(
    private http: HttpClient,
    private loggingService: LoggingService,
    @Optional() @Inject(RICH_TEXT_EDITOR_CONFIG) private config: RichTextEditorConfig
  ) {
    // Set API endpoint from config or use default
    this.API_ENDPOINT = this.config?.templateApiEndpoint || '/api/editor-templates';
    
    // Initialize service
    this.cleanupCacheOnVisibilityChange();
    
    this.loggingService.debug('EditorTemplateService initialized', 
      { apiEndpoint: this.API_ENDPOINT }, 
      LogCategory.EDITOR_TEMPLATES
    );
  }
  
  /**
   * Get template data from the API or cache
   * 
   * @param templateId The ID of the template to load
   * @param skipCache Optional flag to bypass cache and fetch from API
   * @returns Observable that emits the template data
   */
  getTemplateData(templateId: string, skipCache: boolean = false): Observable<EditorTemplate> {
    // Return from cache if available and not expired
    if (!skipCache) {
      const cached = this.templateCache.get(templateId);
      if (cached && (Date.now() - cached.timestamp < this.CACHE_EXPIRATION)) {
        this.loggingService.debug('Template loaded from cache', { templateId }, LogCategory.EDITOR_TEMPLATES);
        return of(cached.template);
      }
    }
    
    // Fetch from API
    this.loggingService.debug('Fetching template from API', { templateId }, LogCategory.EDITOR_TEMPLATES);
    
    return this.http.get<EditorTemplate>(`${this.API_ENDPOINT}/${templateId}`)
      .pipe(
        tap(template => {
          // Update cache
          this.templateCache.set(templateId, {
            template,
            timestamp: Date.now()
          });
          this.loggingService.debug('Template fetched and cached', { templateId }, LogCategory.EDITOR_TEMPLATES);
        }),
        catchError(error => {
          this.loggingService.error(
            `Error fetching template ${templateId}`, 
            error, 
            LogCategory.EDITOR_TEMPLATES
          );
          return throwError(() => new Error(`Failed to load template: ${error.message || 'Unknown error'}`));
        })
      );
  }
  
  /**
   * Get all available templates
   * 
   * @param filter Optional filter to narrow down results
   * @returns Observable that emits an array of template metadata
   */
  getAllTemplates(filter?: TemplateFilter): Observable<EditorTemplate[]> {
    let url = this.API_ENDPOINT;
    
    // Add query parameters for filtering
    if (filter) {
      const params = new URLSearchParams();
      
      if (filter.searchTerm) {
        params.append('q', filter.searchTerm);
      }
      
      if (filter.category) {
        params.append('category', filter.category);
      }
      
      if (filter.tags?.length) {
        // More efficient way to add multiple tags
        params.append('tags', filter.tags.join(','));
      }
      
      if (filter.accessType) {
        params.append('accessType', filter.accessType);
      }
      
      if (filter.createdBy) {
        params.append('createdBy', filter.createdBy);
      }
      
      if (filter.module) {
        params.append('module', filter.module);
      }
      
      if (filter.isSystemTemplate !== undefined) {
        params.append('isSystemTemplate', filter.isSystemTemplate.toString());
      }
      
      const queryString = params.toString();
      if (queryString) {
        url += `?${queryString}`;
      }
    }
    
    this.loggingService.debug('Fetching all templates', { filter }, LogCategory.EDITOR_TEMPLATES);
    
    return this.http.get<EditorTemplate[]>(url)
      .pipe(
        catchError(error => {
          this.loggingService.error('Error fetching templates', error, LogCategory.EDITOR_TEMPLATES);
          return throwError(() => new Error(`Failed to load templates: ${error.message || 'Unknown error'}`));
        })
      );
  }
  
  /**
   * Save a template
   * 
   * @param template The template to save
   * @returns Observable that emits the saved template
   */
  saveTemplate(template: EditorTemplate): Observable<EditorTemplate> {
    // For new templates (no ID)
    if (!template.id) {
      // Log only metadata without content to avoid logging potentially sensitive content
      this.loggingService.debug('Creating new template', { 
        templateId: template.id,
        name: template.name, 
        category: template.category,
        accessType: template.accessType
      }, LogCategory.EDITOR_TEMPLATES);
      
      return this.http.post<EditorTemplate>(this.API_ENDPOINT, template)
        .pipe(
          tap(savedTemplate => {
            // Update cache with saved template
            this.templateCache.set(savedTemplate.id, {
              template: savedTemplate,
              timestamp: Date.now()
            });
            this.loggingService.debug('Template created', { templateId: savedTemplate.id }, LogCategory.EDITOR_TEMPLATES);
          }),
          catchError(error => {
            this.loggingService.error('Error creating template', error, LogCategory.EDITOR_TEMPLATES);
            return throwError(() => new Error(`Failed to create template: ${error.message || 'Unknown error'}`));
          })
        );
    }
    
    // For existing templates (update)
    this.loggingService.debug('Updating template', { templateId: template.id }, LogCategory.EDITOR_TEMPLATES);
    
    return this.http.put<EditorTemplate>(`${this.API_ENDPOINT}/${template.id}`, template)
      .pipe(
        tap(updatedTemplate => {
          // Update cache
          this.templateCache.set(updatedTemplate.id, {
            template: updatedTemplate,
            timestamp: Date.now()
          });
          this.loggingService.debug('Template updated', { templateId: template.id }, LogCategory.EDITOR_TEMPLATES);
        }),
        catchError(error => {
          this.loggingService.error(`Error updating template ${template.id}`, error, LogCategory.EDITOR_TEMPLATES);
          return throwError(() => new Error(`Failed to update template: ${error.message || 'Unknown error'}`));
        })
      );
  }
  
  /**
   * Delete a template
   * 
   * @param templateId The ID of the template to delete
   * @returns Observable that emits a success status
   */
  deleteTemplate(templateId: string): Observable<boolean> {
    this.loggingService.debug('Deleting template', { templateId }, LogCategory.EDITOR_TEMPLATES);
    
    return this.http.delete<any>(`${this.API_ENDPOINT}/${templateId}`)
      .pipe(
        map(() => {
          // Remove from cache on successful deletion
          this.templateCache.delete(templateId);
          this.loggingService.debug('Template deleted', { templateId }, LogCategory.EDITOR_TEMPLATES);
          return true;
        }),
        catchError(error => {
          this.loggingService.error(`Error deleting template ${templateId}`, error, LogCategory.EDITOR_TEMPLATES);
          return throwError(() => new Error(`Failed to delete template: ${error.message || 'Unknown error'}`));
        })
      );
  }
  
  /**
   * Search for templates by name or category
   * 
   * @param searchTerm The term to search for
   * @param category Optional category to filter by
   * @returns Observable that emits matching templates
   */
  searchTemplates(searchTerm: string, category?: string): Observable<EditorTemplate[]> {
    let url = `${this.API_ENDPOINT}/search?q=${encodeURIComponent(searchTerm)}`;
    if (category) {
      url += `&category=${encodeURIComponent(category)}`;
    }
    
    this.loggingService.debug('Searching templates', { searchTerm, category }, LogCategory.EDITOR_TEMPLATES);
    
    return this.http.get<EditorTemplate[]>(url)
      .pipe(
        catchError(error => {
          this.loggingService.error(`Error searching templates`, error, LogCategory.EDITOR_TEMPLATES);
          return throwError(() => new Error(`Failed to search templates: ${error.message || 'Unknown error'}`));
        })
      );
  }
  
  /**
   * Get templates by category
   * 
   * @param category The category to filter by
   * @returns Observable that emits templates in the category
   */
  getTemplatesByCategory(category: string): Observable<EditorTemplate[]> {
    this.loggingService.debug('Getting templates by category', { category }, LogCategory.EDITOR_TEMPLATES);
    
    return this.http.get<EditorTemplate[]>(`${this.API_ENDPOINT}/category/${encodeURIComponent(category)}`)
      .pipe(
        catchError(error => {
          this.loggingService.error(`Error fetching templates for category ${category}`, error, LogCategory.EDITOR_TEMPLATES);
          return throwError(() => new Error(`Failed to load templates: ${error.message || 'Unknown error'}`));
        })
      );
  }
  
  /**
   * Clear the template cache
   */
  clearCache(): void {
    this.loggingService.debug('Clearing template cache', {}, LogCategory.EDITOR_TEMPLATES);
    this.templateCache.clear();
  }
  
  /**
   * Remove expired items from the cache
   */
  private cleanupCache(): void {
    const now = Date.now();
    let expiredCount = 0;
    
    this.templateCache.forEach((value, key) => {
      if (now - value.timestamp > this.CACHE_EXPIRATION) {
        this.templateCache.delete(key);
        expiredCount++;
      }
    });
    
    if (expiredCount > 0) {
      this.loggingService.debug('Cleaned up template cache', { expiredCount }, LogCategory.EDITOR_TEMPLATES);
    }
  }
  
  /**
   * Set up visibility change handler to cleanup cache when tab becomes visible
   * This helps prevent stale data
   */
  private visibilityChangeHandler = () => {
    if (document.visibilityState === 'visible') {
      this.cleanupCache();
    }
  };
  
  private cleanupCacheOnVisibilityChange(): void {
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('visibilitychange', this.visibilityChangeHandler);
    }
  }
  
  /**
   * Clean up resources when service is destroyed
   */
  ngOnDestroy(): void {
    // Remove document event listeners
    if (typeof document !== 'undefined' && document.removeEventListener) {
      document.removeEventListener('visibilitychange', this.visibilityChangeHandler);
    }
    
    // Clear cache to prevent memory leaks
    this.clearCache();
    
    this.loggingService.debug('EditorTemplateService destroyed', {}, LogCategory.EDITOR_TEMPLATES);
  }
}