import { Component, Input, OnInit, OnChanges, SimpleChanges, Output, EventEmitter} from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { triStateCheckBoxToggled } from '../../../../utils/dxUtils/dxCheckboxUtils'; 
import { TipQaUiElement } from '../tip-qa-ui.types';

@Component({
  selector: 'tip-qa-ui-check-box',
  templateUrl: './tip-qa-ui-check-box.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule
    ],})

export class TipQaUiCheckBoxComponent implements OnInit, OnChanges {
    @Input() isDisabled: boolean;
    @Input() value: string;
    @Input() element: TipQaUiElement;
    @Output() valueChange = new EventEmitter<string>();

    checkBoxValue: boolean;
    
    constructor() {
    }

    ngOnInit(): void {
        this.setCheckBoxValue();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes["value"]) {
          this.setCheckBoxValue();
        }
    }

    checkBoxToggled(event: Event): void {
        triStateCheckBoxToggled(event);
        this.value = this.checkBoxValue == null ? undefined : this.checkBoxValue ? "T" : "F";
        this.valueChange.emit(this.value);
        if (this.element.ngChangeEvent) {
            this.element.ngChangeEvent(event, this.element);
        }
        if (this.element.ngClickEvent) {
            this.element.ngClickEvent(event, this.element);
        }
        if (this.element.ngChangeCheckboxEvent) {
            this.element.ngChangeCheckboxEvent(event, this.element);
        }
    }

    setCheckBoxValue(): void {
        this.checkBoxValue = this.value == null ? undefined : 
            (this.value == "T") ? true : false;
        
    }
}
