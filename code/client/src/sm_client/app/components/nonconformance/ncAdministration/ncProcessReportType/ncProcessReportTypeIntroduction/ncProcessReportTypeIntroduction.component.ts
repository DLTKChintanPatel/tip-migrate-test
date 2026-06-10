'use strict';

import {Component, OnInit, OnDestroy, ViewChild, AfterViewInit} from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { NcProcessReportTypeIntroductionService } from './ncProcessReportTypeIntroduction.service';
import {NcProcessReportTypeDomain} from '../ncProcessReportType.domain';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import {NcProcessReportTypeCommonController} from "../ncProcessReportTypeCommon.controller";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../../utils/dxUtils/dxHtmlUtils";
import {
    TipZoomMemoFormComponent,
    ZoomElementDataType
} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'nc-process-report-type-introduction',
	templateUrl: './ncProcessReportTypeIntroduction.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipZoomMemoFormComponent,
        TipTrueFalseValueDirective
    ],
  })
export class NcProcessReportTypeIntroduction extends NcProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    ncProcessReportTypeIntroductionService: NcProcessReportTypeIntroductionService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild("introHtmlEditor") introHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("headerHtmlEditor") headerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipZoomMemoFormComponent) introZoomMemoFormComponent: TipZoomMemoFormComponent;
    @ViewChild(TipZoomMemoFormComponent) headerZoomMemoFormComponent: TipZoomMemoFormComponent;
    constructor(ncProcessReportTypeIntroductionService: NcProcessReportTypeIntroductionService, angularDataService: AngularDataService,
                ncProcessReportTypeDomain: NcProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("ncProcessReportTypeIntroduction", angularDataService, ncProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService, router);
        
        this.ncProcessReportTypeIntroductionService = ncProcessReportTypeIntroductionService;
        this.angularDataService = angularDataService;
        this.domain = ncProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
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
        this.setEditorConfigForIntro();
        this.setEditorConfigForHeader();

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadNcProcessReportIntroductionMemoText() {
        if (this.domain.record && !this.domain.record.headerEdited) {
            this.loadNcProcessReportTypeMemoText('headerText', this.domain.record.pageHeaderMtsn);
        }
        if (this.domain.record && !this.domain.record.introductionEdited) {
            this.loadNcProcessReportTypeMemoText('introductionMemoText', this.domain.record.introMtsn);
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
                    this.introductionMemoTextEdit();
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
            "bindValue":     'reportMemoText',
            "ngChangeEvent": this.pageHeaderTextEdit.bind(this),
        };
        this.headerZoomMemoFormComponent.openZoomMemoForm( pageHeaderElement );
    }

    openZoomMemoIntroduction( ) {
        let pageIntroElement : ZoomElementDataType = {
            "id":            "pageIntro",
            "isReadOnly":    this.isFieldReadOnly(),
            "dataSource":    this.domain.record,
            "bindValue":     'introductionMemoText',
            "ngChangeEvent": this.introductionMemoTextEdit.bind(this),
        };
        this.introZoomMemoFormComponent.openZoomMemoForm( pageIntroElement );
    }

    introductionMemoTextEdit() {
        this.domain.record.introductionEdited = true;
        this.domain.recordIsEdited();
    }

    pageHeaderTextEdit() {
        this.domain.record.headerEdited = true;
        this.domain.recordIsEdited();
    }
}
