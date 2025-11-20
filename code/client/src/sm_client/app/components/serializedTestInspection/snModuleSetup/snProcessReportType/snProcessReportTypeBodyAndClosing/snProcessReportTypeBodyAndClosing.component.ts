import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnProcessReportTypeBodyAndClosingService } from './snProcessReportTypeBodyAndClosing.service';
import { SnProcessReportTypeDomain } from '../snProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {SnProcessReportTypeCommonController} from "../snProcessReportTypeCommon.controller";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../../utils/dxUtils/dxHtmlUtils";
import {DxHtmlEditorComponent} from "devextreme-angular";
import { NavigationService } from '../../../../../services/navigation.service';
import {
    TipZoomMemoFormComponent,
    ZoomElementDataType
} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'sn-process-report-type-body-and-closing',
    templateUrl: './snProcessReportTypeBodyAndClosing.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipZoomMemoFormComponent,
        TipTrueFalseValueDirective
    ]
})
export class SnProcessReportTypeBodyAndClosing extends SnProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    snProcessReportTypeBodyAndClosingService: SnProcessReportTypeBodyAndClosingService;
    angularDataService: AngularDataService;
    domain: SnProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    @ViewChild("footerHtmlEditor") footerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipZoomMemoFormComponent) footerZoomMemoFormComponent: TipZoomMemoFormComponent;
    constructor(snProcessReportTypeBodyAndClosingService: SnProcessReportTypeBodyAndClosingService, angularDataService: AngularDataService,
                snProcessReportTypeDomain: SnProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("snProcessReportTypeBodyAndClosing", angularDataService, snProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService, router);

        this.snProcessReportTypeBodyAndClosingService = snProcessReportTypeBodyAndClosingService;
        this.domain = snProcessReportTypeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.loadSnProcessReportIntroductionMemoText();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.loadSnProcessReportIntroductionMemoText();
        });

        if(isObjectNullOrEmpty(this.domain.currentSelectedRecord) && !this.domain.newRecord) {
            this.setRecord(this.domain.currentSelectedRecord);
        }
    }

    ngAfterViewInit(): void {
        this.getEditorConfigForFooter()
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadSnProcessReportIntroductionMemoText() {
        if (this.domain.record && (this.domain.record.isTextRevised == null || this.domain.record.isTextRevised == 'F')) {
            this.loadSnProcessReportTypeMemoText('footerText', this.domain.record.pageFooterMtsn);
        }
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

    openZoomMemoFooter( ) {
        let pageFooterElement : ZoomElementDataType= {
            "id":            "footerText",
            "isReadOnly":    this.isFieldReadOnly(),
            "dataSource":    this.domain.record,
            "bindValue":     'bodyText',
            "ngChangeEvent": this.pageFooterTextEdit.bind(this),
        };

        this.footerZoomMemoFormComponent.openZoomMemoForm( pageFooterElement );
    }

    pageFooterTextEdit() {
        this.domain.record.isTextRevised = "T";
        this.domain.recordIsEdited();
    }
}
