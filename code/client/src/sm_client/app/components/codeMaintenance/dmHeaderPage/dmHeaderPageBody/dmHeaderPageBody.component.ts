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
import { DmHeaderPageBodyService } from './dmHeaderPageBody.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmHeaderPageDomain } from '../dmHeaderPage.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'dm-header-page-body',
    templateUrl: './dmHeaderPageBody.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipZoomMemoFormComponent,
        TipAttributeDirectivesModule
    ]
})

export class DmHeaderPageBody extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    dmHeaderPageBodyService: DmHeaderPageBodyService;
    angularDataService: AngularDataService;
    domain: DmHeaderPageDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    pageFooterLoading: boolean;

    @ViewChild("footerHtmlEditor") footerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipZoomMemoFormComponent) footerZoomMemoFormComponent: TipZoomMemoFormComponent;
    constructor(dmHeaderPageBodyService: DmHeaderPageBodyService, angularDataService: AngularDataService,
                dmHeaderPageDomain: DmHeaderPageDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("dmHeaderPageBody", angularDataService, navigationService, dmHeaderPageDomain, tipSharedService, router);

        this.dmHeaderPageBodyService = dmHeaderPageBodyService;
        this.domain = dmHeaderPageDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.pageFooterLoading = false;
        this.loadDmHeaderPageFooter();
        this.subscribeToEventQueueService(this.domain, 'DM_HEADER_PAGE_RECORD_CHANGED', () => {
            this.loadDmHeaderPageFooter();
        });
}

    ngAfterViewInit(): void {
        this.getEditorConfigForFooter();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadDmHeaderPageFooter() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageFooterTextUpdated) {
            let dmHeaderPageHeaderRequestDto: MemoRequestDTO = {
                'moduleType':   'DM',
                'rStatus':      'A',
                'mtsn':         this.domain.currentSelectedRecord.pageFooterMtsn,
                'businessUnit': this.domain.currentSelectedRecord.businessUnit
            };
            if (dmHeaderPageHeaderRequestDto.mtsn != null && dmHeaderPageHeaderRequestDto.mtsn != 0) {
                this.dmHeaderPageBodyService.getMemoText(dmHeaderPageHeaderRequestDto).subscribe(data => {
                    if (data && data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data) {
                            this.pageFooterLoading = true;
                            this.domain.currentSelectedRecord.pageFooterTextUpdated = false;
                            this.domain.currentSelectedRecord.pageFooterText = data.memoHtml;
                            setTimeout(() => {
                                this.pageFooterLoading = false;
                            }, 300);
                        }
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageFooterTextUpdated = false;
                this.domain.currentSelectedRecord.pageFooterText = '';
            }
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

    pageFooterTextEdit() {
        this.domain.currentSelectedRecord.pageFooterTextUpdated = true;
        this.domain.dataModified();
    }

    openZoomMemoFooter( ) {
        let pageFooterElement : ZoomElementDataType= {
            "id":            "pageFooterText",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'pageFooterText',
            "ngChangeEvent": this.pageFooterTextEdit.bind(this),
        };

        this.footerZoomMemoFormComponent.openZoomMemoForm( pageFooterElement );
    }
}
