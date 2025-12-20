import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import { GroupedSelectionOptions, TipQaDropDownSelectOptions, TipQaUiElement } from '../tip-qa-ui.types';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'tip-qa-ui-drop-down',
  templateUrl: './tip-qa-ui-drop-down.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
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

    constructor(private cdr: ChangeDetectorRef) {
    }

    ngOnInit(): void {
        this.setDropDownSelection();
        this.cdr.markForCheck();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes["dropDownSelection"]) {
          this.setDropDownSelection();
          this.cdr.markForCheck();
        }
        if (changes["element"] && this.element) {
          this.cdr.markForCheck();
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
                values: this.dropDownSelectionOptions.filter(d => d.group === group)
            }));
        }
    }

    dropDownHasGroups(): boolean {
        return this.groupedSelectionOptions && this.groupedSelectionOptions.length > 1;
    }

    onModelChange(event: any): void {
        if (this.element.ngChangeEvent) {
            this.element.ngChangeEvent(event, this.element);
        }
        // Trigger change detection for OnPush strategy
        this.cdr.markForCheck();
    }

    onEnterKey(event: any): void {
        if (event.keyCode == 13 && this.element.ngEnterEvent) {
            this.element.ngEnterEvent(event, this.element);
        }
        // Trigger change detection for OnPush strategy
        this.cdr.markForCheck();
    }

    onFocusEvent(): void {
        if (this.onFocus) {
            this.onFocus.emit();
        }
        // Trigger change detection for OnPush strategy
        this.cdr.markForCheck();
    }
}
