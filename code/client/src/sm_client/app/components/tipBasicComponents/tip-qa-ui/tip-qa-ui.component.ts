import { AfterViewInit, Component, Input, ViewChild, ChangeDetectionStrategy, ChangeDetectorRef, OnChanges, SimpleChanges, OnInit, OnDestroy, DoCheck, input } from "@angular/core";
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
import { removeFontOnPasteFromHtml } from '../../../utils/dxUtils/dxHtmlUtils';
import { setupEditorLinkHandlers } from '../../../utils/dxUtils/dxHtmlUtils';

/**
 * BUG FIX: Part Number Quick Find - Numeric validation error on first character entry
 *
 * ISSUE: When changing from "Sequence Number" (numeric field) to "Part Number" (text field)
 * in Quick Find, typing the first character (e.g., 'f') would trigger error:
 * "Numeric field has an invalid numeric format"

 * FIX: Added elementType to TipQaUiState interface so ngDoCheck properly detects when
 * elementType changes and triggers DOM re-rendering via markForCheck().
 */
interface TipQaUiState {
    elementValue: any;
    readOnlyState: any;
    attachmentLen: any;
    isVisible: any;
    drawRedBorder: any;
    elementType: string;  // BUG FIX: Track elementType changes for OnPush change detection
    isRequired: boolean | string;  // BUG FIX: Track isRequired changes for OnPush change detection
    dropdownSelectionLength: number;  // BUG FIX: Track dropdown list length so OnPush re-renders when async siteCodeList populates
    subElementValues: string;  // BUG FIX [2620747]: Track recordAsset subElement currentValues for OnPush change detection
    subElementsLength: number | null;  // BUG FIX: Track subElements population so OnPush re-renders when async getGUiAssetSpecData populates recordAsset groups
    startTimeValue: any;  // BUG FIX: Track bindValue2 (Start Time) so OnPush re-renders after async stamp handler sets the value
    endTimeValue: any;    // BUG FIX: Track bindValue3 (End Time) so OnPush re-renders after async stamp handler sets the value
}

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

export class TipQaUiComponent implements AfterViewInit, OnChanges, OnInit, OnDestroy, DoCheck {
    @Input() element: TipQaUiElement;
    @Input() refreshDataSource: number;  // BUG FIX [2620747]: Trigger markForCheck when data reloads (e.g. after async getSavedElementsData)
    lang = input<Map<string, string>>();
    name: string;
    uniqueGroups: string[];
    groupedSelectionOptions: GroupedSelectionOptions[];
    dropDownSelectionOptions: TipQaDropDownSelectOptions[] = [];
    checkBoxValue: boolean;

    @ViewChild(TipAttachmentBarComponent) attachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild(GridComponent) gridComponent: GridComponent;

    tipSharedService: TipSharedService;
    private changeTimeout: any;
    // BUG FIX: Initialize elementType in previousState to enable change detection
    private previousState: TipQaUiState = {
        elementValue: null,
        readOnlyState: null,
        attachmentLen: null,
        elementType: null,  // BUG FIX: Track elementType changes
        dropdownSelectionLength: 0,  // BUG FIX: Track dropdown list length changes
        isRequired: null,  // BUG FIX: Track isRequired changes
        isVisible: null,
        drawRedBorder: null,
        subElementValues: null,  // BUG FIX [2620747]: Track recordAsset subElement currentValues
        subElementsLength: null,  // BUG FIX: Track subElements population
        startTimeValue: null,  // BUG FIX: Track start time changes for timeControlled
        endTimeValue: null     // BUG FIX: Track end time changes for timeControlled
    };

    constructor(angularDataService: AngularDataService, tipSharedService: TipSharedService, private cdr: ChangeDetectorRef) {
        this.name = 'tipQaUi';
        this.tipSharedService = tipSharedService;
    }

    ngOnInit(): void {
        if (this.element) {
            this.updatePreviousState();
            this.cdr.markForCheck();
        }
    }

