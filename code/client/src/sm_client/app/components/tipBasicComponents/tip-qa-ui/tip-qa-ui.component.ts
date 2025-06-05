import { AfterViewInit, Component, Input, ViewChild} from '@angular/core';
import { GroupedSelectionOptions, TipQaDropDownSelectOptions, TipQaUiElement } from './tip-qa-ui.types';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import {dateToFrmtDateDetailed} from '../../../utils/dateUtils'
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { DxDataGridComponent } from 'devextreme-angular';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import dxHtmlEditor, { Properties } from "devextreme/ui/html_editor";
import { EventInfo } from 'devextreme/events';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';

@Component({
  selector: 'tip-qa-ui',
  templateUrl: './tip-qa-ui.html'
})

export class TipQaUiComponent implements AfterViewInit {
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

    tipSharedService: TipSharedService;
    
    constructor(angularDataService: AngularDataService, tipSharedService :TipSharedService) {
        this.name = 'tipQaUi';
        this.vari = angularDataService.returnLanguage();
        this.tipSharedService = tipSharedService;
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
        let instance = e.component;
        let quillInstane = instance.getQuillInstance();
        
        // Aggressive low-level optimizations for maximum speed
        if (quillInstane) {
            // 1. Direct DOM manipulation for fastest input response
            const editorElement = quillInstane.root || quillInstane.container?.querySelector('.ql-editor');
            if (editorElement) {
                // Bypass Quill's processing for input events
                editorElement.addEventListener('input', () => {
                    // Direct, immediate change event - bypassing Quill's processing
                    if (this.element.ngChangeEvent) {
                        this.element.ngChangeEvent(new Event("input"), this.element);
                    }
                }, { passive: true });
                
                // Optimize DOM element for performance
                editorElement.setAttribute('spellcheck', 'false');
                editorElement.setAttribute('autocomplete', 'off');
                editorElement.setAttribute('autocorrect', 'off');
                editorElement.setAttribute('autocapitalize', 'off');
                editorElement.style.outline = 'none';
                editorElement.style.willChange = 'contents';
            }
            
            // 2. Disable all Quill modules that slow down typing
            if (quillInstane.options && quillInstane.options.modules) {
                // Disable keyboard processing delays
                if (quillInstane.options.modules.keyboard) {
                    quillInstane.options.modules.keyboard.delay = 0;
                    quillInstane.options.modules.keyboard.bindings = {}; // Minimal bindings
                }
                
                // Disable clipboard processing
                if (quillInstane.options.modules.clipboard) {
                    quillInstane.options.modules.clipboard.matchVisual = false;
                    quillInstane.options.modules.clipboard.keepSelection = false;
                }
                
                // Disable history during typing for speed
                if (quillInstane.options.modules.history) {
                    quillInstane.options.modules.history.delay = 2000;
                    quillInstane.options.modules.history.maxStack = 20;
                }
            }
            
            // 3. Disable expensive Quill features
            if (quillInstane.history) {
                const originalRecord = quillInstane.history.record;
                quillInstane.history.record = function(changeDelta, oldDelta) {
                    // Only record history occasionally, not on every keystroke
                    if (Math.random() < 0.1) { // 10% chance to record history
                        return originalRecord.call(this, changeDelta, oldDelta);
                    }
                };
            }
            
            // 4. Optimize DevExtreme for fastest response
            instance.option('updateValueTimeout', 0);
            instance.option('valueChangeEvent', 'input'); // Most direct event
            instance.option('focusStateEnabled', false);
            instance.option('hoverStateEnabled', false);
            
            // 5. Minimal Quill event handling as fallback
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.element.ngChangeEvent && this.element.ngChangeEvent(new Event("text-change"), this.element);
                }
            });
        }
    }

    checkifFieldIsNullOrUndefined(field: Object) {
        return isNullOrUndefined(field);
    }
}
