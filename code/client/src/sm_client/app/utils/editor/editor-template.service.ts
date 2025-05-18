import { Injectable, OnDestroy, Inject, Optional } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { EditorTemplate, TemplateAccessType, TemplateFilter } from './editor-template.model';
import { RICH_TEXT_EDITOR_CONFIG } from './rich-text-editor.tokens';
import { RichTextEditorConfig } from './rich-text-editor.types';

/**
 * Service for handling editor template operations
 * 
 * This service integrates with the backend API to manage editor templates
 * including loading, saving, and managing template metadata.
 */
@Injectable()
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
    @Optional() @Inject(RICH_TEXT_EDITOR_CONFIG) private config: RichTextEditorConfig
  ) {
    // Set API endpoint from config or use default
    this.API_ENDPOINT = this.config?.templateApiEndpoint || '/api/editor-templates';
    
    // Initialize service
    this.cleanupCacheOnVisibilityChange();
    
    console.debug('EditorTemplateService initialized', { apiEndpoint: this.API_ENDPOINT });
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
        console.debug('Template loaded from cache', { templateId });
        return of(cached.template);
      }
    }
    
    // Fetch from API
    console.debug('Fetching template from API', { templateId });
    
    return this.http.get<EditorTemplate>(`${this.API_ENDPOINT}/${templateId}`)
      .pipe(
        tap(template => {
          // Update cache
          this.templateCache.set(templateId, {
            template,
            timestamp: Date.now()
          });
          console.debug('Template fetched and cached', { templateId });
        }),
        catchError(error => {
          console.error(`Error fetching template ${templateId}`, error);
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
    
    console.debug('Fetching all templates', { filter });
    
    return this.http.get<EditorTemplate[]>(url)
      .pipe(
        catchError(error => {
          console.error('Error fetching templates', error);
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
      console.debug('Creating new template', { 
        templateId: template.id,
        name: template.name, 
        category: template.category,
        accessType: template.accessType
      });
      
      return this.http.post<EditorTemplate>(this.API_ENDPOINT, template)
        .pipe(
          tap(savedTemplate => {
            // Update cache with saved template
            this.templateCache.set(savedTemplate.id, {
              template: savedTemplate,
              timestamp: Date.now()
            });
            console.debug('Template created', { templateId: savedTemplate.id });
          }),
          catchError(error => {
            console.error('Error creating template', error);
            return throwError(() => new Error(`Failed to create template: ${error.message || 'Unknown error'}`));
          })
        );
    }
    
    // For existing templates (update)
    console.debug('Updating template', { templateId: template.id });
    
    return this.http.put<EditorTemplate>(`${this.API_ENDPOINT}/${template.id}`, template)
      .pipe(
        tap(updatedTemplate => {
          // Update cache
          this.templateCache.set(updatedTemplate.id, {
            template: updatedTemplate,
            timestamp: Date.now()
          });
          console.debug('Template updated', { templateId: template.id });
        }),
        catchError(error => {
          console.error(`Error updating template ${template.id}`, error);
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
    console.debug('Deleting template', { templateId });
    
    return this.http.delete<any>(`${this.API_ENDPOINT}/${templateId}`)
      .pipe(
        map(() => {
          // Remove from cache on successful deletion
          this.templateCache.delete(templateId);
          console.debug('Template deleted', { templateId });
          return true;
        }),
        catchError(error => {
          console.error(`Error deleting template ${templateId}`, error);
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
    
    console.debug('Searching templates', { searchTerm, category });
    
    return this.http.get<EditorTemplate[]>(url)
      .pipe(
        catchError(error => {
          console.error(`Error searching templates`, error);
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
    console.debug('Getting templates by category', { category });
    
    return this.http.get<EditorTemplate[]>(`${this.API_ENDPOINT}/category/${encodeURIComponent(category)}`)
      .pipe(
        catchError(error => {
          console.error(`Error fetching templates for category ${category}`, error);
          return throwError(() => new Error(`Failed to load templates: ${error.message || 'Unknown error'}`));
        })
      );
  }
  
  /**
   * Clear the template cache
   */
  clearCache(): void {
    console.debug('Clearing template cache');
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
      console.debug('Cleaned up template cache', { expiredCount });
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
    
    console.debug('EditorTemplateService destroyed');
  }
}