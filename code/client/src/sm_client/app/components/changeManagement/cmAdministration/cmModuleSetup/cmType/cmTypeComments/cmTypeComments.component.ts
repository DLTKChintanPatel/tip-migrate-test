// LINT_TAG 5FDA145B2CBEFA1811D4678C3D50A957BA29EDF6D5253404C543098C9510B10
'use strict';

import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxHtmlEditorComponent } from "devextreme-angular";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { CmTypeDomain } from "../cmType.domain";
import { CmTypeService } from "../cmType.svc";
import { CmTypeCommonController } from "../cmTypeCommon.controller";
import { CmTypeCommentsService } from "./cmTypeComments.svc";

@Component({
    selector: 'cm-type-comments',
	templateUrl: './cmTypeComments.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent
    ],    
})
export class CmTypeCommentsComponent extends CmTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    cmTypeAttachmentSettings: TipAttachmentSettings;
    @ViewChild("cmTypeCommentsEditor") cmTypeCommentsEditorComponent: DxHtmlEditorComponent;
    @ViewChild("cmTypeCommentsAttachments") cmTypeCommentsAttachmentsComponent: TipAttachmentBarComponent;

    constructor(public cmTypeCommentsService: CmTypeCommentsService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeComments", cmTypeDomain, cmTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.loadCmTypeComments();

        this.subscribeToEventQueueService(this.domain, "CM_TYPE_RECORD_CHANGED", () => {
            this.initializeAttachmentBar();
            this.loadCmTypeComments();
        });

        this.subscribeToEventQueueService(this.domain, "CM_SHOW_HISTORY_CHANGED", () => {
            this.initializeAttachmentBar();
            this.loadCmTypeComments();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.initializeAttachmentBar();
    }

    initializeAttachmentBar(): void {
        this.cmTypeAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "CM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.cmTypeAttachmentSettings);
        this.domain.allAttachmentBars = [ this.cmTypeCommentsAttachmentsComponent ];
    }

    saveCmTypeAttachment(attachmentGrp: number): void {
        this.dataModified();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    loadCmTypeComments(): void {
        if (this.domain.currentSelectedRecord && !this.domain.isCommentsUpdated) {
            let params: MemoRequestDTO = {
                "moduleType":   "CM",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (params.mtsn != null && params.mtsn != 0) {
                this.cmTypeCommentsService.getMemoText(params).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.domain.isCommentsUpdated = false;
                        this.domain.comments = data.memoHtml;
                    }
                });
            } else {
                this.domain.isCommentsUpdated = false;
                this.domain.comments = "";
            }
        }
    }

    setEditorConfig(): void {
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
        };
        setHtmlConfigToComponent(this.cmTypeCommentsEditorComponent, editorConfig);
    }
}// Missing CommonModule export
