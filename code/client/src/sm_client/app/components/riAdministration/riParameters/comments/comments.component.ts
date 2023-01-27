// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import {RiParametersDomain} from '../riParameters.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipAttachmentSettings, TipAttachmentBarComponent } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { CommentsService } from './comments.service';
import { RiParametersCommonController } from '../riParametersCommon.controller';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipZoomMemoFormComponent } from '../../../common/tipZoomMemoForm/tipZoomMemoForm.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';


@Component({
	selector: 'ri-parameters-query',
	templateUrl: './comments.html'
  })
export class Comments extends RiParametersCommonController implements OnInit, OnDestroy {
    commentsService: CommentsService;
    dataService: DataService;
    vari: any[];
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    commentsAttachSettings?: TipAttachmentSettings;
    attachmentGrp?: number;
    @ViewChild("attachmentsComponent") attachmentBarComponent: TipAttachmentBarComponent;
    suppressSave: boolean;
    memoLoading: boolean;
    unusedHeaderModel: any;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    constructor(commentsService: CommentsService, 
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService) {
        super("comments", commentsService, riParametersDomain,tipSharedService);
        
        this.commentsService = commentsService;
        this.dataService = tipSharedService.dataService;
        this.domain = riParametersDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.suppressSave = false;
        this.hasSavedAttachmentBars = false;
        let self = this;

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

    ngAfterViewInit(): void {
        this.setEditorConfig();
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
       // this.scope.$apply();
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
        this.domain.allAttachmentBarSettings = [ this.commentsAttachSettings ];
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
        }
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }


    // getEditorConfig() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 350;
    //     // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
    //     editorConfig.onContentReady = (e) => {
    //         let instance = e.component;
    //         let quillInstane = instance.getQuillInstance();
    //         quillInstane.on('text-change', function(delta, oldDelta, source) {
    //             if (source == 'user') {
    //                 self.updateRIParamsCommentsText();
    //             }
    //         });
    //     };
    //     editorConfig.readOnly = 'vm.isFieldDisabled()';
    //     editorConfig.bindingOptions = {
    //         "value":    'vm.unusedHeaderModel',
    //         "readOnly": 'vm.isFieldDisabled()',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

}
