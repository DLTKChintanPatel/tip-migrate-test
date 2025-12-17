import { AfterViewInit, Component, Input, viewChild, ChangeDetectionStrategy, OnInit, OnDestroy, input, model, effect, ChangeDetectorRef, computed, DoCheck } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GroupedSelectionOptions, TipQaDropDownSelectOptions, TipQaUiElement } from './tip-qa-ui.types';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {dateToFrmtDateDetailed} from '../../../utils/dateUtils'
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { DxDataGridComponent } from 'devextreme-angular';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import dxHtmlEditor, { Properties } from "devextreme/ui/html_editor";
import { EventInfo } from 'devextreme/events';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { TipDateFieldModule } from '../tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipQaUiLabelComponent } from './tip-qa-ui-label/tip-qa-ui-label.component';
import { ValidationSetupComponent } from './validation-setup/validation-setup.component';
import { TipQaUiDropDownComponent } from './tip-qa-ui-drop-down/tip-qa-ui-drop-down.component';
import { TipQaUiCheckBoxComponent } from './tip-qa-ui-check-box/tip-qa-ui-check-box.component';

@Component({
  selector: 'tip-qa-ui',
  templateUrl: './tip-qa-ui.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        TipAttributeDirectivesModule,
        TipQaUiLabelComponent,
        ValidationSetupComponent,
        TipQaUiDropDownComponent,
        TipQaUiCheckBoxComponent
    ]
})

export class TipQaUiSignalComponent implements AfterViewInit, OnInit, OnDestroy, DoCheck {
    // ✨ Signal input for element (read-only from component perspective, but can mutate properties)
    element = input.required<TipQaUiElement>();
    refreshDataSource = input<boolean>();
    lang = input<Map<string, string>>();

    name = 'tipQaUi';
    uniqueGroups: string[];
    groupedSelectionOptions: GroupedSelectionOptions[];
    dropDownSelectionOptions: TipQaDropDownSelectOptions[] = [];
    checkBoxValue: boolean;

    // ✨ Signal ViewChild
    attachmentBarComponent = viewChild<TipAttachmentBarComponent>(TipAttachmentBarComponent);
    gridComponent = viewChild<GridComponent>(GridComponent);

    tipSharedService: TipSharedService;
    private changeTimeout: any;

    // Track previous values to detect mutations (matching TipQaUiComponent)
    private previousIsReadOnly: string | boolean | undefined;
    private previousIsVisible: string | boolean | undefined;
    private previousIsRequired: string | boolean | undefined;
    private previousElementValue: any;
    private previousAttachmentLen: number | undefined;

    constructor(angularDataService: AngularDataService, tipSharedService: TipSharedService, private cdr: ChangeDetectorRef) {
        this.tipSharedService = tipSharedService;
        // ✨ Effect for backward compatibility with components using old mutation pattern
        // With immutable signal updates, element() changes automatically trigger updates
        effect(() => {
            const el = this.element();
            this.refreshDataSource?.(); // Track optional refreshDataSource signal
            this.cdr.markForCheck(); // Ensure change detection runs
        });
    }

    ngOnInit(): void {
        // Initialize previous state on component init (matching TipQaUiComponent)
        const el = this.element();
        if (el) {
            this.updatePreviousState();
            this.cdr.markForCheck();
        }
    }

    ngDoCheck(): void {
        // Detect mutations to element properties (for backward compatibility with mutation-based code)
        // Matches the comprehensive state tracking from TipQaUiComponent
        const el = this.element();
        if (el) {
            const currentValue = this.getElementCurrentValue();
            const currentAttachmentLen = el.attachmentBarComponent?.coreComponent?.attachments?.length;

            const isReadOnlyChanged = this.previousIsReadOnly !== el.isReadOnly;
            const isVisibleChanged = this.previousIsVisible !== el.isVisible;
            const isRequiredChanged = this.previousIsRequired !== el.isRequired;
            const elementValueChanged = this.previousElementValue !== currentValue;
            const attachmentLenChanged = this.previousAttachmentLen !== currentAttachmentLen;

            if (isReadOnlyChanged || isVisibleChanged || isRequiredChanged || elementValueChanged || attachmentLenChanged) {
                this.previousIsReadOnly = el.isReadOnly;
                this.previousIsVisible = el.isVisible;
                this.previousIsRequired = el.isRequired;
                this.previousElementValue = currentValue;
                this.previousAttachmentLen = currentAttachmentLen;
                this.cdr.markForCheck();
            }
        }
    }

    private getElementCurrentValue(): any {
        const el = this.element();
        if (!el) return null;

        // Check the actual bound value in dataSource
        if (el.dataSource && el.bindValue) {
            return el.dataSource[el.bindValue];
        }

        // Fallback to other possible value properties
        return el.defaultValue || el.inputBindValue || null;
    }

