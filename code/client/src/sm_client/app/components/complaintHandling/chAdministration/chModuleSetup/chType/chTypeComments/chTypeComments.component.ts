// LINT_TAG 2987593B5324F6FC4A3CFB88563BCCCECC5E2CFCC04AD8F2A77E3A1676513E86
'use strict';

import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { Properties } from "devextreme/ui/html_editor";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipAttachmentSettings, TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { ChTypeDomain } from "../chType.domain";
import { ChTypeService } from "../chType.service";
import { chTypeCommonController } from "../chTypeCommon.controller";
import { ChTypeCommentsService } from "./chTypeComments.service";


@Component({
    selector: 'ch-type-comments',
    templateUrl: './chTypeComments.html'
})
export class ChTypeCommentsComponent extends chTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    chTypeCommentsService: ChTypeCommentsService;
    domain: ChTypeDomain;
    chTypeService: ChTypeService;
    messageDialogBoxService: MessageDialogBoxService;
    loading: boolean;
    chTypeAttachmentSettings: TipAttachmentSettings;

    @ViewChild("commentsMemoContainer") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("commentsAttachment") commentsAttachmentBarComponent: TipAttachmentBarComponent;

    constructor(chTypeCommentsService: ChTypeCommentsService, chTypeDomain: ChTypeDomain, chTypeService: ChTypeService, tipSharedService: TipSharedService) {
        super("chTypeComments", chTypeDomain, tipSharedService);
        this.chTypeCommentsService = chTypeCommentsService;
        this.domain = chTypeDomain;
        this.chTypeService = chTypeService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
        this.loading = false;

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
            "businessUnit":        "",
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
                        // let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        let warningMessage = this.getVariMessage(data.message) ? this.getVariMessage(data.message) : data.message;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading = true;
                        this.domain.memoTextEdited = false;
                        this.domain.currentSelectedRecord.memoText = data.memoHtml;
                        setTimeout(() => {
                            this.loading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.memoTextEdited = false;
                this.domain.currentSelectedRecord.memoText = '';
            }
        }
    }

    setEditorConfig() {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    this.domain.memoTextEdited = true;
                    this.dataModified();
                }
            });
        };
        editorConfig.readOnly = this.domain.isScreenReadOnly;
        editorConfig.bindingOptions = {
            "value":    'this.domain.currentSelectedRecord.memoText',
            "readOnly": 'this.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }
}
