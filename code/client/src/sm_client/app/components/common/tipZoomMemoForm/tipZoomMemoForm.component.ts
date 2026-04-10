'use strict';
import * as lodash from 'lodash';
import { OnInit, AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, Output, ViewChild, EventEmitter, input, WritableSignal } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml, removeEmptyTablesFromHtml } from '../../../utils/dxUtils/dxHtmlUtils';
import { makeModalResizableAndDraggable, showModal, hideModal, removeNegativeTabIndexFromExistingModals } from '../../../utils/htmlComponentUtils';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'tip-zoom-memo-form',
  templateUrl: './tipZoomMemoForm.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,        
        FormsModule
    ]
})
export class TipZoomMemoFormComponent implements OnInit, AfterViewInit {
    lang = input<any>();
    @Output() onOkClicked= new EventEmitter<any>();
    @ViewChild("zoomMemoHtmlEditor") zoomMemoHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("zoomMemo") zoomMemoComponent: ElementRef;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    userData: any;
    header: string;
    zoomElement: ZoomElementDataType;
    zoomMemoTextValue: string;
    textChanged: boolean;
    private restoreTabIndex: (() => void) | null = null;

    constructor(messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.angularDataService = angularDataService;
		this.angularDataService = angularDataService;
		this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
    }

    ngAfterViewInit(): void {
        makeModalResizableAndDraggable(this.zoomMemoComponent.nativeElement);
        this.setEditorConfig()
    }

    // Helper methods to handle signal or plain dataSource
    private isSignal<T>(value: T | WritableSignal<T>): value is WritableSignal<T> {
        return value !== null &&
               value !== undefined &&
               typeof value === 'function' &&
               typeof (value as any).set === 'function';
    }

    private getDataSourceValue<T>(dataSource: T | WritableSignal<T>): T {
        return this.isSignal(dataSource) ? dataSource() : dataSource;
    }

    private updateDataSource<T>(dataSource: T | WritableSignal<T>, field: string, value: any): void {
        if (this.isSignal(dataSource)) {
            dataSource.update((ds: any) => ({
                ...ds,
                [field]: value
            }));
        } else {
            const existingField = (dataSource as any)[field];
            if (this.isSignal(existingField)) {
                existingField.set(value);
            } else {
                (dataSource as any)[field] = value;
            }
        }
    }

