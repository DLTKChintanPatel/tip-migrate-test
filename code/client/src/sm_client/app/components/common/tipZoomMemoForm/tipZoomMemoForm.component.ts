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

    setElement ( element, header ) {
        this.zoomElement = element;
        this.setEditorConfig();
        this.header = header;
        const dataSourceValue = this.getDataSourceValue(this.zoomElement.dataSource);
        const rawValue = dataSourceValue[this.zoomElement.bindValue];
        this.zoomMemoTextValue = this.isSignal(rawValue) ? rawValue() : rawValue;
        this.zoomElement.isSummaryElement = element?.isSummaryElement;
        // TODO: Fix hlog usage - $log.info( this.zoomElement.dataSource[this.zoomElement.bindValue] );

        // ChangeDetectionStrategy.OnPush means Angular won't re-evaluate [(value)] unless
        // the component is marked dirty by an event. Directly push the value into the
        // DevExtreme instance so the editor renders the correct content immediately.
        if (this.zoomMemoHtmlEditorComponent?.instance) {
            // MS Office tables are pasted as raw HTML outside Quill's blot tree.
            // option('value', ...) only updates Quill blots and does NOT clear raw DOM nodes.
            // Clear any raw tables from a previous session before re-rendering from the data source.
            const quillInstance = this.zoomMemoHtmlEditorComponent.instance.getQuillInstance();
            if (quillInstance?.root) {
                Array.from(quillInstance.root.querySelectorAll('table'))
                    .forEach((t: any) => t.parentNode?.removeChild(t));
            }
            this.zoomMemoHtmlEditorComponent.instance.option('value', this.zoomMemoTextValue);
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
            this.zoomMemoTextValue = removeEmptyTablesFromHtml(raw);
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

        // Defer until after any pending paste microtasks (e.g. Quill's Promise-based
        // clipboard processing) and Angular bindings have updated the dataSource value.
        // Without this, pasting from Excel and immediately expanding the field reads
        // the stale pre-paste value from the dataSource.
        setTimeout(() => {
            showModal(this.zoomMemoComponent.nativeElement);

            // TFS-2528907: Remove tabindex=-1 from modals to allow nested DevExtreme dialog inputs to receive focus
            setTimeout(() => {
                this.restoreTabIndex = removeNegativeTabIndexFromExistingModals();
            }, 100);

            this.setElement( zoomElement, header );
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

