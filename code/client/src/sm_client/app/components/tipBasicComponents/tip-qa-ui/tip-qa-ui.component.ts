import { Component, Input, OnInit, ViewChild} from '@angular/core';
import { GroupedSelectionOptions, TipQaDropDownSelectOptions, TipQaUiElement } from './tip-qa-ui.types';
import { triStateCheckBoxToggled } from '../../../utils/dxUtils/dxCheckboxUtils'; 
import DataService from '../../../common/dataservice/dataService';
import {dateToFrmtDateDetailed} from '../../../utils/dateUtils'
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { DxDataGridComponent, DxHtmlEditorComponent } from 'devextreme-angular';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';

@Component({
  selector: 'tip-qa-ui',
  templateUrl: './tip-qa-ui.html'
})

export class TipQaUiComponent implements OnInit{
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
    
    constructor(dataService: DataService, tipSharedService :TipSharedService) {
        this.name = 'tipQaUi';
        this.vari = dataService.returnLanguage();
        this.tipSharedService = tipSharedService;
    }

    ngOnInit(): void {
        this.setCheckBoxValue();
    }

    //Create listeners for the modal help and calls the help. Only one will run at a time (the last thing the user gets into focus).
    helpModalListener(name: string, helpPage: string, element: string) : void {
        this.tipSharedService.tipHelpModalService.helpModalListener(name, helpPage, element);
    }
    
    checkBoxToggled(event: Event): void {
        triStateCheckBoxToggled(event);
        this.element.dataSource[this.element.bindValue] = this.checkBoxValue == null ? undefined : this.checkBoxValue ? "T" : "F";
        if (this.element.ngChangeEvent) {
            this.element.ngChangeEvent(event, this.element);
        }
        if (this.element.ngClickEvent) {
            this.element.ngClickEvent(event, this.element);
        }

    }

    setCheckBoxValue(): void {
        if (this.element.elementType.includes("checkbox")) {
            this.checkBoxValue = this.element.dataSource[this.element.bindValue] == null ? undefined : 
                (this.element.dataSource[this.element.bindValue] == "T" || this.element.dataSource[this.element.bindValue] == true) ? true : false;
        }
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
}
