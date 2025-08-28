// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import {Component, OnInit, OnDestroy, ViewChild, AfterViewInit} from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ChProcessReportTypeIntroductionService } from './chProcessReportTypeIntroduction.service';
import {ChProcessReportTypeDomain} from '../chProcessReportType.domain';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import {ChProcessReportTypeCommonController} from "../chProcessReportTypeCommon.controller";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../../../utils/dxUtils/dxHtmlUtils";
import {
    TipZoomMemoFormComponent,
    ZoomElementDataType
} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";

@Component({
	selector: 'ch-process-report-type-introduction',
	templateUrl: './chProcessReportTypeIntroduction.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipZoomMemoFormComponent
    ],    
  })
export class ChProcessReportTypeIntroduction extends ChProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    chProcessReportTypeIntroductionService: ChProcessReportTypeIntroductionService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ChProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild("introHtmlEditor") introHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("headerHtmlEditor") headerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipZoomMemoFormComponent) introZoomMemoFormComponent: TipZoomMemoFormComponent;
    @ViewChild(TipZoomMemoFormComponent) headerZoomMemoFormComponent: TipZoomMemoFormComponent;
    constructor(chProcessReportTypeIntroductionService: ChProcessReportTypeIntroductionService, angularDataService: AngularDataService,
                chProcessReportTypeDomain: ChProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("chProcessReportTypeIntroduction", angularDataService, chProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);
        
        this.chProcessReportTypeIntroductionService = chProcessReportTypeIntroductionService;
        this.angularDataService = angularDataService;
        this.domain = chProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.loadChProcessReportIntroductionMemoText();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.loadChProcessReportIntroductionMemoText();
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

    loadChProcessReportIntroductionMemoText() {
        if (this.domain.record && !this.domain.record.pageHeaderTextUpdated) {
            this.loadChProcessReportTypeMemoText('headerText', this.domain.record.pageHeaderMtsn);
        }
        if (this.domain.record && !this.domain.record.introductionTextUpdated) {
            this.loadChProcessReportTypeMemoText('introductionText', this.domain.record.introductionMtsn);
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
                    this.introductionTextEdit();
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
            "bindValue":     'introductionText',
            "ngChangeEvent": this.introductionTextEdit.bind(this),
        };
        this.introZoomMemoFormComponent.openZoomMemoForm( pageIntroElement );
    }

    introductionTextEdit() {
        this.domain.record.introductionTextUpdated = true;
        this.domain.recordIsEdited();
    }

    pageHeaderTextEdit() {
        this.domain.record.pageHeaderTextUpdated = true;
        this.domain.recordIsEdited();
    }
}
