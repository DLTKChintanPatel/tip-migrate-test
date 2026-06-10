import { Component, input, output, computed, ChangeDetectionStrategy } from '@angular/core';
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
export class TipQaUiDropDownComponent {
    // ✨ Signal inputs
    dropDownSelection = input<string | TipQaDropDownSelectOptions[]>();
    element = input.required<TipQaUiElement>();
    multiple = input<boolean>(false);

    // ✨ Signal output
    onFocus = output<void>();

    // ✨ Computed: Derive dropDownSelectionOptions from input
    dropDownSelectionOptions = computed(() => {
        const selection = this.dropDownSelection();
        return selection ? selection as TipQaDropDownSelectOptions[] : [];
    });

    // ✨ Computed: Derive grouped data from options
    private groupedData = computed(() => {
        const options = this.dropDownSelectionOptions();

        if (options.length > 0 && 'group' in options[0]) {
            const uniqueGroups = [...new Set(options.map(item => item.group))];
            const groupedSelectionOptions = uniqueGroups.map(group => ({
                name: group,
                values: options.filter(d => d.group === group)
            }));

            return { uniqueGroups, groupedSelectionOptions };
        }

        return { uniqueGroups: [] as string[], groupedSelectionOptions: [] as GroupedSelectionOptions[] };
    });

    // ✨ Computed: Extract grouped selection options
    groupedSelectionOptions = computed(() => this.groupedData().groupedSelectionOptions);

    // ✨ Computed: Check if dropdown has groups
    dropDownHasGroups = computed(() => {
        const grouped = this.groupedSelectionOptions();
        return grouped && grouped.length > 1;
    });

    onModelChange(event: any): void {
        const el = this.element();
        el.dataSource[el.bindValue] = event;
        if (el.ngChangeEvent) {
            el.ngChangeEvent(event, el);
        }
        // ✨ No markForCheck needed with signals!
    }

    onEnterKey(event: any): void {
        const el = this.element();
        if (event.keyCode == 13 && el.ngEnterEvent) {
            el.ngEnterEvent(event, el);
        }
        // ✨ No markForCheck needed with signals!
    }

    onFocusEvent(): void {
        this.onFocus.emit();
        // ✨ No markForCheck needed with signals!
    }
}
