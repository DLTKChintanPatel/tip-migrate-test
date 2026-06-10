import {AfterViewInit, Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy} from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskProcessReportTypeBodyAndClosingService } from './rskProcessReportTypeBodyAndClosing.service';
import { RskProcessReportTypeDomain } from '../rskProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {RskProcessReportTypeCommonController} from "../rskProcessReportTypeCommon.controller";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../../../utils/dxUtils/dxHtmlUtils";
import {DxHtmlEditorComponent} from "devextreme-angular";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {
    TipZoomMemoFormComponent,
    ZoomElementDataType
} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'rsk-process-report-type-body-and-closing',
    templateUrl: './rskProcessReportTypeBodyAndClosing.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipZoomMemoFormComponent,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskProcessReportTypeBodyAndClosing extends RskProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    readonly closeHtmlEditorComponent = viewChild<DxHtmlEditorComponent>("closeHtmlEditor");
    readonly footerHtmlEditorComponent = viewChild<DxHtmlEditorComponent>("footerHtmlEditor");
    readonly closeZoomMemoFormComponent = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    readonly footerZoomMemoFormComponent = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);

    constructor(
        readonly rskProcessReportTypeBodyAndClosingService: RskProcessReportTypeBodyAndClosingService,
        angularDataService: AngularDataService,
        readonly domain: RskProcessReportTypeDomain,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskProcessReportTypeBodyAndClosing", angularDataService, domain, navigationService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.loadRskProcessReportIntroductionMemoText();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.loadRskProcessReportIntroductionMemoText();
        });

        const currentSelectedRecord = this.domain.getCurrentSelectedRecord();
        const newRecord = this.domain.isNewRecord();
        if(isObjectNullOrEmpty(currentSelectedRecord) && !newRecord) {
            this.setRecord(currentSelectedRecord);
        }
    }

    ngAfterViewInit(): void {
        this.setEditorConfigForClose()
        this.getEditorConfigForFooter()
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadRskProcessReportIntroductionMemoText() {
        const record = this.domain.getRecord();
        if (record && !record.closeTextUpdated) {
            this.loadRskProcessReportTypeMemoText('closeText', record.closeMtsn);
        }
        if (record && !record.pageFooterTextUpdated) {
            this.loadRskProcessReportTypeMemoText('footerText', record.pageFooterMtsn);
        }
    }

    setEditorConfigForClose() {
        const closeEditor = this.closeHtmlEditorComponent();
        if (!closeEditor) return;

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
        setHtmlConfigToComponent(closeEditor, editorConfig);
    }

    getEditorConfigForFooter() {
        const footerEditor = this.footerHtmlEditorComponent();
        if (!footerEditor) return;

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
        setHtmlConfigToComponent(footerEditor, editorConfig);
    }

    openZoomMemoClosing( ) {
        let closeTextElement : ZoomElementDataType = {
            "id":            "pageHeader",
            "isReadOnly":    this.isFieldReadOnly(),
            "dataSource":    this.domain.record,  // Pass the signal, not the value
            "bindValue":     'closeText',
            "ngChangeEvent": this.closeTextEdit.bind(this),
        };

        const closeZoomComp = this.closeZoomMemoFormComponent();
        if (closeZoomComp) {
            closeZoomComp.openZoomMemoForm( closeTextElement );
        }
    }

    openZoomMemoFooter( ) {
        let pageFooterElement : ZoomElementDataType= {
            "id":            "pageIntro",
            "isReadOnly":    this.isFieldReadOnly(),
            "dataSource":    this.domain.record,  // Pass the signal, not the value
            "bindValue":     'pageFooterText',
            "ngChangeEvent": this.pageFooterTextEdit.bind(this),
        };

        const footerZoomComp = this.footerZoomMemoFormComponent();
        if (footerZoomComp) {
            footerZoomComp.openZoomMemoForm( pageFooterElement );
        }
    }

    closeTextEdit() {
        this.domain.record.update(r => ({
            ...r,
            closeTextUpdated: true
        }));
        this.domain.recordIsEdited();
    }

    pageFooterTextEdit() {
        this.domain.record.update(r => ({
            ...r,
            pageFooterTextUpdated: true,
        }));
        this.domain.recordIsEdited();
    }

    memoTextChanged(field: 'closeText' | 'pageFooterText', e: any) {
        // Only update on user interaction (ignore programmatic changes like record switching)
        if (e?.event) {
            this.domain.record.update(r => ({
                ...r,
                [field]: e.value
            }));
        }
    }

    // Helper method to update record fields (for split ngModel bindings)
    updateRecordField(field: string, value: any) {
        this.domain.record.update(r => ({...r, [field]: value}));
        this.domain.recordIsEdited();
    }
}
