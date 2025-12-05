import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ImSetupDomain} from '../imSetup.domain';
import {DxHtmlEditorComponent} from "devextreme-angular";
import {ImSetupCommonController} from "../imSetupCommon.controller";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../utils/dxUtils/dxHtmlUtils";
import {
    TipAttachmentBarComponent,
    TipAttachmentSettings
} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {CommentsService} from "./comments.service";

@Component({
    selector: 'imsetup-comments',
    templateUrl: './comments.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        FormsModule
    ],    
})
export class Comments extends ImSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ImSetupDomain;
    commentsAttachSettings: TipAttachmentSettings;
    commentsService: CommentsService;
    memoLoading: boolean;

    @ViewChild("commentsTextEditor") commentsTextEditor: DxHtmlEditorComponent;
    @ViewChild("commentsAttachment") commentsAttachmentBar: TipAttachmentBarComponent;

    constructor(commentsService: CommentsService, imSetupDomain: ImSetupDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("comments", imSetupDomain, tipSharedService, router);

        this.commentsService = commentsService;
        this.domain = imSetupDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.memoLoading = false;
        this.loadMemoText(this.domain.currentSelectedRecord.commentsMtsn);

        this.subscribeToEventQueueService(this.domain, "IM_REVISION_HISTORY_RECORD_CHANGED", () => {
            this.loadMemoText(this.domain.currentSelectedRecord.commentsMtsn);
            this.setCommentsTextEditor();
            this.setCommentsAttachSettings();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setCommentsTextEditor();
        this.setCommentsAttachSettings();
    }

    setCommentsAttachSettings() {
        this.commentsAttachSettings = {
            "isViewOnly": this.isFieldReadOnly(),
            "moduleType": "TCM",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "attachmentGrp": this.domain.currentSelectedRecord.commentsAttachmentGrp,
            "viewingDoc": false,
        };
        this.setupAttachBars(this.commentsAttachSettings);
        this.domain.allAttachmentBarComponents = [this.commentsAttachmentBar];
    }

    commentsAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRecord.commentsAttachmentGrp = attachmentGrp;
        this.domain.recordEdited = true;
    }

    updateTcmParamsCommentsText() {
        if (!this.memoLoading && this.domain.actualCommentsText != this.domain.commentsText) {
            this.domain.commentsTextUpdated = true;
            this.domain.recordEdited = true;
        }
    }

    setCommentsTextEditor() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateTcmParamsCommentsText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentsTextEditor, editorConfig);
    }

    loadMemoText(mtsn) {
        if (this.domain.recordEdited) {
            return;
        }
        let memoTextReqDto = {
            "moduleType": "TCM",
            "rStatus": "A",
            "mtsn": mtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.mtsnMap[mtsn]) {
            this.setMemoText(mtsn, this.domain.mtsnMap[mtsn]);
        } else {
            if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                this.commentsService.getMemoText(memoTextReqDto).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.domain.mtsnMap[mtsn] = data.memoHtml;
                        this.setMemoText(mtsn, this.domain.mtsnMap[mtsn]);
                    }
                });
            } else {
                this.setMemoText(mtsn, "");
            }
        }
    }

    setMemoText(mtsn, text) {
        if (mtsn == this.domain.currentSelectedRecord.commentsMtsn) {
            this.memoLoading = true;
            setTimeout(() => {
                this.domain.commentsText = text;
                this.domain.actualCommentsText = text;
                this.memoLoading = false;
            }, 0);
        }
    }
}
