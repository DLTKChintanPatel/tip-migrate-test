// LINT_TAG 2987593B5324F6FC4A3CFB88563BCCCECC5E2CFCC04AD8F2A77E3A1676513E86
'use strict';

import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxHtmlEditorComponent } from "devextreme-angular";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipAttachmentSettings, TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { ChTypeDomain } from "../chType.domain";
import { ChTypeService } from "../chType.service";
import { ChTypeCommonController } from "../chTypeCommon.controller";
import { ChTypeCommentsService } from "./chTypeComments.service";

@Component({
    selector: 'ch-type-comments',
    templateUrl: './chTypeComments.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent
    ],    
})
export class ChTypeCommentsComponent extends ChTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    commentsForType: string;
    messageDialogBoxService: MessageDialogBoxService;
    chTypeAttachmentSettings: TipAttachmentSettings;

    @ViewChild("commentsMemoContainer") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("commentsAttachment") commentsAttachmentBarComponent: TipAttachmentBarComponent;

    constructor(public chTypeCommentsService: ChTypeCommentsService, public domain: ChTypeDomain, public chTypeService: ChTypeService, public tipSharedService: TipSharedService) {
        super("chTypeComments", domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'CH_TYPE_RECORD_CHANGED', () => {
            this.initializeAttachmentBar();
            this.loadChTypeComments();
        });
        this.subscribeToEventQueueService(this.domain, 'CH_SHOW_HISTORY_CHANGED', () => {
            this.initializeAttachmentBar();
            this.loadChTypeComments();
        });
        this.subscribeToEventQueueService(this.domain, 'CANCEL_CH_TYPE_CHANGES', () => {
            this.initializeAttachmentBar();
            this.loadChTypeComments();
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeAttachmentBar();
        this.loadChTypeComments();
        this.setEditorConfig();
    }

    initializeAttachmentBar(): void {
        this.chTypeAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "CH",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.currentSelectedRecord.businessUnit,
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.chTypeAttachmentSettings);
        this.domain.allAttachmentBarComponents = [ this.commentsAttachmentBarComponent ];
    }

    saveChTypeAttachment(attachmentGrp: number): void {
        this.dataModified();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    loadChTypeComments(): void {
        if (this.domain.currentSelectedRecord && !this.domain.memoTextEdited) {
            let chTypeCommentsRequestDto: MemoRequestDTO = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (!isNullOrEmpty(chTypeCommentsRequestDto.mtsn)) {
                this.chTypeCommentsService.getMemoText( chTypeCommentsRequestDto ).subscribe( data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.commentsForType = data.memoHtml;
                    }
                });
            } else {
                this.commentsForType = '';
            }
        } else {
            this.commentsForType = this.domain.currentSelectedRecord.memoText;
        }
    }

    commentChanged(): void {
        this.domain.memoTextEdited = true;
        this.domain.currentSelectedRecord.memoText = this.commentsForType;
        this.dataModified();
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source: string) => {
                if (source == 'user') {
                    this.commentChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.domain.isScreenReadOnly;
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }
}
