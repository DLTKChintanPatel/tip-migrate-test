import { Component, Inject, Input, OnInit, ViewChild} from '@angular/core';
import { showHelpForm } from '../../common/modalHelpDoc/helpForm.controller';
import { GroupedSelectionOptions, TipQaDropDownSelectOptions, TipQaUiElement } from './tipQaUi.types';
import { triStateCheckBoxToggled } from '../../../utils/dxUtils/dxCheckboxUtils'; 
import DataService from '../../../common/dataservice/dataService';
import {dateToFrmtDateDetailed} from '../../../utils/dateUtils'
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { DxDataGridComponent, DxHtmlEditorComponent } from 'devextreme-angular';
import { GridComponent } from '../grid/grid.component';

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
    
    constructor(@Inject('$rootScope') rootScope: any, dataService: DataService) {
        this.name = 'tipQaUi';
        this.rootScope = rootScope;
        this.vari = dataService.returnLanguage();
    }

    ngOnInit(): void {
        this.setDropDownSelection();
        this.setCheckBoxValue();
    }

    //Create listeners for the modal help and calls the help. Only one will run at a time (the last thing the user gets into focus).
    helpModalListener(name: string, helpPage: string, element: string) : void {
        let scope = this.rootScope;    //The current scope.
        var map = { "18": false, "112": false };    //The keys Alt (18) and F1 (112).

        function helpEventListener(e) {
            if (currentElement == element) {      //If false then the user clicked on more then one thing.
                if (e.keyCode in map) {
                    map[e.keyCode] = true;

                    if (map[18] && map[112]) {
                        map[18] = false;
                        map[112] = false;

                        var id = "";        //Holds the id of the html tag to regain focus after the modal closes, if one is present.

                        try {
                            if (e.target.id != null && e.target.id.trim() != "") {      //If an id exists. If not then no focus will be set.
                                if (e.target.id != "helpmodal") {       //This makes sure the modal id does not try to gain focus.
                                    id = e.target.id;
                                }
                            }
                        } catch (ex) {
                            //
                        }

                        showHelpForm(this, name, helpPage, scope, id);
                        scope.$apply();
                    }
                }
            } else {
                document.removeEventListener("keydown", helpEventListener);
            }
        }

        function helpEventListenerKeyup(e) {    //Resets the keys to false when they are not currently pussed down.
            map[18] = false;
            map[112] = false;
        }

        if (currentElement != element) {      //Used to check for multiple of the same listeners are trying to run. Like holding down keys to repeatedly run more of them.
            currentElement = element;         //The checker for only the last thing in focus and only one modal.

            document.addEventListener("keydown", helpEventListener);
            document.addEventListener("keyup", helpEventListenerKeyup);
        }

        if (scope) {
            scope.$on('$destroy', () => {       //Destroy any listeners when a new page is loaded.
                document.removeEventListener("keydown", helpEventListener);
                document.removeEventListener("keyup", helpEventListenerKeyup);
                map = null;
                currentElement = "";      //If this is not here when the user gets focus of something, leaves the page, and comes back, they will not be able to
            });                                                     //create a listiner right off the bat without gaining focus of something else before it.
        }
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
