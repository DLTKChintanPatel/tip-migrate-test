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
    attachmentGrp: number | null;  // BUG FIX [2655310]: Track attachmentGrp so OnPush re-renders when navigating between CA letters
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
        endTimeValue: null,    // BUG FIX: Track end time changes for timeControlled
        attachmentGrp: null    // BUG FIX [2655310]: Track attachmentGrp changes for CA letter navigation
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

            // Bug #2599197: Store DevExtreme instance so setupEmptyTableCleanup can clear via option() API
            quillInstane._dxInstance = instance;
            // Keep dataSource in sync when setupEmptyTableCleanup rewrites option('value').
            quillInstane._tipUpdateDataSource = (val: string) => {
                if (this.element && this.element.dataSource && this.element.bindValue) {
                    this.element.dataSource[this.element.bindValue] = val;
                    // Also update the backing signal (e.g. customElementData) so that
                    // syncUiElementsWithDomainData re-reads the clean value when it next runs
                    // and doesn't recreate elements with the stale pre-cleanup dataSource.
                    if (this.element.updateDataSignal) {
                        this.element.updateDataSignal(this.element.bindValue.toString(), val);
                    }
                }
            };
            // Cancel the pending text-change debounce and fire ngChangeEvent immediately
            // with the settled clean value.  Called by setupEmptyTableCleanup after it
            // rewrites option('value') so the parent data model is updated before Angular
            // CD re-evaluates [value] — prevents empty rows from oscillating back.
            quillInstane._tipFireChangeEvent = (_val: string) => {
                clearTimeout(this.changeTimeout);
                this.element.ngChangeEvent && this.element.ngChangeEvent(new Event('text-change'), this.element);
            };
            removeFontOnPasteFromHtml(quillInstane);

            // Bug #2599197: COLGROUP/COL addMatcher (always) + Mso TABLE/TR/TD addMatcher (paste-only).
            // COLGROUP crashes devextreme-quill's TableBody2.optimize; safe to always zero.
            // Mso TABLE/TR/TD: zeroed only during Office paste (via _inOfficePaste flag) to avoid
            // blanking existing saved data that passes through clipboard.convert on data load.
            if (quillInstane.clipboard && !quillInstane.clipboard._tipOfficeMatcherInstalled) {
                quillInstane.clipboard._tipOfficeMatcherInstalled = true;
                ['COLGROUP', 'COL'].forEach(tag => {
                    quillInstane.clipboard.addMatcher(tag, (_node: Element, delta: any) => {
                        delta.ops = []; return delta;
                    });
                });
                const officeTableTags = ['TABLE', 'TBODY', 'THEAD', 'TFOOT', 'TR', 'TD', 'TH'];
                officeTableTags.forEach(tag => {
                    quillInstane.clipboard.addMatcher(tag, (node: Element, delta: any) => {
                        if (!quillInstane.clipboard._inOfficePaste) return delta;
                        const style = node.getAttribute('style') || '';
                        const cls = node.getAttribute('class') || '';
                        if (style.includes('mso-') || cls.includes('Mso') || /\bxl\d/.test(cls)) {
                            delta.ops = []; return delta;
                        }
                        return delta;
                    });
                });
            }

            // Bug #2599197: Capture-phase paste interceptor for Office/Excel HTML.
            if (quillInstane.root && !quillInstane.root._tipPasteFallbackInstalled) {
                quillInstane.root._tipPasteFallbackInstalled = true;
                quillInstane.root.addEventListener('paste', (e: ClipboardEvent) => {
                    const pasteHtml = e.clipboardData?.getData('text/html') || '';
                    if (!pasteHtml.includes('<table')) return;
                    const isOfficeHtml = pasteHtml.includes('mso-') ||
                                         pasteHtml.includes('MsoTable') ||
                                         /\bxl\d+/.test(pasteHtml);
                    if (!isOfficeHtml) return;
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    quillInstane.clipboard._inOfficePaste = true;
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = pasteHtml;
                    Array.from(tempDiv.querySelectorAll('style, script')).forEach(
                        (el: Element) => el.parentNode?.removeChild(el));
                    Array.from(tempDiv.querySelectorAll('[class]')).forEach((el: Element) => {
                        const cls = el.getAttribute('class') || '';
                        if (cls.includes('Mso') || /\bxl\d/.test(cls)) el.removeAttribute('class');
                    });
                    Array.from(tempDiv.querySelectorAll('colgroup, col')).forEach(
                        (el: Element) => el.parentNode?.removeChild(el));
                    const cleanHtml = tempDiv.innerHTML;
                    const selection = quillInstane.getSelection(true);
                    const insertIndex = selection ? selection.index : quillInstane.getLength();
                    let pasteSucceeded = false;
                    try {
                        quillInstane.clipboard.dangerouslyPasteHTML(insertIndex, cleanHtml, 'user');
                        pasteSucceeded = !!quillInstane.root.querySelector('table');
                    } catch (_err) { /* fall through to raw DOM */ }
                    setTimeout(() => { quillInstane.clipboard._inOfficePaste = false; }, 0);
                    if (!pasteSucceeded) {
                        if (this.element && this.element.dataSource && this.element.bindValue) {
                            this.element.dataSource[this.element.bindValue] = cleanHtml;
                        }
                        quillInstane.root.innerHTML = cleanHtml;
                    }
                }, true);
            }

            // OnPush blocks [(value)] updates set programmatically — push directly into the DevExtreme instance.
            if (this.element.zoomMemoEvent) {
                // Update dataSource FIRST so Angular CD doesn't push back a stale value.
                this.element.onZoomClose = (newValue: string) => instance.option('value', newValue);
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
            endTimeValue:   (this.element?.dataSource as any)?.[this.element?.bindValue3] ?? null,  // BUG FIX: Detect async stamp update for End Time
            attachmentGrp:  this.element?.attachmentSettings?.attachmentGrp ?? null  // BUG FIX [2655310]: Detect attachmentGrp change on CA letter navigation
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
