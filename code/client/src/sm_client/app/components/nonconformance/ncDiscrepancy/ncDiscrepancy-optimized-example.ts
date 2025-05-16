import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { OptimizedEditorService, EditorUsagePattern } from "src/sm_client/app/utils/performance/editor";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { Subscription } from 'rxjs';

/**
 * ⚠️ EXAMPLE CODE ONLY - NOT FOR PRODUCTION USE ⚠️
 * 
 * This is a reference implementation ONLY and not used in the actual application.
 * It demonstrates how the ncDiscrepancy component could be refactored in the future.
 * 
 * NOTE TO IMPLEMENTERS:
 * This example uses mock methods for demonstration. When implementing 
 * in production, use the real editor-template.service.ts instead:
 * 
 * @example
 * // Instead of:
 * // this.optimizedEditorService.getTemplateData(templateId)
 * 
 * // Use:
 * // this.editorTemplateService.getTemplateData(templateId)
 * 
 * See MIGRATION.md for complete migration instructions.
 */
export class NcDiscrepancyOptimizedExample implements OnInit, AfterViewInit, OnDestroy {
    @ViewChild("causeComments") causeCommentsComponent: DxHtmlEditorComponent;
    @ViewChild("caComments") caCommentsComponent: DxHtmlEditorComponent;
    @ViewChild("standardDispComments") standardDispCommentsComponent: DxHtmlEditorComponent;
    @ViewChild("templateSelectComments") templateSelectCommentsComponent: DxHtmlEditorComponent;
    
    // Manage subscriptions for proper cleanup
    private subscriptions: Subscription[] = [];
    
    constructor(
        private optimizedEditorService: OptimizedEditorService,
        private cdr: ChangeDetectorRef
    ) {}
    
    ngOnInit(): void {
        // No initializations that require ViewChild references
        // ViewChild references aren't available in ngOnInit
    }
    
    /**
     * Called after the view is initialized, when ViewChild references are available
     */
    ngAfterViewInit(): void {
        // Configure optimized editors after view is initialized
        this.configureOptimizedHtmlEditors();
    }
    
    /**
     * Configure all editor instances with optimized settings based on their usage patterns
     */
    private configureOptimizedHtmlEditors(): void {
        try {
            // Configure standard disposition comments editor (read-only)
            if (this.standardDispCommentsComponent) {
                try {
                    this.optimizedEditorService.configureEditor(this.standardDispCommentsComponent, {
                        usagePattern: EditorUsagePattern.READ_ONLY,
                        height: 250,
                        onContentReady: (e) => {
                            // Custom code for content ready if needed
                            this.cdr.markForCheck(); // Mark for check after content is ready
                        }
                    });
                } catch (error) {
                    console.error('Error configuring standard disposition editor:', error);
                }
            }
            
            // Configure cause comments editor (editing)
            if (this.causeCommentsComponent) {
                try {
                    this.optimizedEditorService.configureEditor(this.causeCommentsComponent, {
                        usagePattern: EditorUsagePattern.COMMENTS,
                        height: 250,
                        debounceTime: 300,
                        onContentReady: (e) => {
                            this.cdr.markForCheck(); // Mark for check after content is ready
                        }
                    });
                } catch (error) {
                    console.error('Error configuring cause comments editor:', error);
                }
            }
            
            // Configure corrective action comments editor (editing)
            if (this.caCommentsComponent) {
                try {
                    this.optimizedEditorService.configureEditor(this.caCommentsComponent, {
                        usagePattern: EditorUsagePattern.COMMENTS,
                        height: 250,
                        debounceTime: 300,
                        onContentReady: (e) => {
                            this.cdr.markForCheck(); // Mark for check after content is ready
                        }
                    });
                } catch (error) {
                    console.error('Error configuring corrective action editor:', error);
                }
            }
            
            // Configure template selection comments editor (read-only)
            if (this.templateSelectCommentsComponent) {
                try {
                    this.optimizedEditorService.configureEditor(this.templateSelectCommentsComponent, {
                        usagePattern: EditorUsagePattern.READ_ONLY,
                        height: 250,
                        onContentReady: (e) => {
                            this.cdr.markForCheck(); // Mark for check after content is ready
                        }
                    });
                } catch (error) {
                    console.error('Error configuring template selection editor:', error);
                }
            }
        } catch (error) {
            console.error('Error in configureOptimizedHtmlEditors:', error);
        }
    }
    
    /**
     * ⚠️ EXAMPLE METHOD ONLY - DO NOT USE IN PRODUCTION ⚠️
     * 
     * This example method shows how to properly track subscriptions for cleanup.
     * In a real implementation, you should use EditorTemplateService instead.
     * 
     * @example
     * // PRODUCTION IMPLEMENTATION (use this instead):
     * loadTemplateData(templateId: string): void {
     *     // Use the proper service for template loading
     *     const subscription = this.editorTemplateService.getTemplateData(templateId)
     *         .subscribe({
     *             next: (data) => {
     *                 // Handle the data
     *                 this.templateContent = data.content;
     *                 this.cdr.markForCheck();
     *             },
     *             error: (error) => {
     *                 this.errorHandlingService.handleError(
     *                     'Failed to load template',
     *                     error,
     *                     'NcDiscrepancy'
     *                 );
     *                 this.cdr.markForCheck();
     *             }
     *         });
     *     
     *     // Add the subscription to our tracking array
     *     this.subscriptions.push(subscription);
     * }
     */
    exampleLoadTemplateData(templateId: string): void {
        console.warn(
            'EXAMPLE METHOD: This is for demonstration only and NOT for production use.\n' +
            'In production, use EditorTemplateService.getTemplateData() instead.'
        );
        
        // Example of adding a subscription to the subscription tracking array
        const subscription = this.optimizedEditorService.getTemplateData(templateId)
            .subscribe({
                next: (data) => {
                    // Handle the data
                    console.log('Template data loaded', data);
                    this.cdr.markForCheck(); // Mark for check after data update
                },
                error: (error) => {
                    console.error('Error loading template data', error);
                    this.cdr.markForCheck(); // Mark for check even on error
                }
            });
        
        // Add the subscription to our tracking array
        this.subscriptions.push(subscription);
    }
    
    /**
     * Clean up resources when component is destroyed
     */
    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
        this.subscriptions.forEach(subscription => {
            try {
                subscription.unsubscribe();
            } catch (error) {
                console.error('Error unsubscribing:', error);
            }
        });
        this.subscriptions = [];
    }
}