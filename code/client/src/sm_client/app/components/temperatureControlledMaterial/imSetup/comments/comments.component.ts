import {AfterViewInit, Component, OnDestroy, OnInit, viewChild, signal, effect, ChangeDetectorRef, ChangeDetectionStrategy} from '@angular/core';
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
    commentsService: CommentsService;
    memoLoading = signal<boolean>(false);
    commentsAttachSettings = signal<TipAttachmentSettings>({} as TipAttachmentSettings);

    commentsTextEditor = viewChild<DxHtmlEditorComponent>("commentsTextEditor");
    commentsAttachmentBar = viewChild<TipAttachmentBarComponent>("commentsAttachment");

    constructor(commentsService: CommentsService, imSetupDomain: ImSetupDomain, tipSharedService: TipSharedService, protected router: Router, private cdr: ChangeDetectorRef) {
        super("comments", imSetupDomain, tipSharedService, router);

        this.commentsService = commentsService;
        this.domain = imSetupDomain;

        // Reinitialize attachment bar when viewChild updates (e.g., when navigating back to tab)
        effect(() => {
            const attachmentBar = this.commentsAttachmentBar();
            if (attachmentBar) {
                // Ensure attachment bar is set up when component becomes visible
                // setCommentsAttachSettings() already calls detectChanges()
                this.setCommentsAttachSettings();
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.memoLoading.set(false);
        this.loadMemoText(this.domain.currentSelectedRecord.commentsMtsn);

        this.subscribeToEventQueueService(this.domain, "IM_REVISION_HISTORY_RECORD_CHANGED", () => {
            this.loadMemoText(this.domain.currentSelectedRecord.commentsMtsn);
            this.setCommentsTextEditor();
            this.setCommentsAttachSettings();
            this.updateIsFieldReadOnlySignal();
            this.cdr.detectChanges();
        });

        // Update signal to ensure correct read-only state
        this.updateIsFieldReadOnlySignal();
        // Force immediate change detection
        this.cdr.detectChanges();

        // Additional delayed check to ensure attachment bar is fully initialized
        setTimeout(() => {
            this.updateIsFieldReadOnlySignal();
            this.setCommentsAttachSettings();
            this.cdr.detectChanges();
        }, 100);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setCommentsTextEditor();
        this.setCommentsAttachSettings();

        // Multiple change detection passes to ensure attachment bar fully initializes
        // First pass: immediate
        setTimeout(() => {
            this.setCommentsAttachSettings();
            this.cdr.detectChanges();
        }, 0);

        // Second pass: after view is fully rendered
        setTimeout(() => {
            this.setCommentsAttachSettings();
            this.cdr.detectChanges();
        }, 100);

        // Third pass: final check to ensure attachments are loaded
        setTimeout(() => {
            this.setCommentsAttachSettings();
            this.cdr.detectChanges();
        }, 200);
    }

    setCommentsAttachSettings() {
        // Update read-only signal before creating settings
        this.updateIsFieldReadOnlySignal();

        let user = this.getUser();
        let userData = user.getUserData();

        this.domain.attachmentSettings = {
            "isViewOnly": this.isFieldReadOnlySignal(),
            "moduleType": "TCM",
            "canInsertAttachment": (userData.businessUnitObj.attachmentInsert == "T"),
            "maxAttachmentSize": userData.setupObj.maxAttachmentSize,
            "allowProprietary": (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T"),
            "canShowProprietary": (userData.businessUnitObj.proprietaryAttachments == "T"),
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "attachmentGrp": this.domain.currentSelectedRecord.commentsAttachmentGrp,
            "viewingDoc": false,
        };

        const attachmentBar = this.commentsAttachmentBar();
        if (attachmentBar) {
            this.domain.allAttachmentBarComponents = [attachmentBar];
        }
        // Use detectChanges instead of markForCheck to force immediate update
        // This is critical for attachment bar to display attachments from copied revisions
        this.cdr.detectChanges();
    }

    commentsAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRecord.commentsAttachmentGrp = attachmentGrp;
        this.domain.recordEdited = true;
        this.updateIsFieldReadOnlySignal();
    }

    updateTcmParamsCommentsText() {
        if (!this.memoLoading() && this.domain.actualCommentsText != this.domain.commentsText) {
            this.domain.commentsTextUpdated = true;
            this.domain.recordEdited = true;
            this.updateIsFieldReadOnlySignal();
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
        // Only skip loading if comments have actually been edited by the user
        // This allows loading comments from previous revision when creating new record
        if (this.domain.recordEdited && this.domain.commentsTextUpdated) {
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
