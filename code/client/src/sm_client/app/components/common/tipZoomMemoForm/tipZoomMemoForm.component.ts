'use strict';
import * as lodash from 'lodash';
import { OnInit, AfterViewInit, Component, ElementRef, Input, Output, ViewChild, EventEmitter } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../../utils/dxUtils/dxHtmlUtils';
import { makeModalResizableAndDraggable, showModal, hideModal, removeNegativeTabIndexFromExistingModals } from '../../../utils/htmlComponentUtils';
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
    @Input() lang: any;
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

    setElement ( element, header ) {
        this.zoomElement = element;
        this.setEditorConfig();
        this.header = header;
        this.zoomMemoTextValue = this.zoomElement.dataSource[this.zoomElement.bindValue];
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
                        this.zoomElement.dataSource[this.zoomElement.bindValue] = this.zoomMemoTextValue;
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
        if (!lodash.isEqual(this.zoomMemoTextValue, this.zoomElement.dataSource[this.zoomElement.bindValue])) {
            this.zoomElement.dataSource[this.zoomElement.bindValue] = this.zoomMemoTextValue;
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

        if (this.restoreTabIndex) {
            this.restoreTabIndex();
            this.restoreTabIndex = null;
        }
    }

    openZoomMemoForm(zoomElement: ZoomElementDataType, header?: string) {
        // TODO: Fix hlog usage - $log.info( "openTipZoomMemoForm" );
        this.textChanged = false;

        showModal(this.zoomMemoComponent.nativeElement);

        // TFS-2528907: Remove tabindex=-1 from modals to allow nested DevExtreme dialog inputs to receive focus
        setTimeout(() => {
            this.restoreTabIndex = removeNegativeTabIndexFromExistingModals();
        }, 100);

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

