import { Component, input, output, effect, model, signal, ChangeDetectionStrategy } from '@angular/core';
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
export class TipQaUiCheckBoxComponent {
    // ✨ Signal inputs
    isDisabled = input<boolean>();
    element = input.required<TipQaUiElement>();

    // ✨ Two-way binding signal (component modifies this)
    value = model<string>();

    // ✨ Signal output
    valueChange = output<string>();

    // ✨ Internal state signal (for DevExtreme one-way binding)
    checkBoxValue = signal<boolean | undefined>(undefined);

    constructor() {
        // ✨ Effect to sync value (string "T"/"F") → checkBoxValue (boolean)
        effect(() => {
            const val = this.value();
            const expectedBoolValue = val == null ? undefined : val == "T" ? true : false;

            // ✅ Only update if checkBoxValue would actually change (prevents unnecessary updates)
            if (this.checkBoxValue() !== expectedBoolValue) {
                this.checkBoxValue.set(expectedBoolValue);
            }
        });
    }

    checkBoxToggled(e: any): void {
        // DevExtreme event object: { event, value, previousValue, component, element }
        triStateCheckBoxToggled(e.event);

        // ✨ Get new value from DevExtreme event
        const newBoolValue = e.value;
        this.checkBoxValue.set(newBoolValue);

        // Convert boolean → string "T"/"F"
        const stringValue = newBoolValue == null ? undefined : newBoolValue ? "T" : "F";

        // ✨ Update model signal (updates parent via two-way binding)
        this.value.set(stringValue);

        // ✨ Emit output for compatibility
        this.valueChange.emit(stringValue);

        // Call element callbacks if defined
        const el = this.element();
        if (el.ngChangeEvent) {
            el.ngChangeEvent(e.event, el);
        }
        if (el.ngClickEvent) {
            el.ngClickEvent(e.event, el);
        }
        if (el.ngChangeCheckboxEvent) {
            el.ngChangeCheckboxEvent(e.event, el);
        }
        // ✨ No markForCheck needed with signals!
    }
}
