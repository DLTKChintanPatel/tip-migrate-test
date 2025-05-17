import { Injectable, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { EditorTemplate } from './editor-template.model';

// Import environment and logger pattern for consistency
const environment = {
    production: false
};

// Consistent logging pattern with optimized-editor.service.ts
const $log = {
    debug: (message: string, ...args: any[]) => {
        if (!environment.production) {
            console.log(`[DEBUG] ${message}`, ...args);
        } else {
            console.debug(`[DEBUG] ${message}`, ...args);
        }
    },
    error: (message: string, ...args: any[]) => {
        if (!environment.production) {
            console.error(`[ERROR] ${message}`, ...args);
        } else {
            // In production, could integrate with error tracking service
            console.error(`[ERROR] ${message}`);
        }
    },
    warn: (message: string, ...args: any[]) => {
        console.warn(`[WARN] ${message}`, ...args);
    }
};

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
    private readonly API_ENDPOINT = '/api/editor-templates';
    
    /** Cache for recently loaded templates */
    private templateCache = new Map<string, { 
        template: EditorTemplate, 
        timestamp: number 
    }>();

    /** Cache expiration time in milliseconds (15 minutes) */
    private readonly CACHE_EXPIRATION = 15 * 60 * 1000;
    
    constructor(private http: HttpClient) {
        // Initialize service
        this.cleanupCacheOnVisibilityChange();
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
                return of(cached.template);
            }
        }
        
        // Fetch from API
        return this.http.get<EditorTemplate>(`${this.API_ENDPOINT}/${templateId}`)
            .pipe(
                tap(template => {
                    // Update cache
                    this.templateCache.set(templateId, {
                        template,
                        timestamp: Date.now()
                    });
                }),
                catchError(error => {
                    $log.error(`Error fetching template ${templateId}:`, error);
                    return throwError(() => new Error(`Failed to load template: ${error.message || 'Unknown error'}`));
                })
            );
    }
    
    /**
     * Get all available templates
     * 
     * @returns Observable that emits an array of template metadata
     */
    getAllTemplates(): Observable<EditorTemplate[]> {
        return this.http.get<EditorTemplate[]>(this.API_ENDPOINT)
            .pipe(
                catchError(error => {
                    $log.error('Error fetching templates:', error);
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
            return this.http.post<EditorTemplate>(this.API_ENDPOINT, template)
                .pipe(
                    tap(savedTemplate => {
                        // Update cache with saved template
                        this.templateCache.set(savedTemplate.id, {
                            template: savedTemplate,
                            timestamp: Date.now()
                        });
                    }),
                    catchError(error => {
                        $log.error('Error creating template:', error);
                        return throwError(() => new Error(`Failed to create template: ${error.message || 'Unknown error'}`));
                    })
                );
        }
        
        // For existing templates (update)
        return this.http.put<EditorTemplate>(`${this.API_ENDPOINT}/${template.id}`, template)
            .pipe(
                tap(updatedTemplate => {
                    // Update cache
                    this.templateCache.set(updatedTemplate.id, {
                        template: updatedTemplate,
                        timestamp: Date.now()
                    });
                }),
                catchError(error => {
                    $log.error(`Error updating template ${template.id}:`, error);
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
        return this.http.delete<any>(`${this.API_ENDPOINT}/${templateId}`)
            .pipe(
                map(() => {
                    // Remove from cache on successful deletion
                    this.templateCache.delete(templateId);
                    return true;
                }),
                catchError(error => {
                    $log.error(`Error deleting template ${templateId}:`, error);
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
        
        return this.http.get<EditorTemplate[]>(url)
            .pipe(
                catchError(error => {
                    $log.error(`Error searching templates:`, error);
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
        return this.http.get<EditorTemplate[]>(`${this.API_ENDPOINT}/category/${encodeURIComponent(category)}`)
            .pipe(
                catchError(error => {
                    $log.error(`Error fetching templates for category ${category}:`, error);
                    return throwError(() => new Error(`Failed to load templates: ${error.message || 'Unknown error'}`));
                })
            );
    }
    
    /**
     * Clear the template cache
     */
    clearCache(): void {
        this.templateCache.clear();
    }
    
    /**
     * Remove expired items from the cache
     */
    private cleanupCache(): void {
        const now = Date.now();
        this.templateCache.forEach((value, key) => {
            if (now - value.timestamp > this.CACHE_EXPIRATION) {
                this.templateCache.delete(key);
            }
        });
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
        
        $log.debug('EditorTemplateService destroyed, resources cleaned up');
    }
}