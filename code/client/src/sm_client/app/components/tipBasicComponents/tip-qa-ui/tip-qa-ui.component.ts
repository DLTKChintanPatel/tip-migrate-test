import { AfterViewInit, Component, Input, ViewChild} from '@angular/core';
import { GroupedSelectionOptions, TipQaDropDownSelectOptions, TipQaUiElement } from './tip-qa-ui.types';
import DataService from '../../../common/dataservice/dataService';
import {dateToFrmtDateDetailed} from '../../../utils/dateUtils'
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { DxDataGridComponent, DxHtmlEditorComponent } from 'devextreme-angular';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { Properties } from "devextreme/ui/html_editor";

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
    @ViewChild(DxHtmlEditorComponent) htmlEditorComponent: DxHtmlEditorComponent;

    tipSharedService: TipSharedService;
    
    constructor(dataService: DataService, tipSharedService :TipSharedService) {
        this.name = 'tipQaUi';
        this.vari = dataService.returnLanguage();
        this.tipSharedService = tipSharedService;
    }

    ngAfterViewInit(): void {
        if (this.getElementTypesWithTextArea().includes(this.element.elementType)) {
            this.setEditorConfig();
        }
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
        return this.isString(this.element.dropdownselection) ? this.element.dataSource[this.element.dropdownselection as string] : this.element.dropdownselection;
    }

    getElementTypesWithTextArea(): string[] {
        return ["attachmentbarWithTextarea", "textarea", "attachmentbarWithTextareaAndButton"];
    }

    setEditorConfig() {
        let editorConfig: Properties = {
            "height":        83,
            "valueType":     'html'
        };
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.element.ngChangeEvent && this.element.ngChangeEvent(new Event("text-change"), this.element)
                }
            });
        }
        editorConfig.onFocusIn = (e) => {
            this.helpModalListener(this.element.displayLabelID, this.element.helpdoc_key, this.element.helpdoc_key)
        }
        editorConfig.onFocusOut = (e) => {
            this.element.ngBlurEvent && this.element.ngBlurEvent(e.event, this.element)
        }
        setHtmlConfigToComponent(this.htmlEditorComponent, editorConfig);
    }
}
