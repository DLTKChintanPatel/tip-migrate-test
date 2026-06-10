'use strict';

import { Component, OnDestroy, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApqTypeCommentsService } from './apqTypeComments.service';
import { ApqTypeService } from '../apqType.service';
import { ApqTypeDomain } from '../apqType.domain';
import ApqTypeCommonController from '../apqTypeCommonController';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../../../../../utils/dxUtils/dxHtmlUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

@Component({
	selector: 'apq-type-comments',
	templateUrl: './apqTypeComments.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent
    ],    
  })
export class ApqTypeComments extends ApqTypeCommonController implements OnInit, OnDestroy {
    apqTypeCommentsService: ApqTypeCommentsService;
    apqTypeService: ApqTypeService;
    domain: ApqTypeDomain;
    angularDataService: AngularDataService;
    @ViewChild("apqTypeCommentsEditor") apqTypeCommentsEditorComponent: DxHtmlEditorComponent;
    apqTypeAttachmentSettings: TipAttachmentSettings;
    loading: boolean;

    @ViewChild("apqTypeCommentsAttachments") apqTypeAttachment: TipAttachmentBarComponent;

    constructor(apqTypeCommentsService: ApqTypeCommentsService, 
        apqTypeDomain: ApqTypeDomain, apqTypeService: ApqTypeService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("apqTypeComments", apqTypeService, apqTypeDomain, navigationService, tipSharedService, router);
        this.apqTypeCommentsService = apqTypeCommentsService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = apqTypeDomain;
    }

    ngOnInit(): void {
        super.onInit();

        this.loading = false;
        this.loadApqTypeComments();
        
        this.subscribeToEventQueueService(this.domain, "APQ_TYPE_RECORD_CHANGED", () => {
            this.initializeAttachmentBar();
            this.loadApqTypeComments();
        });
        
        this.subscribeToEventQueueService(this.domain, "APQ_SHOW_HISTORY_CHANGED", () => {
            this.initializeAttachmentBar();
            this.loadApqTypeComments();
        });
    }
    
    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.initializeAttachmentBar();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeAttachmentBar() {
        this.apqTypeAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "APQ",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.currentSelectedRecord.businessUnit,
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.apqTypeAttachmentSettings);
        this.domain.allAttachmentBarComponents = [ this.apqTypeAttachment ];
        this.domain.allAttachmentSettings = [ this.apqTypeAttachmentSettings ];
    }

    saveApqTypeAttachment(attachmentGrp) {
        this.dataModified();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    loadApqTypeComments() {
        if (this.domain.currentSelectedRecord && !this.domain.isCommentsUpdated) {
            let params = {
                "moduleType":   "APQ",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (params.mtsn != null && params.mtsn != 0) {
                this.apqTypeCommentsService.getMemoText(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading = true;
                        this.domain.isCommentsUpdated = false;
                        this.domain.comments = data.memoHtml;
                        setTimeout(() => {
                            this.loading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.isCommentsUpdated = false;
                this.domain.comments = "";
            }
        }
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.domain.isCommentsUpdated = true;
                    this.dataModified();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        editorConfig.readOnly = this.domain.isScreenReadOnly;
        setHtmlConfigToComponent(this.apqTypeCommentsEditorComponent, editorConfig);
    }
}
