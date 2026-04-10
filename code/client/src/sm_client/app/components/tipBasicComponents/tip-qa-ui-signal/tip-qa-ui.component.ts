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
    private isUserEditing = false; // true while user is actively typing (between text-change and debounce commit)

    constructor(angularDataService: AngularDataService, tipSharedService: TipSharedService, private cdr: ChangeDetectorRef) {
        this.tipSharedService = tipSharedService;
        // ✨ Effect for backward compatibility with components using old mutation pattern
        // With immutable signal updates, element() changes automatically trigger updates
        effect(() => {
            const el = this.element();
            this.refreshDataSource?.(); // Track optional refreshDataSource signal

            this.cdr.markForCheck(); // Ensure change detection runs

            // When element changes (e.g., different record loaded), push the new value
            // directly into the stored DevExtreme instance so the editor reflects the
            // new record without relying on the [value] template binding (which was
            // removed because it resets the Quill cursor on every CD cycle).
            // Guard: skip while user is actively typing — dataSource hasn't been updated
            // by the debounce yet, so its value is stale and would overwrite what the user typed.
            if (this.htmlEditorInstance && !this.isUserEditing && el?.dataSource && el?.bindValue) {
                const newValue = el.dataSource[el.bindValue] || '';
                const currentValue = this.htmlEditorInstance.option('value');
                if (newValue !== currentValue) {
                    this.htmlEditorInstance.option('value', newValue);
                }
            }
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
        // Always store the DevExtreme instance — independent of Quill initialization state.
        this.htmlEditorInstance = instance;

        // Set initial value directly — [value] binding removed from template because
        // Angular CD calling the DevExtreme @Input setter triggers setHTML() on every
        // cycle, resetting the Quill cursor to position 0 while the user types.
        const el = this.element();
        if (el?.dataSource && el?.bindValue) {
            instance.option('value', el.dataSource[el.bindValue] || '');
        }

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
                    // Mark editing in-progress so the effect doesn't overwrite the editor
                    // with stale dataSource value while the debounce hasn't committed yet.
                    this.isUserEditing = true;
                    clearTimeout(this.changeTimeout);
                    this.changeTimeout = setTimeout(() => {
                        const el = this.element();
                        const currentValue = instance.option('value');
                        // Write typed value directly to el.dataSource[bindValue].
                        // Template (valueChange)/(onValueChanged) handlers have been removed because
                        // they fire for BOTH user typing AND programmatic [value] binding changes
                        // (e.g., after bindDataToScreen), causing spurious dataSource overwrites.
                        if (el && el.dataSource && el.bindValue) {
                            el.dataSource[el.bindValue] = currentValue;
                        }
                        el.ngChangeEvent && el.ngChangeEvent(new Event("text-change"), el);
                        // Clear flag after commit — effect may now safely update the editor
                        // for external record changes (newValue !== currentValue guard still applies).
                        this.isUserEditing = false;
                    }, 50); // Small delay to batch rapid typing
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
