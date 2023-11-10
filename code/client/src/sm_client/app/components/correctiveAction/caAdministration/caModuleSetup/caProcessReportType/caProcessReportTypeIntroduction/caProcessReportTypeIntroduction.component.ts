// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import {Component, OnInit, OnDestroy, ViewChild, AfterViewInit} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { CaProcessReportTypeIntroductionService } from './caProcessReportTypeIntroduction.service';
import {CaProcessReportTypeDomain} from '../caProcessReportType.domain';
import { AngularDataService } from "../../../../../../common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import {CaProcessReportTypeCommonController} from "../caProcessReportTypeCommon.controller";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent} from "../../../../../../utils/dxUtils/dxHtmlUtils";
import {
    TipZoomMemoFormComponent,
    ZoomElementDataType
} from "../../../../../common/tipZoomMemoForm/tipZoomMemoForm.component";
import {isObjectNullOrEmpty} from "../../../../../../utils/objectUtils";
// import Delta from 'quill-delta'

@Component({
	selector: 'ca-process-report-type-introduction',
	templateUrl: './caProcessReportTypeIntroduction.html'
  })
export class CaProcessReportTypeIntroduction extends CaProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    caProcessReportTypeIntroductionService: CaProcessReportTypeIntroductionService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CaProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    @ViewChild("introHtmlEditor") introHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("headerHtmlEditor") headerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipZoomMemoFormComponent) introZoomMemoFormComponent: TipZoomMemoFormComponent;
    @ViewChild(TipZoomMemoFormComponent) headerZoomMemoFormComponent: TipZoomMemoFormComponent;
    constructor(caProcessReportTypeIntroductionService: CaProcessReportTypeIntroductionService, angularDataService: AngularDataService,
                caProcessReportTypeDomain: CaProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("caProcessReportTypeIntroduction", angularDataService, caProcessReportTypeDomain, messageDialogBoxService, uiRouter, tipSharedService);
        
        this.caProcessReportTypeIntroductionService = caProcessReportTypeIntroductionService;
        this.angularDataService = angularDataService;
        this.domain = caProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.loadCaProcessReportIntroductionMemoText();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.loadCaProcessReportIntroductionMemoText();
        });

        if(isObjectNullOrEmpty(this.domain.currentSelectedRecord) && !this.domain.newRecord) {
            this.setRecord(this.domain.currentSelectedRecord);
        }
    }

    ngAfterViewInit(): void {
        this.setEditorConfigForIntro();
        this.setEditorConfigForHeader();

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadCaProcessReportIntroductionMemoText() {
        if (this.domain.record && !this.domain.record.pageHeaderTextUpdated) {
            this.loadCaProcessReportTypeMemoText('headerText', this.domain.record.pageHeaderMtsn);
        }
        if (this.domain.record && !this.domain.record.introTextUpdated) {
            this.loadCaProcessReportTypeMemoText('introText', this.domain.record.introMtsn);
        }
    }

    setEditorConfigForIntro() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.introTextEdit();
                }
            });
            quillInstane.clipboard.addMatcher(Node.ELEMENT_NODE, (node, delta) => { 
                delta.ops = delta.ops.map(op => {
                    if (op.attributes !== undefined && op.attributes !== null) {
                        op.attributes.font = 'Unifont';
                    }
                    return {
                        attributes: op.attributes,
                        insert: op.insert
                    }
                })
                return delta;
            })  
        };
        setHtmlConfigToComponent(this.introHtmlEditorComponent, editorConfig);
    }

    setEditorConfigForHeader() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.pageHeaderTextEdit();
                }
            }); 
            // quillInstane.clipboard.addMatcher(Node.TEXT_NODE, function(node, delta) {
            //     delta.ops = delta.ops.map(op => {  
            //         if(op.attributes !== undefined && op.attributes !== null) {
            //             op.attributes.font = 'Unifont';
            //         }
            //         return {
            //             attributes: op.attributes,
            //             insert: op.insert
            //         } 
            //     })  
            //     return delta
            //   });
            quillInstane.clipboard.addMatcher(Node.ELEMENT_NODE, (node, delta) => {  
                delta.ops = delta.ops.map(op => {  
                    if(op.attributes !== undefined && op.attributes !== null) {
                        op.attributes.font = 'Unifont';
                    }
                    return {
                        attributes: op.attributes,
                        insert: op.insert
                    } 
                })  
                return delta  
            })  
        };
        setHtmlConfigToComponent(this.headerHtmlEditorComponent, editorConfig);
    }

    openZoomMemoPageHeader( ) {
        let pageHeaderElement : ZoomElementDataType = {
            "id":            "pageHeader",
            "isReadOnly":    this.isFieldReadOnly(),
            "dataSource":    this.domain.record,
            "bindValue":     'pageHeaderText',
            "ngChangeEvent": this.pageHeaderTextEdit.bind(this),
        };
        this.headerZoomMemoFormComponent.openZoomMemoForm( pageHeaderElement );
    }

    openZoomMemoIntroduction( ) {
        let pageIntroElement : ZoomElementDataType = {
            "id":            "pageIntro",
            "isReadOnly":    this.isFieldReadOnly(),
            "dataSource":    this.domain.record,
            "bindValue":     'introText',
            "ngChangeEvent": this.introTextEdit.bind(this),
        };
        this.introZoomMemoFormComponent.openZoomMemoForm( pageIntroElement );
    }

    introTextEdit() {
        this.domain.record.introTextUpdated = true;
        this.domain.recordIsEdited();
    }

    pageHeaderTextEdit() {
        this.domain.record.pageHeaderTextUpdated = true;
        this.domain.recordIsEdited();
    }
}
