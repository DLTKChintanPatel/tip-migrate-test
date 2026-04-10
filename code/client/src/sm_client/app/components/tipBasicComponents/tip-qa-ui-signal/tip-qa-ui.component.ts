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

            // Bug #2599197: Zero out COLGROUP/COL elements in clipboard.convert.
            // COLGROUP is not a row, but devextreme-quill's clipboard converter places it
            // as a child of TableBodyBlot.  TableBody2.optimize then iterates children
            // expecting RowBlots and reads .tableheight on the COLGROUP entry → undefined
            // → "Cannot read properties of undefined (reading 'tableheight')" crash.
            // Zeroing only COLGROUP/COL (not TABLE/TR/TD) is safe for data loading because
            // existing saved data may have COLGROUP from old pastes — TABLE/TR/TD content
            // passes through unchanged, so rows and cell values are still visible.
            // This applies both to paste (dangerouslyPasteHTML) and to option('value',html)
            // data loading, which is exactly what we want.
            if (quillInstane.clipboard && !quillInstane.clipboard._tipColgroupMatcherInstalled) {
                quillInstane.clipboard._tipColgroupMatcherInstalled = true;
                ['COLGROUP', 'COL'].forEach(tag => {
                    quillInstane.clipboard.addMatcher(tag, (_node: Element, delta: any) => {
                        delta.ops = [];
                        return delta;
                    });
                });
            }

            // Bug #2599197: Intercept Office/Excel table paste before DX processes it.
            // Must be installed BEFORE removeFontOnPasteFromHtml so that setting
            // _tipPasteFallbackInstalled=true prevents setupEmptyTableCleanup from
            // installing its own paste handler (which lacks element/dataSource access).
            //
            // WHY capture phase + stopImmediatePropagation:
            //   DX's paste handler calls clipboard.convert(rawExcelHtml) which trips
            //   devextreme-quill's TableBody2.optimize.  Stopping the event in capture
            //   phase prevents DX from ever seeing it.
            //
            // WHY no addMatcher for Mso TABLE/TR/TD:
            //   Those matchers fire for option('value',savedHtml) data loading too —
            //   zeroing them blanks previously-saved tables in PRD.  The capture interceptor
            //   below handles all Office pastes before DX reaches clipboard.convert.
            //   The capture interceptor below makes addMatcher unnecessary for paste — DX
            //   never calls clipboard.convert for Office pastes because we stop the event.
            //
            // WHY check raw pasteHtml string (not browser-normalised DOM):
            //   After tempDiv.innerHTML = pasteHtml the browser strips mso-* CSS properties
            //   AND does NOT add class attributes.  Excel puts Office markers two ways:
            //     (a) mso-* inline styles on any element   → check raw string before parse
            //     (b) class="MsoTableGrid" on <table>      → survives normalisation (class kept)
            //     (c) class="xl65" on <td>, NOT on <table> → survives normalisation
            //   Checking only the <table> element's class/style after normalisation misses
            //   case (a) entirely and case (c) when the <table> element itself has no class.
            if (quillInstane.root && !quillInstane.root._tipPasteFallbackInstalled) {
                quillInstane.root._tipPasteFallbackInstalled = true;
                quillInstane.root.addEventListener('paste', (e: ClipboardEvent) => {
                    const pasteHtml = e.clipboardData?.getData('text/html') || '';
                    if (!pasteHtml.includes('<table')) return;
                    // Check RAW clipboard text for Office/Excel markers BEFORE browser
                    // normalisation strips mso-* CSS.  This catches:
                    //   mso-*  → inline style on any element (stripped after innerHTML parse)
                    //   MsoTable → class="MsoTableGrid" etc. (e.g. Word/Excel tables)
                    //   xl\d+  → class="xl65" etc. on <td> cells (Excel cell format classes)
                    const isOfficeHtml = pasteHtml.includes('mso-') ||
                                         pasteHtml.includes('MsoTable') ||
                                         /\bxl\d+/.test(pasteHtml);
                    if (!isOfficeHtml) return; // standard table — let DX handle normally
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = pasteHtml; // browser strips mso-* CSS properties here
                    // Strip non-content elements (<style>, <script>).
                    Array.from(tempDiv.querySelectorAll('style, script')).forEach(
                        (el: Element) => el.parentNode?.removeChild(el));
                    // Strip Office class names (class attributes survive browser normalisation).
                    Array.from(tempDiv.querySelectorAll('[class]')).forEach((el: Element) => {
                        const cls = el.getAttribute('class') || '';
                        if (cls.includes('Mso') || /\bxl\d/.test(cls)) {
                            el.removeAttribute('class');
                        }
                    });
                    // Remove COLGROUP/COL elements.
                    // devextreme-quill's clipboard converter processes COLGROUP as a table child
                    // but the TableBodyBlot expects only RowBlots as children.  The COLGROUP blot
                    // lands as an undefined entry → TableBody2.optimize reads .tableheight on it
                    // → "Cannot read properties of undefined (reading 'tableheight')" crash.
                    Array.from(tempDiv.querySelectorAll('colgroup, col')).forEach(
                        (el: Element) => el.parentNode?.removeChild(el));
                    // Browser-normalized HTML: mso-* CSS stripped, Office classes removed,
                    // COLGROUP removed → clean standard table HTML that devextreme-quill can blot.
                    const cleanHtml = tempDiv.innerHTML;
                    const selection = quillInstane.getSelection(true);
                    const insertIndex = selection ? selection.index : quillInstane.getLength();

                    // First try dangerouslyPasteHTML — it properly integrates with Quill blots.
                    // For many clean tables this works. For Excel table structures that trip
                    // devextreme-quill's TableBody2.optimize (crash: "Cannot read properties of
                    // undefined (reading 'tableheight')"), the exception is caught here and we
                    // fall back to raw DOM injection.
                    let pasteSucceeded = false;
                    try {
                        quillInstane.clipboard.dangerouslyPasteHTML(insertIndex, cleanHtml, 'user');
                        // Verify a table blot was actually created; if convert returned empty
                        // delta the call succeeded but inserted nothing.
                        pasteSucceeded = !!quillInstane.root.querySelector('table');
                    } catch (_err) { /* dangerouslyPasteHTML crashed — fall through to raw DOM */ }

                    if (!pasteSucceeded) {
                        // Raw DOM fallback for tables that devextreme-quill can't blot-convert.
                        //
                        // WHY pre-sync dataSource: root.innerHTML assignment triggers Quill's
                        // MutationObserver → _textChangeHandler → getSemanticHTML()="" →
                        // option('value','') via _isEditorUpdating (DOM untouched). Without the
                        // sync, Angular CD later evaluates [value]=el.dataSource[el.bindValue]=
                        // OLD value ≠ '' → pushes old value → _updateHtmlContent(old) →
                        // clipboard.convert crash / loop. By setting dataSource=cleanHtml first,
                        // Angular sees the correct value and skips _updateHtmlContent.
                        //
                        // setupEmptyTableCleanup's text-change microtask then restores
                        // option('value')=root.innerHTML=cleanHtml so DX and Angular agree.
                        const compEl = this.element();
                        if (compEl && compEl.dataSource && compEl.bindValue) {
                            compEl.dataSource[compEl.bindValue] = cleanHtml;
                        }
                        quillInstane.root.innerHTML = cleanHtml;
                    }
                }, true); // capture=true: fires before DX's bubbling handler
            }

            // Bug #2599197: Register empty-table cleanup BEFORE our text-change handler.
            // setupEmptyTableCleanup queues a microtask that restores option('value') to
            // root.innerHTML for raw-DOM Excel/Office tables (where _textChangeHandler sees
            // getSemanticHTML()="" and sets option('value','')). By registering it first, its
            // microtask is queued before ours in the text-change dispatch, so when our microtask
            // reads option('value') it already has the correct value.  Without this ordering,
            // Angular CD fires with a stale dataSource value → pushes it back via [value] →
            // _updateHtmlContent → clipboard.convert fails for complex tables → table destroyed.
            quillInstane._dxInstance = instance;
            removeFontOnPasteFromHtml(quillInstane);

            // Use debounced change detection to reduce excessive calls
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    // Immediately sync dataSource in a microtask so Angular CD sees the current
                    // value (not the stale pre-paste value) when it re-evaluates [value].
                    // This microtask is queued AFTER setupEmptyTableCleanup's microtask (above)
                    // because that handler is registered first — so option('value') is already
                    // correct for raw-DOM tables by the time we read it here.
                    queueMicrotask(() => {
                        const el = this.element();
                        const currentValue = instance.option('value') || quillInstane.root?.innerHTML || '';
                        if (el && el.dataSource && el.bindValue) {
                            el.dataSource[el.bindValue] = currentValue;
                        }
                    });

                    // Debounce ngChangeEvent to avoid excessive callbacks during rapid typing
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
                    }, 50); // Small delay to batch rapid typing
                }
            });

            // OnPush blocks [(value)] updates set programmatically — push directly into the DevExtreme instance.
            const el = this.element();
            if (el.zoomMemoEvent) {
                el.onZoomClose = (newValue: string) => {
                    // Update dataSource first so Angular CD sees the correct value immediately
                    // and doesn't re-push a stale [value] binding after option() runs.
                    const currentEl = this.element();
                    if (currentEl && currentEl.dataSource && currentEl.bindValue) {
                        currentEl.dataSource[currentEl.bindValue] = newValue;
                    }
                    // Use the standard option('value') path for all content including tables.
                    // The paste handler now strips COLGROUP/COL (the TableBody2.optimize crash
                    // cause), and the COLGROUP addMatcher above handles any residual COLGROUP
                    // in old saved data.  clipboard.convert on clean table HTML is safe.
                    //
                    // WHY not _isEditorUpdating + root.innerHTML:
                    //   root.innerHTML triggers Quill's MutationObserver → scroll.update() →
                    //   devextreme-quill re-processes the table blot HTML a SECOND time.  Each
                    //   pass can change data-row/data-cell attributes, scrambling the cell layout.
                    //   option('value') goes through clipboard.convert once, deterministically.
                    instance.option('value', newValue);
                    currentEl.ngChangeEvent && currentEl.ngChangeEvent(new Event('zoom-close'), currentEl);
                };
                // Capture raw DOM HTML at click time so the zoom form can show tables that are
                // invisible to getSemanticHTML() (Excel/Office tables not yet in Quill's blot tree).
                el.getCurrentHtml = () => quillInstane.root?.innerHTML ?? '';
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
