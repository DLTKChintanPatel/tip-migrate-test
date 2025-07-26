import { AfterViewInit, Component, Input, ViewChild, NgZone, OnDestroy, ChangeDetectorRef} from '@angular/core';
import { GroupedSelectionOptions, TipQaDropDownSelectOptions, TipQaUiElement } from './tip-qa-ui.types';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import {dateToFrmtDateDetailed} from '../../../utils/dateUtils'
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { DxDataGridComponent, DxHtmlEditorComponent } from 'devextreme-angular';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import dxHtmlEditor from "devextreme/ui/html_editor";
import { EventInfo } from 'devextreme/events';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { Subject } from 'rxjs';

@Component({
  selector: 'tip-qa-ui',
  templateUrl: './tip-qa-ui.html'
})

export class TipQaUiComponent implements AfterViewInit, OnDestroy {
    // Subject that emits when the component is destroyed
    private readonly destroy$ = new Subject<void>();
    // Set to track active debounce timers for cleanup
    private debounceTimers: Set<number> = new Set<number>();
    @Input() element: TipQaUiElement;
    @Input() lang: Map<string, string>;
    name: string;
    uniqueGroups: string[]; 
    groupedSelectionOptions: GroupedSelectionOptions[]; 
    dropDownSelectionOptions: TipQaDropDownSelectOptions[] = [];
    checkBoxValue: boolean;
    vari: Array<Map<string, string>>
    
    @ViewChild(TipAttachmentBarComponent) attachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild(GridComponent) gridComponent: GridComponent;
    
    constructor(
        private angularDataService: AngularDataService, 
        private tipSharedService: TipSharedService,
        private ngZone: NgZone,
        private cdr: ChangeDetectorRef
    ) {
        this.name = 'tipQaUi';
        this.vari = angularDataService.returnLanguage();
    }

    ngAfterViewInit(): void {
        this.element.dataGrid = this.gridComponent;
        this.element.attachmentBarComponent = this.attachmentBarComponent;
    }

    //Create listeners for the modal help and calls the help. Only one will run at a time (the last thing the user gets into focus).
    helpModalListener(name: string, helpPage: string, element: string) : void {
        this.tipSharedService.tipHelpModalService.helpModalListener(name, helpPage, element);
    }

    dateToFrmtDateDetailedCorrectHours(dateObj: Date) : string {
        return dateToFrmtDateDetailed(dateObj);
    }

    getElement() : TipQaUiElement {
        return this.element;
    }

    getElementId() : string|number {
        return this.element.id;
    }

    getGridInstance() : DxDataGridComponent["instance"] {
        return this.gridComponent.getGridInstance();
    }

    getAttachmentBarComponent() : TipAttachmentBarComponent {
        return this.attachmentBarComponent;
    }

    isString(value: any): boolean {
        return typeof value === 'string' || value instanceof String;
    }

    getDropDownList(): TipQaDropDownSelectOptions[]{
        return this.isString(this.element.dropdownselection) ? this.element.dataSource[this.element.dropdownselection.toString()] : this.element.dropdownselection;
    }

    getElementTypesWithTextArea(): string[] {
        return ["attachmentbarWithTextarea", "textarea", "attachmentbarWithTextareaAndButton"];
    }

    htmlEditorOnContentReady(e: EventInfo<dxHtmlEditor>) {
        // Simply set up a direct Quill text-change event handler
        // This provides debounced updates without introducing the recursive issues
        // that occur when trying to use RichTextEditorService with DevExtreme components
        const instance = e.component;
        if (!instance) return;
        
        const quillInstance = instance.getQuillInstance();
        if (!quillInstance) return;
        
        // Set up event handler with zone-aware implementation
        this.ngZone.runOutsideAngular(() => {
            // Set up debounced handler
            let debounceTimer: number | null = null;
            
            quillInstance.on('text-change', (delta: any, oldDelta: any, source: string) => {
                // Skip non-user changes
                if (source !== 'user') return;
                
                // Clear existing timer
                if (debounceTimer !== null) {
                    clearTimeout(debounceTimer);
                    this.debounceTimers.delete(debounceTimer);
                    debounceTimer = null;
                }
                
                // Set a new timer - this keeps processing outside Angular zone until needed
                const timerId = window.setTimeout(() => {
                    // Run UI updates in Angular zone
                    this.ngZone.run(() => {
                        // Add null check for this.element
                        if (this.element && this.element.ngChangeEvent) {
                            // Create event with original delta data to maintain compatibility
                            const changeEvent = new CustomEvent("text-change", {
                                detail: { delta, oldDelta, source }
                            });
                            this.element.ngChangeEvent(changeEvent, this.element);
                        }
                        // Ensure change detection runs
                        this.cdr.markForCheck();
                    });
                    // Remove from tracked timers when done
                    this.debounceTimers.delete(timerId);
                }, 200);
                
                // Track the timer for cleanup in ngOnDestroy
                this.debounceTimers.add(timerId);
                debounceTimer = timerId;
            });
        });
    }

    checkifFieldIsNullOrUndefined(field: Object) {
        return isNullOrUndefined(field);
    }
    
    /**
     * Clean up resources when component is destroyed
     */
    ngOnDestroy(): void {
        try {
            // Signal completion to all subscribers
            this.destroy$.next();
            this.destroy$.complete();
            
            // Clean up any active timers
            this.debounceTimers.forEach(timerId => {
                clearTimeout(timerId);
            });
            this.debounceTimers.clear();
            
            // Log cleanup for debugging
            console.debug(`TipQaUiComponent destroyed for ${this.element?.id || 'unknown element'}`);
        } catch (error) {
            console.error('Error during TipQaUiComponent cleanup', error);
        }
    }
}
