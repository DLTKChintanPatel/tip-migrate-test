import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { NcProcessReportTypeBodyAndClosingService } from './ncProcessReportTypeBodyAndClosing.service';
import { NcProcessReportTypeDomain } from '../ncProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {NcProcessReportTypeCommonController} from "../ncProcessReportTypeCommon.controller";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../../utils/dxUtils/dxHtmlUtils";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {
    TipZoomMemoFormComponent,
    ZoomElementDataType
} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'nc-process-report-type-body-and-closing',
    templateUrl: './ncProcessReportTypeBodyAndClosing.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipZoomMemoFormComponent,
        TipTrueFalseValueDirective
    ],
})
export class NcProcessReportTypeBodyAndClosing extends NcProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    ncProcessReportTypeBodyAndClosingService: NcProcessReportTypeBodyAndClosingService;
    angularDataService: AngularDataService;
    domain: NcProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    @ViewChild("closeHtmlEditor") closeHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("footerHtmlEditor") footerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipZoomMemoFormComponent) closeZoomMemoFormComponent: TipZoomMemoFormComponent;
    @ViewChild(TipZoomMemoFormComponent) footerZoomMemoFormComponent: TipZoomMemoFormComponent;
    constructor(ncProcessReportTypeBodyAndClosingService: NcProcessReportTypeBodyAndClosingService, angularDataService: AngularDataService,
                ncProcessReportTypeDomain: NcProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("ncProcessReportTypeBodyAndClosing", angularDataService, ncProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService, router);

        this.ncProcessReportTypeBodyAndClosingService = ncProcessReportTypeBodyAndClosingService;
        this.domain = ncProcessReportTypeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.loadNcProcessReportIntroductionMemoText();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.loadNcProcessReportIntroductionMemoText();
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

    loadNcProcessReportIntroductionMemoText() {
        if (this.domain.record && !this.domain.record.closingEdited) {
            this.loadNcProcessReportTypeMemoText('closingMemoText', this.domain.record.closeMtsn);
        }
        if (this.domain.record && !this.domain.record.footerEdited) {
            this.loadNcProcessReportTypeMemoText('footerText', this.domain.record.pageFooterMtsn);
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
            "bindValue":     'closingMemoText',
            "ngChangeEvent": this.closeTextEdit.bind(this),
        };

        this.closeZoomMemoFormComponent.openZoomMemoForm( closeTextElement );
    }

    openZoomMemoFooter( ) {
        let pageFooterElement : ZoomElementDataType= {
            "id":            "pageIntro",
            "isReadOnly":    this.isFieldReadOnly(),
            "dataSource":    this.domain.record,
            "bindValue":     'reportFooterMemoText',
            "ngChangeEvent": this.pageFooterTextEdit.bind(this),
        };

        this.footerZoomMemoFormComponent.openZoomMemoForm( pageFooterElement );
    }

    closeTextEdit() {
        this.domain.record.closingEdited = true;
        this.domain.recordIsEdited();
    }

    pageFooterTextEdit() {
        this.domain.record.footerEdited = true;
        this.domain.recordIsEdited();
    }

    changeShowCa() {
        if (this.domain.record.showCauseCa == "T") {
            this.domain.record.showBlankWca = "F";
        }
        this.domain.recordIsEdited();
    }

    showDisp() {
        if (this.domain.record.showDisposition == "T") {
            this.domain.record.showBlankWd = "F";
        }
        this.domain.recordIsEdited();
    }

    showApp() {
        if (this.domain.record.showApprovals == "T") {
            this.domain.record.showBlankWa = "F";
        }
        this.domain.recordIsEdited();
    }

    showClose() {
        if (this.domain.record.showClosure == "T") {
            this.domain.record.showBlankWcl = "F";
        }
        this.domain.recordIsEdited();
    }
}