    private updatePreviousState(): void {
        // Initialize all tracked state values
        const el = this.element();
        if (el) {
            this.previousIsReadOnly = el.isReadOnly;
            this.previousIsVisible = el.isVisible;
            this.previousIsRequired = el.isRequired;
            this.previousElementValue = this.getElementCurrentValue();
            this.previousAttachmentLen = el.attachmentBarComponent?.coreComponent?.attachments?.length;
        }
    }

    ngAfterViewInit(): void {
        const el = this.element();
        const grid = this.gridComponent();
        const attachBar = this.attachmentBarComponent();

        if (grid) el.dataGrid = grid;
        if (attachBar) el.attachmentBarComponent = attachBar;

        // Update state after view children are initialized (matching TipQaUiComponent)
        this.updatePreviousState();
    }

    ngOnDestroy(): void {
        if (this.changeTimeout) {
            clearTimeout(this.changeTimeout);
        }
    }

    //Create listeners for the modal help and calls the help. Only one will run at a time (the last thing the user gets into focus).
    helpModalListener(name: string, helpPage: string, element: string) : void {
        this.tipSharedService.tipHelpModalService.helpModalListener(name, helpPage, element);
    }

    dateToFrmtDateDetailedCorrectHours(dateObj: Date) : string {
        return dateToFrmtDateDetailed(dateObj);
    }

    getElement() : TipQaUiElement {
        return this.element();
    }

    getElementId() : string|number {
        return this.element().id;
    }

    getGridInstance() : DxDataGridComponent["instance"] {
        const grid = this.gridComponent();
        return grid ? grid.getGridInstance() : null;
    }

    getAttachmentBarComponent() : TipAttachmentBarComponent {
        return this.attachmentBarComponent();
    }

    isString(value: any): boolean {
        return typeof value === 'string' || value instanceof String;
    }

    // ✨ Computed signal for dropdown list - automatically tracks element() changes
    dropDownList = computed(() => {
        const el = this.element();
        // Optional: Track refreshDataSource for backward compatibility with non-immutable updates
        this.refreshDataSource?.();

        if (!el.dropdownselection) {
            return [];
        }

        if (this.isString(el.dropdownselection)) {
            // Access dataSource[dropdownselection] - will be reactive to element() changes
            const list = el.dataSource?.[el.dropdownselection.toString()];
            return list || [];
        }

        return el.dropdownselection as TipQaDropDownSelectOptions[];
    });

    // Keep for backwards compatibility (delegates to computed signal)
    getDropDownList(): TipQaDropDownSelectOptions[]{
        return this.dropDownList();
    }

    getElementTypesWithTextArea(): string[] {
        return ["attachmentbarWithTextarea", "textarea", "attachmentbarWithTextareaAndButton"];
    }

    htmlEditorOnContentReady(e: EventInfo<dxHtmlEditor>) {
        let instance = e.component;
        let quillInstane = instance.getQuillInstance();
        // Performance optimizations for faster typing
        if (quillInstane) {
            // Optimize Quill's update cycle for faster typing
            if (quillInstane.options && quillInstane.options.modules && quillInstane.options.modules.keyboard) {
                quillInstane.options.modules.keyboard.delay = 0;
            }

            // Reduce history overhead during typing
            if (quillInstane.history) {
                quillInstane.history.delay = 1000;
                quillInstane.history.maxStack = 50;
            }

            // Disable spell checking to reduce overhead
            const container = quillInstane.container;
            if (container) {
                container.setAttribute('spellcheck', 'false');
            }

            // Use debounced change detection to reduce excessive calls
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    // Debounce the change event to reduce excessive calls
                    clearTimeout(this.changeTimeout);
                    this.changeTimeout = setTimeout(() => {
                        const el = this.element();
                        el.ngChangeEvent && el.ngChangeEvent(new Event("text-change"), el);
                        // ✨ No markForCheck needed with signals!
                    }, 50); // Small delay to batch rapid typing
                }
            });
        }
    }

    checkifFieldIsNullOrUndefined(field: Object) {
        return isNullOrUndefined(field);
    }

    // ✨ Helper method to handle value changes with signals (replaces two-way binding)
    updateElementValue(newValue: any): void {
        const el = this.element();
        if (el && el.dataSource && el.bindValue) {
            el.dataSource[el.bindValue] = newValue;
        }
        // ✨ No markForCheck needed with signals!
    }

    // ✨ Helper to update element property directly
    updateElementProperty(property: string, newValue: any): void {
        const el = this.element();
        if (el) {
            el[property] = newValue;
        }
    }

    // ✨ Helper to update dataSource with custom property name (for checkboxgroup options,subElements, etc.)
    updateDataSourceProperty(propertyName: string, newValue: any): void {
        const el = this.element();
        if (el && el.dataSource && propertyName) {
            el.dataSource[propertyName] = newValue;
        }
    }

    // ✨ Helper to update element().bindValue2 (for intervalControl and other dual-value elements)
    updateElementValue2(newValue: any): void {
        const el = this.element();
        if (el && el.dataSource && el.bindValue2) {
            el.dataSource[el.bindValue2] = newValue;
        }
    }
}
