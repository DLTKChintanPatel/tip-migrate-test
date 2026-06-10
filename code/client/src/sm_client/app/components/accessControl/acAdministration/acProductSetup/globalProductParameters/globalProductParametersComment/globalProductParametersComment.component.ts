import {AfterViewInit, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {DxHtmlEditorComponent, DxHtmlEditorModule} from "devextreme-angular";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../../../utils/dxUtils/dxHtmlUtils";
import {
    TipAttachmentBarComponent,
    TipAttachmentSettings
} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {GlobalProductParametersCommentService} from "./globalProductParametersComment.service";
import {GlobalProductParametersCommonController} from "../globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "../globalProductParameters.domain";
import {MemoRequestDTO} from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { Router } from '@angular/router';

@Component({
    selector: 'GPP-comments',
    templateUrl: './globalProductParametersComment.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        TipAttachmentBarComponent
    ],    
})
export class GlobalProductParametersCommentComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: GlobalProductParametersDomain;
    globalParamsAttachmentSettings: TipAttachmentSettings;
    globalProductParametersCommentService: GlobalProductParametersCommentService;
    commentsText: string;

    @ViewChild("commentsTextEditor") commentsTextEditor: DxHtmlEditorComponent;
    @ViewChild("commentsAttachment") commentsAttachmentBar: TipAttachmentBarComponent;

    constructor(globalProductParametersCommentService: GlobalProductParametersCommentService,
                globalProductParametersDomain: GlobalProductParametersDomain, tipSharedService: TipSharedService, router: Router,
                private cdr: ChangeDetectorRef) {
        super("globalProductParametersComment", globalProductParametersDomain, tipSharedService, router);

        this.globalProductParametersCommentService = globalProductParametersCommentService;
        this.domain = globalProductParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
        if ( !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn) {
            this.getGSetup();
        }

        this.subscribeToEventQueueService(this.domain, "HISTORY_RECORD_CHANGED", () => {
            this.populateComment();
            this.setCommentsTextEditor();
            this.setCommentsAttachSettings();
        });
        this.subscribeToEventQueueService(this.domain, "RECORD_SAVED", () => {
            this.updateDmWhereUsedList();
            this.populateComment();
        });
        this.subscribeToEventQueueService(this.domain, "RESET_COMMENT_ATTACHMENT", () => {
            this.resetCommentAttachment();
        });

		if (!this.domain.currentSelectedRecord.isCommentsUpdating) {
			this.populateComment();
		}
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setCommentsTextEditor();
        this.setCommentsAttachSettings();
        this.cdr.detectChanges();
    }

    setCommentsAttachSettings() : void {
        this.globalParamsAttachmentSettings = {
            "isViewOnly": this.domain.viewOnly,
            "moduleType": "AC",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "???",
            "attachmentGrp": this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc": false,
        };
        this.setupAttachBars(this.globalParamsAttachmentSettings);
        this.domain.allAttachmentBarComponents = [this.commentsAttachmentBar];
    }

    commentsAttachmentSaveEvent(attachmentGrp) : void {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
        this.domain.recordIsEdited();
    }

    setCommentsTextEditor() : void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.domain.currentSelectedRecord.isCommentsUpdating = true;
                    this.domain.recordIsEdited();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentsTextEditor, editorConfig);
    }

    resetCommentAttachment() : void {
        this.globalParamsAttachmentSettings.attachmentGrp = this.domain.currentSelectedRecord.attachmentGrp;
    }

    populateComment() : void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commentsMtsn && this.domain.currentSelectedRecord.commentsMtsn > 0) {
            // hard coded businessunit of '???' as gSetup doesn't have a business unit
            let params : MemoRequestDTO = {
                "moduleType":   "AC",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": "???",
                "rStatus": "A"
            };
            this.globalProductParametersCommentService.getMemoText(params).subscribe(data => {
                this.domain.currentSelectedRecord.isCommentsUpdating = false;
                this.domain.currentSelectedRecord.commentsText = data.memoHtml;
                this.domain.currentSelectedRecordOriginal.commentsText = data.memoHtml;
            });
        } else {
            this.domain.currentSelectedRecord.commentsText = "";
            this.domain.currentSelectedRecordOriginal.commentsText = "";
        }
    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.commentsAttachmentBar.settings();
        this.globalParamsAttachmentSettings = {
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.domain.currentSelectedRecord.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, null ,"Global Comments", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.globalParamsAttachmentSettings],
            this.commentsAttachmentBar.attachmentService,
            this.commentsAttachmentBar.lang()
        );
    }
}
