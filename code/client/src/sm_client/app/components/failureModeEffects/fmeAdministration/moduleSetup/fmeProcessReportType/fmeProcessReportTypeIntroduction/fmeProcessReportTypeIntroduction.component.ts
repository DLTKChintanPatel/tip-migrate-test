'use strict';

import {Component, OnInit, OnDestroy, ViewChild, AfterViewInit} from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { FmeProcessReportTypeIntroductionService } from './fmeProcessReportTypeIntroduction.service';
import {FmeProcessReportTypeDomain} from '../fmeProcessReportType.domain';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import {FmeProcessReportTypeCommonController} from "../fmeProcessReportTypeCommon.controller";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../../../utils/dxUtils/dxHtmlUtils";
import {
    TipZoomMemoFormComponent,
    ZoomElementDataType
} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
	selector: 'fme-process-report-type-introduction',
	templateUrl: './fmeProcessReportTypeIntroduction.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipZoomMemoFormComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class FmeProcessReportTypeIntroduction extends FmeProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    fmeProcessReportTypeIntroductionService: FmeProcessReportTypeIntroductionService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: FmeProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild("introHtmlEditor") introHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("headerHtmlEditor") headerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipZoomMemoFormComponent) introZoomMemoFormComponent: TipZoomMemoFormComponent;
    @ViewChild(TipZoomMemoFormComponent) headerZoomMemoFormComponent: TipZoomMemoFormComponent;
    constructor(fmeProcessReportTypeIntroductionService: FmeProcessReportTypeIntroductionService, angularDataService: AngularDataService,
                fmeProcessReportTypeDomain: FmeProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("fmeProcessReportTypeIntroduction", angularDataService, fmeProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService, router);
        
        this.fmeProcessReportTypeIntroductionService = fmeProcessReportTypeIntroductionService;
        this.angularDataService = angularDataService;
        this.domain = fmeProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.loadFmeProcessReportIntroductionMemoText();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.loadFmeProcessReportIntroductionMemoText();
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

    loadFmeProcessReportIntroductionMemoText() {
        if (this.domain.record && !this.domain.record.pageHeaderTextUpdated) {
            this.loadFmeProcessReportTypeMemoText('headerText', this.domain.record.pageHeaderMtsn);
        }
        if (this.domain.record && !this.domain.record.introTextUpdated) {
            this.loadFmeProcessReportTypeMemoText('introText', this.domain.record.introMtsn);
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
