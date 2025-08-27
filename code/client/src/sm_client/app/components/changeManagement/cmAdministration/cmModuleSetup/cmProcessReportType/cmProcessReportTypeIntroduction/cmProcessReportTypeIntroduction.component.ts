// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import {Component, OnInit, OnDestroy, ViewChild, AfterViewInit} from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CmProcessReportTypeIntroductionService } from './cmProcessReportTypeIntroduction.service';
import {CmProcessReportTypeDomain} from '../cmProcessReportType.domain';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import {CmProcessReportTypeCommonController} from "../cmProcessReportTypeCommon.controller";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../../../utils/dxUtils/dxHtmlUtils";
import {
    TipZoomMemoFormComponent,
    ZoomElementDataType
} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
	selector: 'cm-process-report-type-introduction',
	templateUrl: './cmProcessReportTypeIntroduction.html',
	standalone: true,
	imports: [
		CommonModule,
		TipZoomMemoFormComponent,
		DxHtmlEditorComponent,
		FormsModule,
		DxHtmlEditorModule
	]
})
export class CmProcessReportTypeIntroduction extends CmProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    cmProcessReportTypeIntroductionService: CmProcessReportTypeIntroductionService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CmProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild("introHtmlEditor") introHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("headerHtmlEditor") headerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipZoomMemoFormComponent) introZoomMemoFormComponent: TipZoomMemoFormComponent;
    @ViewChild(TipZoomMemoFormComponent) headerZoomMemoFormComponent: TipZoomMemoFormComponent;
    constructor(cmProcessReportTypeIntroductionService: CmProcessReportTypeIntroductionService, angularDataService: AngularDataService,
                cmProcessReportTypeDomain: CmProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("cmProcessReportTypeIntroduction", angularDataService, cmProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);
        
        this.cmProcessReportTypeIntroductionService = cmProcessReportTypeIntroductionService;
        this.angularDataService = angularDataService;
        this.domain = cmProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.loadCmProcessReportIntroductionMemoText();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.loadCmProcessReportIntroductionMemoText();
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

    loadCmProcessReportIntroductionMemoText() {
        if (this.domain.record && !this.domain.record.pageHeaderTextUpdated) {
            this.loadCmProcessReportTypeMemoText('headerText', this.domain.record.pageHeaderMtsn);
        }
        if (this.domain.record && !this.domain.record.introTextUpdated) {
            this.loadCmProcessReportTypeMemoText('introText', this.domain.record.introMtsn);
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
            removeFontOnPasteFromHtml(quillInstane);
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
            removeFontOnPasteFromHtml(quillInstane);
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
