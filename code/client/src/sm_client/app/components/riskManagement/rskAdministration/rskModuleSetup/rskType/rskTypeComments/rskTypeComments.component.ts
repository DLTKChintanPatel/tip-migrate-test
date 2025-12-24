'use strict';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxHtmlEditorComponent } from "devextreme-angular";
import dxHtmlEditor, { Properties } from "devextreme/ui/html_editor";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { RskTypeDomain } from "../rskType.domain";
import { RskTypeService } from "../rskType.svc";
import { RskTypeCommonController } from "../rskTypeCommon.controller";
import { RskTypeCommentsService } from "./rskTypeComments.svc";

@Component({
    selector: 'rsk-type-comments',
	templateUrl: './rskTypeComments.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent
    ],    
})
export class RskTypeCommentsComponent extends RskTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    rskTypeAttachmentSettings: TipAttachmentSettings;
    @ViewChild("rskTypeCommentsEditor") rskTypeCommentsEditorComponent: DxHtmlEditorComponent;
    @ViewChild("rskTypeCommentsAttachments") rskTypeCommentsAttachmentsComponent: TipAttachmentBarComponent;

    constructor(public rskTypeCommentsService: RskTypeCommentsService, rskTypeDomain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeComments", rskTypeDomain, rskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.loadRskTypeComments();

        this.subscribeToEventQueueService(this.domain, "RSK_TYPE_RECORD_CHANGED", () => {
            this.initializeAttachmentBar();
            this.loadRskTypeComments();
        });

        this.subscribeToEventQueueService(this.domain, "RSK_SHOW_HISTORY_CHANGED", () => {
            this.initializeAttachmentBar();
            this.loadRskTypeComments();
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
        this.rskTypeAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "RSK",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.rskTypeAttachmentSettings);
        this.domain.allAttachmentBars = [ this.rskTypeCommentsAttachmentsComponent ];
    }

    saveRskTypeAttachment(attachmentGrp: number): void {
        this.dataModified();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    loadRskTypeComments(): void {
        if (this.domain.currentSelectedRecord && !this.domain.isCommentsUpdated) {
            let params: MemoRequestDTO = {
                "moduleType":   "RSK",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (params.mtsn != null && params.mtsn != 0) {
                this.rskTypeCommentsService.getMemoText(params).subscribe(data => {
                    if (data.message) {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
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
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance: dxHtmlEditor = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.domain.isCommentsUpdated = true;
                    this.dataModified();
                }
            });
        };
        setHtmlConfigToComponent(this.rskTypeCommentsEditorComponent, editorConfig);
    }
}// Missing CommonModule export
