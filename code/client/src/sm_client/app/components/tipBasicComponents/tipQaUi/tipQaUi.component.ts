import { Component, Inject, Input, OnInit, ViewChild} from '@angular/core';
import { showHelpForm } from '../../common/modalHelpDoc/helpForm.controller';
import { GroupedSelectionOptions, TipQaDropDownSelectOptions, TipQaUiElement } from './tipQaUi.types';
import { triStateCheckBoxToggled } from '../../../utils/dxUtils/dxCheckboxUtils'; 
import DataService from '../../../common/dataservice/dataService';
import {dateToFrmtDateDetailed} from '../../../utils/dateUtils'
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { DxDataGridComponent, DxHtmlEditorComponent } from 'devextreme-angular';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';

var currentElement: string = "";      //Used in helpModalListener() to hold the current listener. Used to check with a local var, so only one will listen runs at once.

@Component({
  selector: 'tip-qa-ui',
  templateUrl: './tipQaUi.html'
})

export class TipQaUiComponent implements OnInit{
    @Input() element: TipQaUiElement;
    @Input() lang: any;
    @Input() pageScope: any;
    name: string;
    rootScope: any;
    uniqueGroups: string[]; 
    groupedSelectionOptions: GroupedSelectionOptions[]; 
    dropDownSelectionOptions: TipQaDropDownSelectOptions[] = [];
    checkBoxValue: boolean;
    vari: Array<Map<string, string>>
    
    @ViewChild(TipAttachmentBarComponent) attachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild(GridComponent) gridComponent: GridComponent;

    tipSharedService: TipSharedService;
    
    constructor(@Inject('$rootScope') rootScope: any, dataService: DataService, tipSharedService :TipSharedService) {
        this.name = 'tipQaUi';
        this.rootScope = rootScope;
        this.vari = dataService.returnLanguage();
        this.tipSharedService = tipSharedService;
    }

    ngOnInit(): void {
        this.setDropDownSelection();
        this.setCheckBoxValue();
    }

    //Create listeners for the modal help and calls the help. Only one will run at a time (the last thing the user gets into focus).
    helpModalListener(name: string, helpPage: string, element: string) : void {
        this.tipSharedService.tipHelpModalService.helpModalListener(name, helpPage, element);
    }

    setDropDownSelection(): void {
        if (this.element.dropdownselection) {
            if (this.isString(this.element.dropdownselection)) {
                if (this.element.dataSource[this.element.dropdownselection as string] && this.element.dataSource[this.element.dropdownselection as string].length > 0) {
                    this.dropDownSelectionOptions = this.element.dataSource[this.element.dropdownselection as string];
                }
            } else {
                this.dropDownSelectionOptions = this.element.dropdownselection as TipQaDropDownSelectOptions[];
            }
            this.prepareGroupedByDropDownList();
        }
    }

    prepareGroupedByDropDownList(): void {
        if (this.dropDownSelectionOptions.length > 0 && 'group' in this.dropDownSelectionOptions[0]) {
            this.uniqueGroups = [...new Set((this.dropDownSelectionOptions as TipQaDropDownSelectOptions[]).map(item => item.group))];
            this.groupedSelectionOptions =  this.uniqueGroups.map(group => ({
                name: group,
                values: this.dropDownSelectionOptions.filter(d => d.group === group)
            }));
        }
    }

    dropDownHasGroups(): boolean {
        return this.groupedSelectionOptions && this.groupedSelectionOptions.length > 1;
    }

    isString(value: any): boolean {
        return typeof value === 'string' || value instanceof String;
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
