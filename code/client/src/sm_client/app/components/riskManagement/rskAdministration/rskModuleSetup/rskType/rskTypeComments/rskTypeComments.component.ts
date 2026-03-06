import { Component, OnInit, OnDestroy, AfterViewInit, ChangeDetectionStrategy, signal, viewChild } from "@angular/core";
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
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskTypeCommentsComponent extends RskTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    readonly rskTypeAttachmentSettings = signal<TipAttachmentSettings>(null);
    rskTypeCommentsEditorComponent = viewChild<DxHtmlEditorComponent>("rskTypeCommentsEditor");
    rskTypeCommentsAttachmentsComponent = viewChild<TipAttachmentBarComponent>("rskTypeCommentsAttachments");

    constructor(readonly rskTypeCommentsService: RskTypeCommentsService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeComments", domain, rskTypeService, tipSharedService, router);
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
        const settings: TipAttachmentSettings = {
            "isViewOnly":          this.domain.getIsScreenReadOnly(),
            "moduleType":          "RSK",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.getCurrentSelectedRecord().attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(settings);
        this.rskTypeAttachmentSettings.set(settings);
        const attachmentComp = this.rskTypeCommentsAttachmentsComponent();
        if (attachmentComp) {
            this.domain.setAllAttachmentBars([ attachmentComp ]);
        }
    }

    saveRskTypeAttachment(attachmentGrp: number): void {
        this.dataModified();
        const currentRecord = this.domain.getCurrentSelectedRecord();
        const updatedRecord = {...currentRecord, attachmentGrp: attachmentGrp};
        this.domain.setCurrentSelectedRecord(updatedRecord);
    }

    loadRskTypeComments(): void {
        const currentRecord = this.domain.getCurrentSelectedRecord();
        if (currentRecord && !this.domain.getIsCommentsUpdated()) {
            let params: MemoRequestDTO = {
                "moduleType":   "RSK",
                "rStatus":      "A",
                "mtsn":         currentRecord.commentsMtsn,
                "businessUnit": currentRecord.businessUnit
            };
            if (params.mtsn != null && params.mtsn != 0) {
                this.rskTypeCommentsService.getMemoText(params).subscribe(data => {
                    if (data.message) {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.setIsCommentsUpdated(false);
                        this.domain.setComments(data.memoHtml);
                    }
                });
            } else {
                this.domain.setIsCommentsUpdated(false);
                this.domain.setComments("");
            }
        }
    }

    setEditorConfig(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance: dxHtmlEditor = e.component;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.domain.setIsCommentsUpdated(true);
                    this.dataModified();
                }
            });
        };
        const editorComp = this.rskTypeCommentsEditorComponent();
        if (editorComp) {
            setHtmlConfigToComponent(editorComp, editorConfig);
        }
    }

    commentsChanged(e: any): void {
        // Only update on user interaction (ignore programmatic changes like record switching)
        if (e?.event) {
            this.domain.setComments(e.value);
        }
    }
}
