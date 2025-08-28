// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {RiParametersDomain} from '../riParameters.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipAttachmentSettings, TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { CommentsService } from './comments.service';
import { RiParametersCommonController } from '../riParametersCommon.controller';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { RiParametersService } from '../riParameters.service';

@Component({
	selector: 'ri-parameters-comments',
	templateUrl: './comments.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent,
        TipZoomMemoFormComponent
    ]
})
export class Comments extends RiParametersCommonController implements OnInit, OnDestroy {
    commentsService: CommentsService;
    angularDataService: AngularDataService;
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    commentsAttachSettings?: TipAttachmentSettings;
    attachmentGrp?: number;
    @ViewChild("attachmentsComponent") attachmentBarComponent: TipAttachmentBarComponent;
    suppressSave: boolean;
    memoLoading: boolean;
    unusedHeaderModel: string;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    constructor(commentsService: CommentsService, 
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
            riParametersService: RiParametersService) {
        super("comments", riParametersService, riParametersDomain,tipSharedService);
        
        this.commentsService = commentsService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = riParametersDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        this.suppressSave = false;
        this.hasSavedAttachmentBars = false;
    }

    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.getAttachmentSettings();
        this.memoLoading = false;
        this.loadMemoFields();
        this.subscribeToEventQueueService(this.domain as any, 'CANCEL_RI_PARAMETERS_CHANGES', () => {

            this.loadMemoFields();
            this.getAttachmentSettings();
        });
        this.subscribeToEventQueueService(this.domain as any, 'CREATE_RI_PARAMETER_REVISION', () => {

            this.loadMemoFields();
            this.getAttachmentSettings();
        });
        this.subscribeToEventQueueService(this.domain as any, 'RI_SETUP_LOADED', () => {

            this.loadMemoFields();
            this.getAttachmentSettings();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setCommentsElement() {
        this.memoLoading = true;
        this.unusedHeaderModel = this.domain.currentSelectedRevision.commentsText;
        setTimeout(()=>{
            this.memoLoading = false;
        }, 300);
    }

    loadMemoFields() {
        if (!this.objectIsEmpty(this.domain.currentSelectedRevision)) {
            if (!this.domain.commentsTextUpdated) {
                this.loadCommentsMemo().then(() => {
                    this.setCommentsElement();
                });
            } else {
                this.setCommentsElement();
            }
        } else {
            this.unusedHeaderModel = "";
        }
    }

    updateRIParamsCommentsText() {
        if (!this.memoLoading && this.unusedHeaderModel != this.domain.currentSelectedRevision.commentsText) {
            this.domain.commentsTextUpdated = true;
            this.domain.currentSelectedRevision.commentsText = this.unusedHeaderModel;
            this.domain.recordIsEdited = true;
        }
    }

    getAttachmentSettings() {
        this.commentsAttachSettings = {
            "isViewOnly":          this.isFieldDisabled(),
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRevision.attachmentGrp,
            "viewingDoc":          false,
        };
        this.setupAttachBars(this.commentsAttachSettings);
        this.domain.allAttachmentBar = [ this.attachmentBarComponent ];
    }

    commentsAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRevision.attachmentGrp = attachmentGrp;
        this.domain.recordIsEdited = this.domain.recordIsEdited || !this.suppressSave;
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateRIParamsCommentsText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }
}
