import {Component, OnInit, OnDestroy, viewChild, AfterViewInit, ChangeDetectionStrategy} from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RskProcessReportTypeIntroductionService } from './rskProcessReportTypeIntroduction.service';
import {RskProcessReportTypeDomain} from '../rskProcessReportType.domain';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import {RskProcessReportTypeCommonController} from "../rskProcessReportTypeCommon.controller";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../../../utils/dxUtils/dxHtmlUtils";
import {
    TipZoomMemoFormComponent,
    ZoomElementDataType
} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'rsk-process-report-type-introduction',
	templateUrl: './rskProcessReportTypeIntroduction.html',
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
export class RskProcessReportTypeIntroduction extends RskProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    readonly introHtmlEditorComponent = viewChild<DxHtmlEditorComponent>("introHtmlEditor");
    readonly headerHtmlEditorComponent = viewChild<DxHtmlEditorComponent>("headerHtmlEditor");
    readonly introZoomMemoFormComponent = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    readonly headerZoomMemoFormComponent = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);

    constructor(
        readonly rskProcessReportTypeIntroductionService: RskProcessReportTypeIntroductionService,
        angularDataService: AngularDataService,
        readonly domain: RskProcessReportTypeDomain,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskProcessReportTypeIntroduction", angularDataService, domain, navigationService, tipSharedService, router);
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
        this.setEditorConfigForIntro();
        this.setEditorConfigForHeader();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadRskProcessReportIntroductionMemoText() {
        const record = this.domain.getRecord();
        if (record && !record.pageHeaderTextUpdated) {
            this.loadRskProcessReportTypeMemoText('headerText', record.pageHeaderMtsn);
        }
        if (record && !record.introTextUpdated) {
            this.loadRskProcessReportTypeMemoText('introText', record.introMtsn);
        }
    }

    setEditorConfigForIntro() {
        const introEditor = this.introHtmlEditorComponent();
        if (!introEditor) return;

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
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(introEditor, editorConfig);
    }

    setEditorConfigForHeader() {
        const headerEditor = this.headerHtmlEditorComponent();
        if (!headerEditor) return;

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
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(headerEditor, editorConfig);
    }

    openZoomMemoPageHeader( ) {
        let pageHeaderElement : ZoomElementDataType = {
            "id":            "pageHeader",
            "isReadOnly":    this.isFieldReadOnly(),
            "dataSource":    this.domain.record,  // Pass the signal, not the value
            "bindValue":     'pageHeaderText',
            "ngChangeEvent": this.pageHeaderTextEdit.bind(this),
        };
        const headerZoomComp = this.headerZoomMemoFormComponent();
        if (headerZoomComp) {
            headerZoomComp.openZoomMemoForm( pageHeaderElement );
        }
    }

    openZoomMemoIntroduction( ) {
        let pageIntroElement : ZoomElementDataType = {
            "id":            "pageIntro",
            "isReadOnly":    this.isFieldReadOnly(),
            "dataSource":    this.domain.record,  // Pass the signal, not the value
            "bindValue":     'introText',
            "ngChangeEvent": this.introTextEdit.bind(this),
        };
        const introZoomComp = this.introZoomMemoFormComponent();
        if (introZoomComp) {
            introZoomComp.openZoomMemoForm( pageIntroElement );
        }
    }

    introTextEdit() {
        this.domain.record.update(r => ({
            ...r,
            introTextUpdated: true
        }));
        this.domain.recordIsEdited();
    }

    pageHeaderTextEdit() {
        this.domain.record.update(r => ({
            ...r,
            pageHeaderTextUpdated: true,
        }));
        this.domain.recordIsEdited();
    }

    memoTextChanged(field: 'introText' | 'pageHeaderText', e: any) {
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
