import {AfterViewInit, Component, OnDestroy, OnInit, viewChild, signal, ChangeDetectorRef, ChangeDetectionStrategy} from '@angular/core';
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
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        FormsModule
    ],
})
export class Comments extends ImSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ImSetupDomain;
    commentsAttachSettings = signal<TipAttachmentSettings | null>(null);
    commentsService: CommentsService;
    memoLoading = signal<boolean>(false);

    commentsTextEditor = viewChild<DxHtmlEditorComponent>("commentsTextEditor");
    commentsAttachmentBar = viewChild<TipAttachmentBarComponent>("commentsAttachment");

    constructor(commentsService: CommentsService, imSetupDomain: ImSetupDomain, tipSharedService: TipSharedService, protected router: Router, private cdr: ChangeDetectorRef) {
        super("comments", imSetupDomain, tipSharedService, router);

        this.commentsService = commentsService;
        this.domain = imSetupDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.memoLoading.set(false);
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
        const settings: TipAttachmentSettings = {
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
        this.commentsAttachSettings.set(settings);
        this.setupAttachBars(settings);
        const attachmentBar = this.commentsAttachmentBar();
        if (attachmentBar) {
            this.domain.allAttachmentBarComponents = [attachmentBar];
        }
        this.cdr.markForCheck();
    }

    commentsAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRecord.commentsAttachmentGrp = attachmentGrp;
        this.domain.recordEdited = true;
    }

    updateTcmParamsCommentsText() {
        if (!this.memoLoading() && this.domain.actualCommentsText != this.domain.commentsText) {
            this.domain.commentsTextUpdated = true;
            this.domain.recordEdited = true;
        }
    }

    setCommentsTextEditor() {
        const editor = this.commentsTextEditor();
        if (!editor) return;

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
        setHtmlConfigToComponent(editor, editorConfig);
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
            this.memoLoading.set(true);
            setTimeout(() => {
                this.domain.commentsText = text;
                this.domain.actualCommentsText = text;
                this.memoLoading.set(false);
                this.cdr.markForCheck();
            }, 0);
        }
    }

    // Helper functions for signal-based updates
    onCommentsTextChange(value: any): void {
        this.domain.commentsText = value;
        this.updateTcmParamsCommentsText();
        this.cdr.markForCheck();
    }

    onSettingsChange(settings: TipAttachmentSettings): void {
        this.commentsAttachSettings.set(settings);
        this.cdr.markForCheck();
    }
}