    setElement ( element, header, snapshotHtml?: string ) {
        this.zoomElement = element;
        this.setEditorConfig();
        this.header = header;
        const dataSourceValue = this.getDataSourceValue(this.zoomElement.dataSource);
        const rawValue = dataSourceValue[this.zoomElement.bindValue];
        const signalValue = this.isSignal(rawValue) ? rawValue() : rawValue;
        // Prefer the DOM snapshot captured at click time: it includes raw-DOM Excel/Office
        // tables that getSemanticHTML() can't see, so the signal value may be "" or null
        // even when the editor visually shows a table.  Fall back to signal when no snapshot.
        this.zoomMemoTextValue = (snapshotHtml != null) ? snapshotHtml : (signalValue ?? '');
        this.zoomElement.isSummaryElement = element?.isSummaryElement;
        // TODO: Fix hlog usage - $log.info( this.zoomElement.dataSource[this.zoomElement.bindValue] );

        // Push the value into the DevExtreme instance immediately so the editor renders
        // the correct content without waiting for Angular's OnPush change detection.
        if (this.zoomMemoHtmlEditorComponent?.instance) {
            const quillInstance = this.zoomMemoHtmlEditorComponent.instance.getQuillInstance();
            const hasTable = quillInstance?.root && this.zoomMemoTextValue?.includes('<table');

            if (hasTable) {
                // Strip COLGROUP/COL before loading: they crash devextreme-quill's
                // TableBody2.optimize ("Cannot read properties of undefined (reading
                // 'tableheight')") by landing as undefined row entries in TableBodyBlot.
                // COLGROUP only carries column-width hints; stripping it loses no cell data.
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = this.zoomMemoTextValue;
                Array.from(tempDiv.querySelectorAll('colgroup, col')).forEach(
                    (el: Element) => el.parentNode?.removeChild(el));
                const cleanedValue = tempDiv.innerHTML;

                // Use the standard option('value') path — clipboard.convert on clean HTML
                // (no COLGROUP, no mso-* styles) is safe and creates proper Quill blots.
                //
                // WHY not _isEditorUpdating + root.innerHTML:
                //   root.innerHTML triggers Quill's MO → scroll.update() → devextreme-quill
                //   re-processes table blot HTML, which can change data-row/data-cell
                //   attributes on each pass.  When onZoomClose then sets the main editor
                //   via option('value'), the scrambled attributes cause a different cell
                //   layout — the "table scrambles after expanding once" bug.
                //   option('value') → clipboard.convert runs exactly once, deterministically.
                this.zoomMemoHtmlEditorComponent.instance.option('value', cleanedValue);
            } else {
                // No tables: clear any raw tables from a previous session, then load normally.
                if (quillInstance?.root) {
                    Array.from(quillInstance.root.querySelectorAll('table'))
                        .forEach((t: any) => t.parentNode?.removeChild(t));
                }
                this.zoomMemoHtmlEditorComponent.instance.option('value', this.zoomMemoTextValue);
            }
        }
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 500;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.zoomElement.textValue = lodash.cloneDeep(this.zoomMemoTextValue);
                    if (typeof this.zoomElement.ngChangeEvent == 'function') {
                        this.updateDataSource(this.zoomElement.dataSource, this.zoomElement.bindValue as string, this.zoomMemoTextValue);
                        this.zoomElement.ngChangeEvent(null, this.zoomElement);
                    }
                }
            });
            // Bug #2599197: Store DevExtreme instance so setupEmptyTableCleanup can clear via option() API
            quillInstane._dxInstance = instance;
            removeFontOnPasteFromHtml(quillInstane);
        }
        editorConfig.readOnly = this.zoomElement?.isReadOnly;
        if (this.zoomMemoHtmlEditorComponent) {
            setHtmlConfigToComponent(this.zoomMemoHtmlEditorComponent, editorConfig);
        }
    }

    zoomMemoFormClickOk () {
        // setupEmptyTableCleanup runs in setTimeout(0) and may not have fired yet when the user
        // clicks OK immediately after deleting table content. Synchronously strip empty tables
        // from the current instance value so the data source and inline editor get clean HTML.
        if (!this.zoomElement?.isSummaryElement && this.zoomMemoHtmlEditorComponent?.instance) {
            const raw = this.zoomMemoHtmlEditorComponent.instance.option('value');
            // Safety fallback: if option('value') is blank but the zoom editor DOM still has
            // table content (e.g. clipboard.convert failed to parse complex Excel HTML into blots),
            // read directly from the Quill root DOM so no data is lost on close.
            const quillInstance = this.zoomMemoHtmlEditorComponent.instance.getQuillInstance();
            if (!raw && quillInstance?.root?.querySelector('table')) {
                this.zoomMemoTextValue = removeEmptyTablesFromHtml(quillInstance.root.innerHTML);
            } else {
                this.zoomMemoTextValue = removeEmptyTablesFromHtml(raw);
            }
        }
        const dataSourceValue = this.getDataSourceValue(this.zoomElement.dataSource);
        const existingValue = dataSourceValue[this.zoomElement.bindValue];
        const currentValue = this.isSignal(existingValue) ? existingValue() : existingValue;
        if (!lodash.isEqual(this.zoomMemoTextValue, currentValue)) {
            this.updateDataSource(this.zoomElement.dataSource, this.zoomElement.bindValue as string, this.zoomMemoTextValue);
            this.textChanged = true;
        }
        let zoomMemoFormResponse: ZoomMemoFormResponse = {
            "newText": this.zoomMemoTextValue,
            "textChanged": this.textChanged
        }
        //added for domains that have issues with refreshing bind value
        if (this.onOkClicked) {
            this.onOkClicked.emit(zoomMemoFormResponse);
        }
        hideModal(this.zoomMemoComponent.nativeElement);

        // OnPush blocks [(value)] updates set programmatically — push directly into the DevExtreme instance.
        if (this.zoomElement.onZoomClose) {
            this.zoomElement.onZoomClose(this.zoomMemoTextValue);
        }

        if (this.restoreTabIndex) {
            this.restoreTabIndex();
            this.restoreTabIndex = null;
        }
    }

    openZoomMemoForm(zoomElement: ZoomElementDataType, header?: string) {
        // TODO: Fix hlog usage - $log.info( "openTipZoomMemoForm" );
        this.textChanged = false;

        // Defer modal open so that any pending removeEmptyTables timeout (scheduled during
        // the text-change that preceded this click) runs first — that timeout was queued
        // earlier, so its setTimeout(0) fires before ours.  After it completes, Quill's MO
        // and our queueMicrotask correction have also run, leaving root.innerHTML in the
        // correct cleaned state.  We then read the DOM snapshot HERE (inside our timeout)
        // so we always capture the post-cleanup HTML, not the pre-cleanup one.
        //
        // The snapshot captures raw-DOM Excel/Office tables that live outside Quill's blot
        // tree: getSemanticHTML() returns "" for those, so signal/dataSource may be null/""
        // even while the editor visually shows a table.  Reading root.innerHTML gives the
        // true current content.
        setTimeout(() => {
            const snapshotHtml = zoomElement.getCurrentHtml?.() ?? null;
            showModal(this.zoomMemoComponent.nativeElement);

            // TFS-2528907: Remove tabindex=-1 from modals to allow nested DevExtreme dialog inputs to receive focus
            setTimeout(() => {
                this.restoreTabIndex = removeNegativeTabIndexFromExistingModals();
            }, 100);

            this.setElement( zoomElement, header, snapshotHtml );
        }, 0);
    }
}

export interface ZoomElementDataType extends TipQaUiElement {
    textValue?: string;
}
// {
//     id?: string;
//     dataSource: any;
//     bindValue: string;
//     isReadOnly?: boolean;
//     isSummaryElement?: boolean;
//     ngChangeEvent?: any;
//     ngBlurEvent?: any;
// }

export type ZoomMemoFormResponse = {
    newText?: string;
    textChanged?: boolean;
}

