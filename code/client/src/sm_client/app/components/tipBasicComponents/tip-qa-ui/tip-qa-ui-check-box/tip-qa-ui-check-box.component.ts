import { Component, Input, OnInit, OnChanges, SimpleChanges, Output, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import { triStateCheckBoxToggled } from '../../../../utils/dxUtils/dxCheckboxUtils';
import { TipQaUiElement } from '../tip-qa-ui.types';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'tip-qa-ui-check-box',
  templateUrl: './tip-qa-ui-check-box.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule
    ]
})

export class TipQaUiCheckBoxComponent implements OnInit, OnChanges {
    @Input() isDisabled: boolean;
    @Input() value: string;
    @Input() element: TipQaUiElement;
    @Output() valueChange = new EventEmitter<string>();

    checkBoxValue: boolean;

    constructor(private cdr: ChangeDetectorRef) {
    }

    ngOnInit(): void {
        this.setCheckBoxValue();
        this.cdr.markForCheck();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes["value"]) {
          this.setCheckBoxValue();
          this.cdr.markForCheck();
        }
        if (changes["element"] && this.element) {
          this.cdr.markForCheck();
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
        // Trigger change detection for OnPush strategy
        this.cdr.markForCheck();
    }

    setCheckBoxValue(): void {
        this.checkBoxValue = this.value == null ? undefined :
            (this.value == "T") ? true : false;
        this.cdr.markForCheck();
    }
}
