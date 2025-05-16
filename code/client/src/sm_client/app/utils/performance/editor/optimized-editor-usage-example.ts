/**
 * This file is an example of how to use the OptimizedEditorService
 * It is not meant to be imported or used directly
 */

import { Component, ViewChild, AfterViewInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { OptimizedEditorService } from './optimized-editor.service';
import { EditorUsagePattern } from './optimized-editor.types';

@Component({
    selector: 'app-example',
    template: `
        <dx-html-editor #readOnlyEditor [(value)]="displayContent" [readOnly]="true"></dx-html-editor>
        
        <dx-html-editor #editableEditor [(value)]="editableContent"></dx-html-editor>
        
        <dx-html-editor #commentsEditor [(value)]="commentsContent"></dx-html-editor>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExampleComponent implements AfterViewInit, OnDestroy {
    @ViewChild('readOnlyEditor') readOnlyEditor: DxHtmlEditorComponent;
    @ViewChild('editableEditor') editableEditor: DxHtmlEditorComponent;
    @ViewChild('commentsEditor') commentsEditor: DxHtmlEditorComponent;
    
    displayContent: string = '<p>This is read-only content for display.</p>';
    editableContent: string = '<p>This content can be edited.</p>';
    commentsContent: string = '';
    
    constructor(private editorService: OptimizedEditorService) {}
    
    ngAfterViewInit(): void {
        // Configure read-only editor
        this.editorService.configureEditor(this.readOnlyEditor, {
            usagePattern: EditorUsagePattern.READ_ONLY,
            height: 200
        });
        
        // Configure editable editor
        this.editorService.configureEditor(this.editableEditor, {
            usagePattern: EditorUsagePattern.BASIC_EDITING,
            debounceTime: 300
        });
        
        // Configure comments editor
        this.editorService.configureEditor(this.commentsEditor, {
            usagePattern: EditorUsagePattern.COMMENTS,
            debounceTime: 250
        });
    }
    
    ngOnDestroy(): void {
        // The service handles cleanup of registered editors automatically
        // No need to manually clean up resources
        console.log('Component destroyed');
    }
}