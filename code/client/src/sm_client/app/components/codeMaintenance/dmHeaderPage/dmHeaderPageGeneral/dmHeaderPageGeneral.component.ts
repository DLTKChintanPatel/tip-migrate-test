'use strict';
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import BaseComponentController from '../../../baseComponent.controller';
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../utils/dxUtils/dxHtmlUtils";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {TipZoomMemoFormComponent, ZoomElementDataType} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { DmHeaderPageGeneralService } from './dmHeaderPageGeneral.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmHeaderPageDomain } from '../dmHeaderPage.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'dm-header-page-general',
    templateUrl: './dmHeaderPageGeneral.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipZoomMemoFormComponent,
        TipAttributeDirectivesModule
    ]
})

export class DmHeaderPageGeneral extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    dmHeaderPageGeneralService: DmHeaderPageGeneralService;
    angularDataService: AngularDataService;
    domain: DmHeaderPageDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    headerLoading: boolean;

    @ViewChild("headerHtmlEditor") headerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipZoomMemoFormComponent) headerZoomMemoFormComponent: TipZoomMemoFormComponent;
    constructor(dmHeaderPageGeneralService: DmHeaderPageGeneralService, angularDataService: AngularDataService,
                dmHeaderPageDomain: DmHeaderPageDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("dmHeaderPageGeneral", angularDataService, navigationService, dmHeaderPageDomain, tipSharedService, router);

        this.dmHeaderPageGeneralService = dmHeaderPageGeneralService;
        this.domain = dmHeaderPageDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.headerLoading = false;
        this.loadDmHeaderPageHeader();
        this.subscribeToEventQueueService(this.domain, 'DM_HEADER_PAGE_RECORD_CHANGED', () => {
            this.loadDmHeaderPageHeader();
        });
    }

    ngAfterViewInit(): void {
        this.getEditorConfigForHeader();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadDmHeaderPageHeader() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageHeaderTextUpdated) {
            let dmHeaderPageHeaderRequestDto: MemoRequestDTO = {
                'moduleType':   'DM',
                'rStatus':      'A',
                'mtsn':         this.domain.currentSelectedRecord.pageHeaderMtsn,
                'businessUnit': this.domain.currentSelectedRecord.businessUnit
            };
            if (dmHeaderPageHeaderRequestDto.mtsn != null && dmHeaderPageHeaderRequestDto.mtsn != 0) {
                this.dmHeaderPageGeneralService.getMemoText(dmHeaderPageHeaderRequestDto).subscribe(data => {
                    if (data && data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data) {
                            this.headerLoading = true;
                            this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                            this.domain.currentSelectedRecord.pageHeaderText = data.memoHtml;
                            setTimeout(() => {
                                this.headerLoading = false;
                            }, 300);
                        }
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                this.domain.currentSelectedRecord.pageHeaderText = '';
            }
        }
    }

    getEditorConfigForHeader() {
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

    pageHeaderTextEdit() {
        this.domain.currentSelectedRecord.pageHeaderTextUpdated = true;
        this.domain.dataModified();
    }

    openZoomMemoFooter( ) {
        let pageFooterElement : ZoomElementDataType= {
            "id":            "pageHeaderText",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'pageHeaderText',
            "ngChangeEvent": this.pageHeaderTextEdit.bind(this),
        };

        this.headerZoomMemoFormComponent.openZoomMemoForm( pageFooterElement );
    }
}
