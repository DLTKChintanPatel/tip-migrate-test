'use strict';
import * as lodash from 'lodash';
import { OnInit, AfterViewInit, Component, ElementRef, Output, ViewChild, EventEmitter, input, WritableSignal } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../../utils/dxUtils/dxHtmlUtils';
import { makeModalResizableAndDraggable, showModal, hideModal } from '../../../utils/htmlComponentUtils';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';

@Component({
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

        // Bug #2372777: Install global keyboard handler for DevExtreme dialog inputs
        if (!(window as any).tipKeyboardHandlerInstalled) {
            window.addEventListener('keydown', function(e: KeyboardEvent) {
                const input = document.activeElement as HTMLInputElement;
                if (input?.classList.contains('dx-texteditor-input') &&
                    (input.closest('.dx-formdialog') ||
                     input.closest('.dx-htmleditor-add-image-popup') ||
                     input.closest('.dx-popup-content'))) {
                    const start = input.selectionStart || 0;
                    const end = input.selectionEnd || 0;
                    const val = input.value;
                    if (e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
                        e.preventDefault();
                        e.stopPropagation();
                        input.value = val.substring(0, start) + e.key + val.substring(end);
                        input.setSelectionRange(start + 1, start + 1);
                        input.dispatchEvent(new Event('input', { bubbles: true }));
                    } else if (e.key === 'Backspace' && start > 0) {
                        e.preventDefault();
                        e.stopPropagation();
                        input.value = val.substring(0, start - 1) + val.substring(end);
                        input.setSelectionRange(start - 1, start - 1);
                        input.dispatchEvent(new Event('input', { bubbles: true }));
                    } else if (e.key === 'Delete') {
                        e.preventDefault();
                        e.stopPropagation();
                        input.value = val.substring(0, start) + val.substring(end + 1);
                        input.setSelectionRange(start, start);
                        input.dispatchEvent(new Event('input', { bubbles: true }));
                    }
                }
            }, true);

            document.addEventListener('focus', function(e: FocusEvent) {
                const target = e.target as HTMLElement;
                if (target?.role === 'dialog' && target.tabIndex === -1) {
                    e.preventDefault();
                    e.stopPropagation();
                    const firstInput = target.querySelector('.dx-texteditor-input') as HTMLInputElement;
                    if (firstInput) setTimeout(() => firstInput.focus(), 0);
                }
            }, true);

            (window as any).tipKeyboardHandlerInstalled = true;
        }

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
            (dataSource as any)[field] = value;
        }
    }

    setElement ( element, header ) {
        this.zoomElement = element;
        this.setEditorConfig();
        this.header = header;
        const dataSourceValue = this.getDataSourceValue(this.zoomElement.dataSource);
        this.zoomMemoTextValue = dataSourceValue[this.zoomElement.bindValue];
        this.zoomElement.isSummaryElement = element?.isSummaryElement;
        // TODO: Fix hlog usage - $log.info( this.zoomElement.dataSource[this.zoomElement.bindValue] );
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
            removeFontOnPasteFromHtml(quillInstane);
        }
        editorConfig.readOnly = this.zoomElement?.isReadOnly;
        if (this.zoomMemoHtmlEditorComponent) {
            setHtmlConfigToComponent(this.zoomMemoHtmlEditorComponent, editorConfig);
        }
    }

    zoomMemoFormClickOk () {
        const dataSourceValue = this.getDataSourceValue(this.zoomElement.dataSource);
        if (!lodash.isEqual(this.zoomMemoTextValue, dataSourceValue[this.zoomElement.bindValue])) {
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
    }

    openZoomMemoForm(zoomElement: ZoomElementDataType, header?: string) {
        // TODO: Fix hlog usage - $log.info( "openTipZoomMemoForm" );
        this.textChanged = false;
        showModal(this.zoomMemoComponent.nativeElement);
        this.setElement( zoomElement, header );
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

