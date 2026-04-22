import { AfterViewInit, Component, Input, viewChild, ChangeDetectionStrategy, OnInit, OnDestroy, input, model, effect, ChangeDetectorRef, computed } from '@angular/core';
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
import { removeFontOnPasteFromHtml } from '../../../utils/dxUtils/dxHtmlUtils';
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

export class TipQaUiSignalComponent implements AfterViewInit, OnInit, OnDestroy {
    // ✨ Signal input for element (read-only from component perspective, but can mutate properties)
    element = input.required<TipQaUiElement>();
    refreshDataSource = input<number>();
    lang = input<any>(); // Accept both Map and plain object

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
    private htmlEditorInstance: dxHtmlEditor | null = null;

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
        // Signal-based initialization - effect() handles all change detection
        const el = this.element();
        if (el) {
            this.cdr.markForCheck();
        }
    }

    ngAfterViewInit(): void {
        const el = this.element();
        const grid = this.gridComponent();
        const attachBar = this.attachmentBarComponent();

        if (grid) el.dataGrid = grid;
        if (attachBar) el.attachmentBarComponent = attachBar;
        this.cdr.markForCheck();
        // ✨ No markForCheck needed with signals!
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
            // If dataSource is a signal function, call it to get the live value and track it reactively.
            // assignUILayoutDataBindSource sets element.dataSource = this["caLineItem"] (the signal fn),
            // so calling it here makes this computed a reactive dependency of that signal.
            const dataSource = typeof el.dataSource === 'function' ? el.dataSource() : el.dataSource;
            const list = dataSource?.[el.dropdownselection.toString()];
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
        // Always store the DevExtreme instance — independent of Quill initialization state.
        this.htmlEditorInstance = instance;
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

            // Write model synchronously; debounce only the change notification.
            // Root cause of cursor-reset-on-Enter: DevExtreme's own text-change handler calls
            // markForCheck() on its CDR, which causes Angular to re-evaluate [value] immediately.
            // If the model write is inside the 50ms debounce, [value] reads the STALE model value
            // → DevExtreme sees a different value → resets Quill content and cursor to position 0.
            // Fix: write el.dataSource[bindValue] synchronously so [value] always returns the
            // current editor content. Only delay the ngChangeEvent notification.
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    const el = this.element();
                    const currentValue = instance.option('value');
                    // Synchronous write — keeps [value] binding in sync with editor content
                    // so DevExtreme's equality check passes and cursor is preserved.
                    if (el && el.dataSource && el.bindValue) {
                        el.dataSource[el.bindValue] = currentValue;
                    }
                    // Debounce only the notification to avoid firing ngChangeEvent on every keystroke
                    clearTimeout(this.changeTimeout);
                    this.changeTimeout = setTimeout(() => {
                        const currentEl = this.element();
                        currentEl.ngChangeEvent && currentEl.ngChangeEvent(new Event("text-change"), currentEl);
                    }, 50);
                }
            });

            // Bug #2599197: Store DevExtreme instance so setupEmptyTableCleanup can clear via option() API
            quillInstane._dxInstance = instance;
            removeFontOnPasteFromHtml(quillInstane);

            // OnPush blocks [(value)] updates set programmatically — push directly into the DevExtreme instance.
            const el = this.element();
            if (el.zoomMemoEvent) {
                el.onZoomClose = (newValue: string) => {
                    instance.option('value', newValue);
                    // Directly update el.dataSource[bindValue] — template (onValueChanged) no longer handles this.
                    const currentEl = this.element();
                    if (currentEl && currentEl.dataSource && currentEl.bindValue) {
                        currentEl.dataSource[currentEl.bindValue] = newValue;
                    }
                    currentEl.ngChangeEvent && currentEl.ngChangeEvent(new Event('zoom-close'), currentEl);
                };
            }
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
    }

    /**
     * Directly update the DevExtreme html-editor value by calling instance.option() on the
     * stored instance. Bypasses Angular [value] binding (which OnPush can block for programmatic
     * updates) and survives element object recreation across loadUILayoutIdentification calls.
     */
    setHtmlEditorValue(value: string): void {
        if (this.htmlEditorInstance) {
            this.htmlEditorInstance.option('value', value);
        }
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

    // ✨ Handle attachments changed event from tip-attachment-bar
    // Called when attachments are loaded, saved, or deleted
    onAttachmentsChanged(attachments: any[]): void {
        // Mark component for check to ensure OnPush change detection runs
        // This ensures the attachment icons/badges are rendered properly
        this.cdr.markForCheck();
    }
}
