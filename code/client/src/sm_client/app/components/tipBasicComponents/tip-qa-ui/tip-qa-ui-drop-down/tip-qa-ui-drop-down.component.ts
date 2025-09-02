import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GroupedSelectionOptions, TipQaDropDownSelectOptions, TipQaUiElement } from '../tip-qa-ui.types';

@Component({
  selector: 'tip-qa-ui-drop-down',
  templateUrl: './tip-qa-ui-drop-down.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})

export class TipQaUiDropDownComponent implements OnInit, OnChanges {
    @Input() dropDownSelection: string | TipQaDropDownSelectOptions[];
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
        if (changes["dropDownSelection"]) {
          this.setDropDownSelection();
        }
    }

    setDropDownSelection(): void {
        if (this.dropDownSelection) {
            this.dropDownSelectionOptions = this.dropDownSelection as TipQaDropDownSelectOptions[];
            this.prepareGroupedByDropDownList();
        }
    }

    prepareGroupedByDropDownList(): void {
        if (this.dropDownSelectionOptions.length > 0 && 'group' in this.dropDownSelectionOptions[0]) {
            this.uniqueGroups = [...new Set((this.dropDownSelectionOptions as TipQaDropDownSelectOptions[]).map(item => item.group))];
            this.groupedSelectionOptions =  this.uniqueGroups.map(group => ({
                name: group,
                values: this.dropDownSelectionOptions.filter(d => d.group === group);
            }));
        }
    }

    dropDownHasGroups(): boolean {
        return this.groupedSelectionOptions && this.groupedSelectionOptions.length > 1;
    }
}
