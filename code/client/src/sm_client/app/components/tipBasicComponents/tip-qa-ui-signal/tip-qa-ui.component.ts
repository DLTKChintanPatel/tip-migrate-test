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
import { removeFontOnPasteFromHtml, setupEmptyTableCleanup } from '../../../utils/dxUtils/dxHtmlUtils';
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
    private zoomCloseTimeout: any;
    private htmlEditorInstance: dxHtmlEditor | null = null;

    constructor(angularDataService: AngularDataService, tipSharedService: TipSharedService, private cdr: ChangeDetectorRef) {
        this.tipSharedService = tipSharedService;
        // ✨ Effect for backward compatibility with components using old mutation pattern
        // With immutable signal updates, element() changes automatically trigger updates
        effect(() => {
            const el = this.element();
            this.refreshDataSource?.(); // Track optional refreshDataSource signal
            this.cdr.markForCheck(); // Ensure change detection runs

            // Re-register onZoomClose and getCurrentHtml whenever element() changes.
            // mergeUiLayout (called on HTTP layout load) replaces criticalView with fresh
            // objects parsed from JSON — those objects lose onZoomClose, which was originally
            // set once in htmlEditorOnContentReady. Re-setting here ensures the zoom form
            // always has a valid onZoomClose regardless of how many times elements are replaced.
            if (el?.zoomMemoEvent && this.htmlEditorInstance) {
                const qi = this.htmlEditorInstance.getQuillInstance();
                el.onZoomClose = (newValue: string) => {
                    const currentEl = this.element();
                    if (currentEl && currentEl.dataSource && currentEl.bindValue) {
                        currentEl.dataSource[currentEl.bindValue] = newValue;
                    }
                    this.htmlEditorInstance?.option('value', newValue);
                    clearTimeout(this.zoomCloseTimeout);
                    this.zoomCloseTimeout = setTimeout(() => {
                        const latestEl = this.element();
                        latestEl.ngChangeEvent && latestEl.ngChangeEvent(new Event('zoom-close'), latestEl);
                    }, 0);
                };
                el.getCurrentHtml = () => qi?.root?.innerHTML ?? '';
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
        if (this.zoomCloseTimeout) {
            clearTimeout(this.zoomCloseTimeout);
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

            // Write model synchronously; debounce only the change notification.
            // Root cause of cursor-reset-on-Enter: DevExtreme's own text-change handler calls
            // markForCheck() on its CDR, which causes Angular to re-evaluate [value] immediately.
            // If the model write is inside the 50ms debounce, [value] reads the STALE model value
            // → DevExtreme sees a different value → resets Quill content and cursor to position 0.
            // Fix: write el.dataSource[bindValue] synchronously so [value] always returns the
            // current editor content. Only delay the ngChangeEvent notification.
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    const currentValue = instance.option('value');
                    // When Excel/Office tables land as raw DOM (outside Quill's blot tree),
                    // option('value') returns "" even though content is visible.
                    // Writing "" propagates: commentChanged() → signal "" → Angular [value]=""
                    // → option('value',"") → wipes the inline editor.
                    // Guard: skip entirely when blank but a table exists in the DOM.
                    if (!currentValue && quillInstane.root?.querySelector('table')) {
                        return;
                    }
                    const el = this.element();
                    if (el && el.dataSource && el.bindValue) {
                        el.dataSource[el.bindValue] = currentValue;
                    }
                    clearTimeout(this.changeTimeout);
                    this.changeTimeout = setTimeout(() => {
                        const currentEl = this.element();
                        currentEl.ngChangeEvent && currentEl.ngChangeEvent(new Event("text-change"), currentEl);
                    }, 50);
                }
            });

            // Bug #2599197: Store DevExtreme instance so setupEmptyTableCleanup can clear via option() API
            quillInstane._dxInstance = instance;
            // Keep dataSource in sync when setupEmptyTableCleanup rewrites option('value').
            // Without this, Angular's [value] binding re-pushes the stale dataSource value
            // on the next CD cycle (triggered by any user click), restoring the empty rows.
            quillInstane._tipUpdateDataSource = (val: string) => {
                const currentEl = this.element();
                if (currentEl && currentEl.dataSource && currentEl.bindValue) {
                    // Mutate dataSource in place — deliberately do NOT call updateDataSignal here.
                    // updateDataSignal triggers customElementData.update() which creates a new
                    // signal object and fires syncUiElementsWithDomainData, which recreates ALL
                    // element objects.  The recreated element is then passed to this component as
                    // a new signal input, and Angular re-evaluates [value] from the new element's
                    // dataSource.  If that happens while dxInstance.option() is still settling
                    // (cleanedHtml vs normalised settledValue differ), Angular and DX ping-pong
                    // indefinitely, causing the oscillation the user sees.
                    // Direct mutation is sufficient: the existing element object's dataSource is
                    // updated in place, so the NEXT [value] evaluation reads the clean value
                    // without any element-recreation cascade.
                    currentEl.dataSource[currentEl.bindValue] = val;
                }
            };
            // Cancel the pending text-change debounce and fire ngChangeEvent immediately
            // with the settled clean value.  Called by setupEmptyTableCleanup after it
            // rewrites option('value') so the parent data model is updated before Angular
            // CD re-evaluates [value] — prevents empty rows from oscillating back.
            quillInstane._tipFireChangeEvent = (_val: string) => {
                clearTimeout(this.changeTimeout);
                const currentEl = this.element();
                currentEl.ngChangeEvent && currentEl.ngChangeEvent(new Event('text-change'), currentEl);
            };
            removeFontOnPasteFromHtml(quillInstane);

            // Bug #2599197: Strip COLGROUP/COL elements — they crash devextreme-quill's
            // TableBody2.optimize ("Cannot read properties of undefined (reading 'tableheight')")
            // because they land as undefined row entries in TableBodyBlot.children.
            // COLGROUP only carries column-width hints; zeroing it loses no cell data.
            // Also add Mso TABLE/TR/TD matchers (active only during Office paste via _inOfficePaste flag)
            // so clipboard.convert strips Mso noise and dangerouslyPasteHTML succeeds, keeping the
            // table inside Quill's blot tree instead of falling back to raw DOM.
            if (quillInstane.clipboard && !quillInstane.clipboard._tipOfficeMatcherInstalled) {
                quillInstane.clipboard._tipOfficeMatcherInstalled = true;
                ['COLGROUP', 'COL'].forEach(tag => {
                    quillInstane.clipboard.addMatcher(tag, (_node: Element, delta: any) => {
                        delta.ops = [];
                        return delta;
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
            // Intercepts before DX's bubbling paste handler calls clipboard.convert on raw Excel HTML.
            // Sets _inOfficePaste so Mso table matchers zero Mso-styled elements during clipboard.convert,
            // making dangerouslyPasteHTML succeed and keeping the table in Quill's blot tree.
            // Falls back to root.innerHTML only if dangerouslyPasteHTML still produces no table.
            if (quillInstane.root && !quillInstane.root._tipPasteFallbackInstalled) {
                quillInstane.root._tipPasteFallbackInstalled = true;
                quillInstane.root.addEventListener('paste', (e: ClipboardEvent) => {
                    const pasteHtml = e.clipboardData?.getData('text/html') || '';
                    if (!pasteHtml.includes('<table')) return;
                    // Check RAW string BEFORE browser normalization strips mso-* CSS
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
                        const compEl = this.element();
                        if (compEl && compEl.dataSource && compEl.bindValue) {
                            compEl.dataSource[compEl.bindValue] = cleanHtml;
                        }
                        quillInstane.root.innerHTML = cleanHtml;
                    }
                }, true);
            }

            // OnPush blocks [(value)] updates set programmatically — push directly into the DevExtreme instance.
            const el = this.element();
            if (el.zoomMemoEvent) {
                // Update dataSource FIRST so Angular CD doesn't push back a stale value
                // when option('value') triggers _textChangeHandler → markForCheck.
                el.onZoomClose = (newValue: string) => {
                    const currentEl = this.element();
                    if (currentEl && currentEl.dataSource && currentEl.bindValue) {
                        currentEl.dataSource[currentEl.bindValue] = newValue;
                    }
                    // Do NOT clear raw-DOM tables via removeChild before calling option('value').
                    // Direct DOM removal triggers Quill's MutationObserver with source='user'.
                    // The signal text-change handler then reads option('value')="" (tables gone,
                    // new value not yet loaded) and writes "" to dataSource, wiping all data.
                    // Instead, let option('value', newValue) call Quill's setContents() which
                    // replaces all content via the blot API (source='api'), leaving the signal
                    // text-change handler untouched.
                    instance.option('value', newValue);
                    // Defer ngChangeEvent to a macrotask so Angular's CD first processes the
                    // direct-mutation state (dataSource[bindValue] = newValue, no signal change).
                    // Calling ngChangeEvent synchronously here causes commentChanged() to spread
                    // domain.dmData().dmRecord which may be a newer object than currentEl.dataSource
                    // (if syncUiElementsWithDomainData ran while zoom was open but the element()
                    // signal wasn't yet refreshed), resurrecting the pre-edit "full" value into
                    // the new dmRecord → Angular [value] binding then pushes "full" back to DX.
                    // By the time setTimeout(0) fires, Zone.js has run CD, all pending effects
                    // including syncUiElementsWithDomainData have settled, and this.element()
                    // is guaranteed to have the correct (post-mutation) dataSource state.
                    clearTimeout(this.zoomCloseTimeout);
                    this.zoomCloseTimeout = setTimeout(() => {
                        const latestEl = this.element();
                        latestEl.ngChangeEvent && latestEl.ngChangeEvent(new Event('zoom-close'), latestEl);
                    }, 0);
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
