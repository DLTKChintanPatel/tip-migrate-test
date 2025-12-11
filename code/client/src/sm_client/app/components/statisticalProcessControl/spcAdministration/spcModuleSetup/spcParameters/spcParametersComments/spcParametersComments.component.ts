import {AfterViewInit, Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, signal} from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {SpcParametersDomain} from '../spcParameters.domain';
import {DxHtmlEditorComponent} from "devextreme-angular";
import {SpcParametersCommonController} from "../spcParametersCommon.controller";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../../../utils/dxUtils/dxHtmlUtils";
import {
    TipAttachmentBarComponent,
    TipAttachmentSettings
} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {SpcParametersCommentsService} from "./spcParametersComments.service";
import {MemoRequestDTO} from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import * as lodash from 'lodash';

@Component({
    selector: 'spc-parameters-comments',
    templateUrl: './spcParametersComments.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent
    ],
})
export class SpcParametersComments extends SpcParametersCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: SpcParametersDomain;
    spcParametersCommentsService: SpcParametersCommentsService;

    // Signal properties
    commentsText = signal<string>("");
    memoLoading = signal<boolean>(false);
    commentsAttachSettings = signal<TipAttachmentSettings | null>(null);

    commentsTextEditor = viewChild.required<DxHtmlEditorComponent>("commentsTextEditor");
    commentsAttachmentBar = viewChild.required<TipAttachmentBarComponent>("commentsAttachment");

    constructor(spcParametersCommentsService: SpcParametersCommentsService, spcParametersDomain: SpcParametersDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("spcParametersComments", spcParametersDomain, tipSharedService, router);

        this.spcParametersCommentsService = spcParametersCommentsService;
        this.domain = spcParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.memoLoading.set(false);
        this.loadMemoText();

        this.subscribeToEventQueueService(this.domain, "SPC_PARAMETERS_RECORD_CHANGED", () => {
            this.loadMemoText();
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
            "viewingDoc": false,
            "moduleType": "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "attachmentGrp": this.domain.currentSelectedRecord.attachmentGrp,
        };
        this.commentsAttachSettings.set(settings);
        this.setupAttachBars(settings);
        this.domain.allAttachmentBarComponents = [this.commentsAttachmentBar()];
    }

    commentsAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
        this.domain.recordEdited = true;
    }

    onCommentsAttachSettingsChange(settings: TipAttachmentSettings): void {
        this.commentsAttachSettings.set(settings);
    }

    updateTcmParamsCommentsText() {
        if (!this.memoLoading() && this.commentsText() != this.domain.currentSelectedRecord.commentsText) {
            this.domain.currentSelectedRecord.commentsUpdated = true;
            this.domain.recordEdited = true;
            this.domain.currentSelectedRecord.commentsText = this.commentsText();
        }
    }

    // Helper method for template binding
    onCommentsTextChange(value: string): void {
        this.commentsText.set(value);
    }

    setCommentsTextEditor() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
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
        setHtmlConfigToComponent(this.commentsTextEditor(), editorConfig);
    }

    loadMemoText() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.commentsUpdated) {
            let params: MemoRequestDTO = {
                "moduleType": "SPC",
                "rStatus": "A",
                "mtsn": this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (params.mtsn != null && params.mtsn != 0) {
                this.spcParametersCommentsService.getMemoText(params).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.domain.currentSelectedRecord.commentsUpdated = false;
                        this.setMemoText(params.mtsn, data.memoHtml);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.commentsUpdated = false;
                this.setMemoText(params.mtsn, "");
            }
        } else if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commentsUpdated) {
            this.setMemoText(this.domain.currentSelectedRecord.commentsMtsn, this.domain.currentSelectedRecord.commentsText);
        }
    }

    setMemoText(mtsn, text) {
        if (mtsn == this.domain.currentSelectedRecord.commentsMtsn) {
            this.memoLoading.set(true);
            setTimeout(() => {
                this.commentsText.set(lodash.cloneDeep(text));
                this.domain.currentSelectedRecord.commentsText = lodash.cloneDeep(text);
                this.memoLoading.set(false);
            }, 300);
        }
    }
}
