import { AfterViewInit, Component, Input, ViewChild} from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GroupedSelectionOptions, TipQaDropDownSelectOptions, TipQaUiElement } from './tip-qa-ui.types';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {dateToFrmtDateDetailed} from '../../../utils/dateUtils'
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { DxDataGridComponent } from 'devextreme-angular';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import dxHtmlEditor from "devextreme/ui/html_editor";
import { EventInfo } from 'devextreme/events';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { TipDateFieldModule } from '../tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipQaUiLabelComponent } from './tip-qa-ui-label/tip-qa-ui-label.component';
import { ValidationSetupComponent } from './validation-setup/validation-setup.component';
import { TipQaUiDropDownComponent } from './tip-qa-ui-drop-down/tip-qa-ui-drop-down.component';
import { TipQaUiCheckBoxComponent } from './tip-qa-ui-check-box/tip-qa-ui-check-box.component';

@Component({
  selector: 'tip-qa-ui',
  templateUrl: './tip-qa-ui.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        TipAttributeDirectivesModule,
        TipQaUiLabelComponent,
        ValidationSetupComponent,
        TipQaUiDropDownComponent,
        TipQaUiCheckBoxComponent
    ]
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
        return this.isString(this.element.dropdownselection) ? this.element.dataSource[this.element.dropdownselection.toString()] : this.element.dropdownselection as TipQaDropDownSelectOptions[];
    }

    getElementTypesWithTextArea(): string[] {
        return ["attachmentbarWithTextarea", "textarea", "attachmentbarWithTextareaAndButton"];
    }

    htmlEditorOnContentReady(e: EventInfo<dxHtmlEditor>) {
        let instance = e.component;
        let quillInstane = instance.getQuillInstance();
        quillInstane.on('text-change', (delta, oldDelta, source) => {
            if (source == 'user') {
                this.element.ngChangeEvent && this.element.ngChangeEvent(new Event("text-change"), this.element)
            }
        });
    }

    checkifFieldIsNullOrUndefined(field: Object) {
        return isNullOrUndefined(field);
    }
}
