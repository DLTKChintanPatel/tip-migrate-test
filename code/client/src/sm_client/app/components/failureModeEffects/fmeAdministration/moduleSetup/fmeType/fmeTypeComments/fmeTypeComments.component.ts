'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { FmeTypeService } from './../fmeType.service';
import { FmeTypeDomain } from './../fmeType.domain';
import { Component, OnDestroy, OnInit, AfterViewInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FmeTypeCommonController } from './../fmeTypeCommon.controller';
import { FmeTypeCommentsService } from './fmeTypeComments.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { TipAttachmentSettings, TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
    selector: 'fme-type-comments',
    templateUrl: './fmeTypeComments.html' ,
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class FmeTypeCommentsComponent extends FmeTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    loading: boolean;
    
    fmeTypeAttachmentSettings: TipAttachmentSettings;
    @ViewChild("commentsAttachment") commentsAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;

    constructor(private fmeTypeCommentsService: FmeTypeCommentsService, public domain: FmeTypeDomain, 
        public tipSharedService: TipSharedService, public fmeTypeService: FmeTypeService, router: Router) {
        super("fmeTypeComments", domain, tipSharedService, fmeTypeService, router);

        this.loading = false;
    }
    
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "FME_TYPE_RECORD_CHANGED", () => {
            this.initializeAttachmentBar();
            this.loadFmeTypeComments();
        });

        this.subscribeToEventQueueService(this.domain, "FME_SHOW_HISTORY_CHANGED", () => {
            this.initializeAttachmentBar();
            this.loadFmeTypeComments();
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_FME_TYPE_CHANGES", () => {
            this.initializeAttachmentBar();
            this.loadFmeTypeComments();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeAttachmentBar();
        this.loadFmeTypeComments();
        this.getEditorConfig();
    }

    initializeAttachmentBar() {
        this.fmeTypeAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "FME",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.fmeTypeAttachmentSettings);
        this.domain.allAttachmentBarComponents = [this.commentsAttachmentComponent];
    }  
    
    saveFmeTypeAttachment(attachmentGrp: number) {
        this.dataModified();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    loadFmeTypeComments() {
        if (this.domain.currentSelectedRecord && !this.domain.isCommentsUpdated) {
            let params: MemoRequestDTO = {
                "moduleType":   "FME",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (params.mtsn != null && params.mtsn != 0) {
                this.fmeTypeCommentsService.getMemoText(params).subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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

    getEditorConfig() {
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
        editorConfig.readOnly = this.domain.isScreenReadOnly;
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }
}// Missing CommonModule export