    ngAfterViewInit(): void {
        this.element.dataGrid = this.gridComponent;
        this.element.attachmentBarComponent = this.attachmentBarComponent;
        this.updatePreviousState();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['refreshDataSource']) {
            // BUG FIX [2620747]: refreshDataSource increments when async data loads (e.g. getSavedElementsData).
            // Calling markForCheck() here ensures OnPush re-evaluates the template so subElement.currentValue is shown.
            this.cdr.markForCheck();
        }
        if (changes['element']) {
            this.updatePreviousState();
            this.cdr.markForCheck();
        }
    }

    ngDoCheck(): void {
        const currentState = this.getCurrentState();
        if (this.hasStateChanged(currentState)) {
            this.previousState = currentState;
            this.cdr.markForCheck();
        }
    }

    ngOnDestroy(): void {
        if (this.changeTimeout) {
            clearTimeout(this.changeTimeout);
        }
    }

    private getElementCurrentValue(): any {
        if (!this.element) return null;

        // Check the actual bound value in dataSource
        if (this.element.dataSource && this.element.bindValue) {
            return this.element.dataSource[this.element.bindValue];
        }

        // Fallback to other possible value properties
        return this.element.defaultValue || this.element.inputBindValue || null;
    }

    //Create listeners for the modal help and calls the help. Only one will run at a time (the last thing the user gets into focus).
    helpModalListener(name: string, helpPage: string, element: string) : void {
        this.tipSharedService.tipHelpModalService.helpModalListener(name, helpPage, element);
    }

    dateToFrmtDateDetailedCorrectHours(dateObj: Date) : string {
        return dateToFrmtDateDetailed(dateObj);
    }

    getElement() : TipQaUiElement {
        return this.element;
    }

    getElementId() : string|number {
        return this.element.id;
    }

    getGridInstance() : DxDataGridComponent["instance"] {
        return this.gridComponent.getGridInstance();
    }

    getAttachmentBarComponent() : TipAttachmentBarComponent {
        return this.attachmentBarComponent;
    }

    isString(value: any): boolean {
        return typeof value === 'string' || value instanceof String;
    }

    getDropDownList(): TipQaDropDownSelectOptions[]{
        return this.isString(this.element.dropdownselection) ? this.element.dataSource[this.element.dropdownselection.toString()] : this.element.dropdownselection as TipQaDropDownSelectOptions[];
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

            const editorContent = container != null ? container.querySelector('.ql-editor') : null;
            if (editorContent) {
                setupEditorLinkHandlers(editorContent, () => instance.option('readOnly'));
            }

            // Use debounced change detection to reduce excessive calls
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    // Debounce the change event to reduce excessive calls
                    clearTimeout(this.changeTimeout);
                    this.changeTimeout = setTimeout(() => {
                        this.element.ngChangeEvent && this.element.ngChangeEvent(new Event("text-change"), this.element);
                        this.cdr.markForCheck();
                    }, 50); // Small delay to batch rapid typing
                }
            });

            // Bug CP8: Office table addMatcher — paste-only guard.
            // The matcher zeroes out Office table element deltas to prevent
            // TableBody2.optimize crashing during DX's paste handling.
            // CRITICAL: _inOfficePaste flag ensures this ONLY fires during paste,
            // not during option('value', savedHtml) / data loading — otherwise
            // previously-saved tables with class="MsoTableGrid" or class="xl65"
            // load blank in production.
            if (quillInstane.clipboard && !quillInstane.clipboard._tipOfficeMatcherInstalled) {
                quillInstane.clipboard._tipOfficeMatcherInstalled = true;

                // COLGROUP/COL: always zero out — safe to do even during data loading because
                // COLGROUP carries only column-width hints, not cell data.  Without this,
                // option('value', savedHtml) on old DB rows with <colgroup> crashes
                // TableBody2.optimize ("Cannot read properties of undefined ('tableheight')").
                ['COLGROUP', 'COL'].forEach(tag => {
                    quillInstane.clipboard.addMatcher(tag, (_node: Element, delta: any) => {
                        delta.ops = [];
                        return delta;
                    });
                });

                // TABLE/TR/TD with Mso/xl class names: zero out ONLY during paste so the
                // delta is empty and the setTimeout DOM-injection fallback takes over.
                // During data loading (_inOfficePaste=false) these pass through so existing
                // saved tables with MsoTableGrid/xl65 class names are still visible in PRD.
                const officeTableTags = ['TABLE', 'TBODY', 'THEAD', 'TFOOT', 'TR', 'TD', 'TH'];
                officeTableTags.forEach(tag => {
                    quillInstane.clipboard.addMatcher(tag, (node: Element, delta: any) => {
                        if (!quillInstane.clipboard._inOfficePaste) return delta;
                        const style = node.getAttribute('style') || '';
                        const cls = node.getAttribute('class') || '';
                        if (style.includes('mso-') || cls.includes('Mso') || /\bxl\d/.test(cls)) {
                            delta.ops = [];
                            return delta;
                        }
                        return delta;
                    });
                });
            }

            // Bug #2599197: Component-aware paste fallback (see signal version for full comment).
            // Sets _tipPasteFallbackInstalled to prevent setupEmptyTableCleanup installing its own.
            if (quillInstane.root && !quillInstane.root._tipPasteFallbackInstalled) {
                quillInstane.root._tipPasteFallbackInstalled = true;
                let _capturedPasteHtml = '';
                let _tableCountBeforePaste = 0;
                quillInstane.root.addEventListener('paste', (e: ClipboardEvent) => {
                    _capturedPasteHtml = e.clipboardData?.getData('text/html') || '';
                    _tableCountBeforePaste = quillInstane.root.querySelectorAll('table').length;
                    // Set paste flag so addMatcher knows it's active during a paste
                    // (not during option('value') data-loading calls).
                    if (_capturedPasteHtml.includes('mso-') ||
                        _capturedPasteHtml.includes('MsoTable') ||
                        /\bxl\d+/.test(_capturedPasteHtml)) {
                        quillInstane.clipboard._inOfficePaste = true;
                    }
                }, true);
                quillInstane.root.addEventListener('paste', () => {
                    const pasteHtml = _capturedPasteHtml;
                    const tableCountBefore = _tableCountBeforePaste;
                    if (!pasteHtml.includes('<table')) {
                        quillInstane.clipboard._inOfficePaste = false; // no table — clear flag
                        return;
                    }
                    setTimeout(() => {
                        // Clear paste flag — addMatcher must not fire during subsequent
                        // option('value', ...) / data-loading clipboard.convert calls.
                        quillInstane.clipboard._inOfficePaste = false;
                        try {
                            if (quillInstane.root.querySelectorAll('table').length > tableCountBefore) return;
                            const tempDiv = document.createElement('div');
                            tempDiv.innerHTML = pasteHtml;
                            // Remove COLGROUP/COL: devextreme-quill's TableBodyBlot expects only
                            // RowBlots as children; COLGROUP lands as an undefined entry and causes
                            // TableBody2.optimize to crash ("Cannot read properties of undefined
                            // (reading 'tableheight')") — but since addMatcher already zeroed the
                            // delta, DX's paste produced nothing and we only reach this fallback.
                            // The DOM injection below also benefits from the clean structure.
                            Array.from(tempDiv.querySelectorAll('colgroup, col')).forEach(
                                (el: Element) => el.parentNode?.removeChild(el));
                            Array.from(tempDiv.querySelectorAll('style, script')).forEach(
                                (el: Element) => el.parentNode?.removeChild(el));
                            const tables = Array.from(tempDiv.querySelectorAll('table'));
                            if (!tables.length) return;
                            tables.forEach((t: Element) => quillInstane.root.appendChild(t));
                            const newHtml = quillInstane.root.innerHTML;
                            (instance as any)._isEditorUpdating = true;
                            instance.option('value', newHtml);
                            (instance as any)._isEditorUpdating = false;
                            if (this.element?.dataSource && this.element.bindValue) {
                                this.element.dataSource[this.element.bindValue] = newHtml;
                            }
                        } catch (_err) {
                            quillInstane.clipboard._inOfficePaste = false;
                        }
                    }, 0);
                });
            }

            // Bug #2599197: Store DevExtreme instance so setupEmptyTableCleanup can clear via option() API
            quillInstane._dxInstance = instance;
            removeFontOnPasteFromHtml(quillInstane);

            // OnPush blocks [(value)] updates set programmatically — push directly into the DevExtreme instance.
            if (this.element.zoomMemoEvent) {
                this.element.onZoomClose = (newValue: string) => {
                    // Use the standard option('value') path for all content including tables.
                    // COLGROUP/COL is zeroed by addMatcher above, so clipboard.convert on
                    // the zoom form's output (clean table HTML, no COLGROUP) is safe.
                    // root.innerHTML would trigger a second Quill MO pass that scrambles
                    // devextreme-quill's data-row/data-cell table blot attributes.
                    instance.option('value', newValue);
                };
                // Capture raw DOM HTML at click time so the zoom form can show tables that are
                // invisible to getSemanticHTML() (Excel/Office tables not yet in Quill's blot tree).
                this.element.getCurrentHtml = () => quillInstane.root?.innerHTML ?? '';
            }
        }
    }

    checkifFieldIsNullOrUndefined(field: Object) {
        return isNullOrUndefined(field);
    }

    // BUG FIX: Include elementType in current state snapshot for change detection
    private getCurrentState(): TipQaUiState {
        const dropdownSel = this.element?.dropdownselection;
        const dropdownSelectionLength = this.isString(dropdownSel)
            ? (this.element?.dataSource?.[dropdownSel.toString()] as any[])?.length ?? 0
            : (dropdownSel as TipQaDropDownSelectOptions[])?.length ?? 0;
        return {
            elementValue: this.getElementCurrentValue(),
            readOnlyState: this.element?.isReadOnly,
            attachmentLen: this.element?.attachmentBarComponent?.coreComponent()?.attachments?.length,
            isVisible: this.element?.isVisible,
            drawRedBorder: this.element?.drawRedBorder,
            elementType: this.element?.elementType,  // BUG FIX: Capture elementType for comparison
            isRequired: this.element?.isRequired,  // BUG FIX: Capture isRequired for comparison
            dropdownSelectionLength,
            // BUG FIX [2620747]: Track recordAsset subElement currentValues so ngDoCheck detects async load
            subElementValues: this.element?.elementType === 'recordAsset' && this.element?.subElements?.length
                ? this.element.subElements.map((s: any) => s.currentValue ?? '').join(',')
                : null,
            subElementsLength: this.element?.subElements?.length ?? null,  // BUG FIX: Capture subElements length for comparison
            startTimeValue: (this.element?.dataSource as any)?.[this.element?.bindValue2] ?? null,  // BUG FIX: Detect async stamp update for Start Time
            endTimeValue:   (this.element?.dataSource as any)?.[this.element?.bindValue3] ?? null   // BUG FIX: Detect async stamp update for End Time
        };
    }

    private updatePreviousState(): void {
        this.previousState = this.getCurrentState();
    }

    // BUG FIX: Compare elementType to detect when field type changes (e.g., QBinputNumber -> QBinputUpper)
    private hasStateChanged(currentState: TipQaUiState): boolean {
        if (!this.previousState) return true;
        return (Object.keys(currentState) as (keyof TipQaUiState)[]).some(
            key => currentState[key] !== this.previousState![key]
        );
    }

    trackById = (i: number, item: any) => item?.id ?? item;
    trackByIndex = (i: number) => i;
}
