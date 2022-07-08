import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import { GroupedSelectionOptions, TipQaDropDownSelectOptions, TipQaUiElement } from '../tip-qa-ui.types';

@Component({
  selector: 'tip-qa-ui-drop-down',
  templateUrl: './tip-qa-ui-drop-down.html'
})

export class TipQaUiDropDownComponent implements OnInit, OnChanges {
    @Input() dropDownSelection: string | TipQaDropDownSelectOptions[];
    @Input() dataSource: any;
    @Input() element: TipQaUiElement;
    @Input() multiple: boolean = false;
    @Output() onFocus = new EventEmitter();
    name: string;
    uniqueGroups: string[]; 
    groupedSelectionOptions: GroupedSelectionOptions[]; 
    dropDownSelectionOptions: TipQaDropDownSelectOptions[] = [];
    
    constructor() {
    }

    ngOnInit(): void {
        this.setDropDownSelection();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes["dropDownSelection"] || changes["dataSource"]) {
          this.setDropDownSelection();
        }
    }

    setDropDownSelection(): void {
        if (this.dropDownSelection) {
            if (this.isString(this.dropDownSelection)) {
                if (this.dataSource[this.dropDownSelection as string] && this.dataSource[this.dropDownSelection as string].length > 0) {
                    this.dropDownSelectionOptions = this.dataSource[this.dropDownSelection as string];
                }
            } else {
                this.dropDownSelectionOptions = this.dropDownSelection as TipQaDropDownSelectOptions[];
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
}
