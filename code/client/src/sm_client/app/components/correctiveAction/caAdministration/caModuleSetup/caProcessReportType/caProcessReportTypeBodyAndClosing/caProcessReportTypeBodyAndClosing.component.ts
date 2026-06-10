import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CaProcessReportTypeBodyAndClosingService } from './caProcessReportTypeBodyAndClosing.service';
import { CaProcessReportTypeDomain } from '../caProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {CaProcessReportTypeCommonController} from "../caProcessReportTypeCommon.controller";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../../../utils/dxUtils/dxHtmlUtils";
import {DxHtmlEditorComponent} from "devextreme-angular";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {
    TipZoomMemoFormComponent,
    ZoomElementDataType
} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'ca-process-report-type-body-and-closing',
    templateUrl: './caProcessReportTypeBodyAndClosing.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipZoomMemoFormComponent,
        TipAttributeDirectivesModule
    ],
})
export class CaProcessReportTypeBodyAndClosing extends CaProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    caProcessReportTypeBodyAndClosingService: CaProcessReportTypeBodyAndClosingService;
    angularDataService: AngularDataService;
    domain: CaProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    @ViewChild("closeHtmlEditor") closeHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("footerHtmlEditor") footerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipZoomMemoFormComponent) closeZoomMemoFormComponent: TipZoomMemoFormComponent;
    @ViewChild(TipZoomMemoFormComponent) footerZoomMemoFormComponent: TipZoomMemoFormComponent;
    constructor(caProcessReportTypeBodyAndClosingService: CaProcessReportTypeBodyAndClosingService, angularDataService: AngularDataService,
                caProcessReportTypeDomain: CaProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("caProcessReportTypeBodyAndClosing", angularDataService, caProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService, router);

        this.caProcessReportTypeBodyAndClosingService = caProcessReportTypeBodyAndClosingService;
        this.domain = caProcessReportTypeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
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
        this.setEditorConfigForClose()
        this.getEditorConfigForFooter()
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadCaProcessReportIntroductionMemoText() {
        if (this.domain.record && !this.domain.record.closeTextUpdated) {
            this.loadCaProcessReportTypeMemoText('closeText', this.domain.record.closeMtsn);
        }
        if (this.domain.record && !this.domain.record.pageFooterTextUpdated) {
            this.loadCaProcessReportTypeMemoText('footerText', this.domain.record.pageFooterMtsn);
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
