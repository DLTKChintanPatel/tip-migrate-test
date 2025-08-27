// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ApqProcessReportTypeBodyAndClosingService } from './apqProcessReportTypeBodyAndClosing.service';
import { ApqProcessReportTypeDomain } from '../apqProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ApqProcessReportTypeCommonController} from "../apqProcessReportTypeCommon.controller";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import {DxHtmlEditorComponent} from "devextreme-angular";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {
    TipZoomMemoFormComponent,
    ZoomElementDataType
} from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';

@Component({
    selector: 'apq-process-report-type-body-and-closing',
    templateUrl: './apqProcessReportTypeBodyAndClosing.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipZoomMemoFormComponent
    ],    
})
export class ApqProcessReportTypeBodyAndClosing extends ApqProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    apqProcessReportTypeBodyAndClosingService: ApqProcessReportTypeBodyAndClosingService;
    angularDataService: AngularDataService;
    domain: ApqProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newApqProcessReportTypeRecord: any;
    vari: any[];

    @ViewChild("closeHtmlEditor") closeHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("footerHtmlEditor") footerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipZoomMemoFormComponent) closeZoomMemoFormComponent: TipZoomMemoFormComponent;
    @ViewChild(TipZoomMemoFormComponent) footerZoomMemoFormComponent: TipZoomMemoFormComponent;
    constructor(apqProcessReportTypeBodyAndClosingService: ApqProcessReportTypeBodyAndClosingService, angularDataService: AngularDataService,
                apqProcessReportTypeDomain: ApqProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("apqProcessReportTypeBodyAndClosing", angularDataService, apqProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);

        this.apqProcessReportTypeBodyAndClosingService = apqProcessReportTypeBodyAndClosingService;
        this.domain = apqProcessReportTypeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.loadApqProcessReportIntroductionMemoText();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.loadApqProcessReportIntroductionMemoText();
        });

        if(isObjectNullOrEmpty(this.domain.currentSelectedRecord) && !this.domain.newRecord) {
            this.setRecord(this.domain.currentSelectedRecord);
        }
    }

    ngAfterViewInit(): void {
        this.setEditorConfigForClose()
        this.getEditorConfigForFooter()
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadApqProcessReportIntroductionMemoText() {
        if (this.domain.record && !this.domain.record.closeTextUpdated) {
            this.loadApqProcessReportTypeMemoText('closeText', this.domain.record.closeMtsn);
        }
        if (this.domain.record && !this.domain.record.pageFooterTextUpdated) {
            this.loadApqProcessReportTypeMemoText('footerText', this.domain.record.pageFooterMtsn);
        }
    }

    setEditorConfigForClose() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.closeTextEdit();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.closeHtmlEditorComponent, editorConfig);
    }

    getEditorConfigForFooter() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.pageFooterTextEdit();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.footerHtmlEditorComponent, editorConfig);
    }

    openZoomMemoClosing( ) {
        let closeTextElement : ZoomElementDataType = {
            "id":            "pageHeader",
            "isReadOnly":    this.isFieldReadOnly(),
            "dataSource":    this.domain.record,
            "bindValue":     'closeText',
            "ngChangeEvent": this.closeTextEdit.bind(this),
        };

        this.closeZoomMemoFormComponent.openZoomMemoForm( closeTextElement );
    }

    openZoomMemoFooter( ) {
        let pageFooterElement : ZoomElementDataType= {
            "id":            "pageIntro",
            "isReadOnly":    this.isFieldReadOnly(),
            "dataSource":    this.domain.record,
            "bindValue":     'pageFooterText',
            "ngChangeEvent": this.pageFooterTextEdit.bind(this),
        };

        this.footerZoomMemoFormComponent.openZoomMemoForm( pageFooterElement );
    }

    closeTextEdit() {
        this.domain.record.closeTextUpdated = true;
        this.domain.recordIsEdited();
    }

    pageFooterTextEdit() {
        this.domain.record.pageFooterTextUpdated = true;
        this.domain.recordIsEdited();
    }
}
