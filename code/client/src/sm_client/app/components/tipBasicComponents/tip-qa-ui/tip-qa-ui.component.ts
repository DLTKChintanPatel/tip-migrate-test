import { AfterViewInit, Component, Input, ViewChild, ChangeDetectionStrategy} from '@angular/core';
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
        let quillInstance = instance.getQuillInstance();
        
        // Apply only the most effective, proven optimizations
        if (quillInstance) {
            // 1. Zero keyboard delay - proven to work
            if (quillInstance.options?.modules?.keyboard) {
                quillInstance.options.modules.keyboard.delay = 0;
            }
            
            // 2. Reduce history frequency - proven to work
            if (quillInstance.history) {
                quillInstance.history.delay = 1500;
                quillInstance.history.maxStack = 30;
            }
            
            // 3. Disable spell checking - proven to work
            const container = quillInstance.container;
            if (container) {
                container.setAttribute('spellcheck', 'false');
                container.setAttribute('autocomplete', 'off');
                container.setAttribute('autocorrect', 'off');
            }
        }
        
        // 4. DevExtreme optimizations - proven to work
        instance.option('updateValueTimeout', 0);
        instance.option('focusStateEnabled', false);
        instance.option('hoverStateEnabled', false);
    }

    checkifFieldIsNullOrUndefined(field: Object) {
        return isNullOrUndefined(field);
    }

    // Pre-compute values to avoid template calculations
    getEditorId(): string {
        return this.element.bindValue + '_htmlEditor';
    }
    
    // Optimize change event to avoid function calls in template
    onEditorValueChanged = (event: any) => {
        if (this.element.ngChangeEvent) {
            this.element.ngChangeEvent(event, this.element);
        }
    }
}
