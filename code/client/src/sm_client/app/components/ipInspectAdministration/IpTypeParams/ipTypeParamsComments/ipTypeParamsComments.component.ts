// LINT_TAG 5C1927D7B7D3C1385AF9CAB292E486EAD30D01A3043D0107EBFE76E98A120752
'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpTypeParamsCommentsService } from './ipTypeParamsComments.service';
import { IpTypeParamsService } from '../ipTypeParams.service';
import { IpTypeParamsDomain } from '../ipTypeParams.domain';
import { IpTypeParamsCommonController } from '../ipTypeParamsCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipAttachmentSettings, TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';

@Component({
	selector: 'ip-type-params-comments',
	templateUrl: './ipTypeParamsComments.html'
  })
export class IpTypeParamsComments extends IpTypeParamsCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: IpTypeParamsDomain;
    screenIsViewOnly: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    suppressSave: boolean;
    hasSavedAttachmentBars: boolean;
    ipTypeAttachmentSettings: TipAttachmentSettings;
    ipTypeComments: string;
    uiRouter: UIRouter;
    @ViewChild("ipTypeCommentsEditor") ipTypeCommentsEditor: DxHtmlEditorComponent;
    @ViewChild("attachmentGrpForIpType") attachmentGrpForIpType: TipAttachmentBarComponent;

    constructor(public ipTypeParamsCommentsService: IpTypeParamsCommentsService, ipTypeParamsDomain: IpTypeParamsDomain, 
        ipTypeParamsService: IpTypeParamsService, public tipSharedService: TipSharedService) {
        super("ipTypeParamsComments", ipTypeParamsService, ipTypeParamsDomain, tipSharedService);
        this.domain = ipTypeParamsDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.loadIpSetupCommentsData();
            this.initAttachmentBars();
            this.domain.currentRecordCommentMemoFetched = true;
        });
    }

    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.initAttachmentBars();

        if (!this.domain.currentRecordCommentMemoFetched) {
            this.loadIpSetupCommentsData();
            this.domain.currentRecordCommentMemoFetched = true;
        } else {
            this.ipTypeComments = this.domain.selectedListRow.commentsText ? this.domain.selectedListRow.commentsText : null;
            this.ipTypeAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.ipTypeAttachmentSettings.isViewOnly = !this.domain.setScreenAccess();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initAttachmentBars () {
        this.ipTypeAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.selectedListRow.businessUnit,
            "attachmentGrp":       this.domain.selectedListRow.attachmentGrp,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.ipTypeAttachmentSettings );
        this.domain.allAttachmentBarSettings = [ this.ipTypeAttachmentSettings ];
        this.domain.allAttachmentBars = [ this.attachmentGrpForIpType ];
    }

    loadIpSetupCommentsData() {
        if (this.domain.selectedListRow) {
            this.ipTypeAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.ipTypeAttachmentSettings.isViewOnly = !this.domain.setScreenAccess();
            let memoTextReqDto: MemoRequestDTO = {
                "moduleType":   "IP",
                "rStatus":      this.domain.selectedListRow.rstatus,
                "mtsn":         this.domain.selectedListRow.commentsMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.ipTypeParamsCommentsService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.ipTypeComments = data.memoHtml;
                            this.domain.selectedListRow.commentsText = this.ipTypeComments;
                        } else {
                            this.ipTypeComments = "";
                        }
                    });
            } else {
                this.ipTypeComments = "";
            }
        }
    }

    ipTypeAttachmentSaveEvent(attachmentGrp) {
        this.domain.selectedListRow.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    commentChanged() {
        this.domain.selectedListRow.commentsText = this.ipTypeComments;
        this.domain.selectedListRow.isCommentRevised = "T";
        this.dataChanged();
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 550;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.commentChanged();
                }
            });
        };
        setHtmlConfigToComponent(this.ipTypeCommentsEditor, editorConfig);
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }
}
