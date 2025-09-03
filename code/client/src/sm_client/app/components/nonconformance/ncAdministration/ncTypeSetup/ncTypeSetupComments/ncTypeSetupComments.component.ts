// LINT_TAG 5C1927D7B7D3C1385AF9CAB292E486EAD30D01A3043D0107EBFE76E98A120752
'use strict';
import $log from 'hlog';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupCommentsService } from './ncTypeSetupComments.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipAttachmentSettings, TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';

@Component({
    selector: 'nc-type-setup-comments',
    templateUrl: './ncTypeSetupComments.html',
    standalone: false
})
export class NcTypeSetupComments extends NcTypeSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: NcTypeSetupDomain;
    screenIsViewOnly: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    suppressSave: boolean;
    hasSavedAttachmentBars: boolean;
    commentAttachmentSetting: TipAttachmentSettings;
    commentsForType: string;
    uiRouter: UIRouter;
    @ViewChild("ncTypeCommentsEditor") ncTypeCommentsEditorComponent: DxHtmlEditorComponent;
    @ViewChild("ncTypeCommentsAttachments") ncTypeCommentsAttachmentsComponent: TipAttachmentBarComponent;

    constructor(public ncTypeSetupCommentsService: NcTypeSetupCommentsService, ncTypeSetupDomain: NcTypeSetupDomain, 
        ncTypeSetupService: NcTypeSetupService,public tipSharedService: TipSharedService) {
        super("ncTypeSetupComments", ncTypeSetupService, ncTypeSetupDomain, tipSharedService);
        this.domain = ncTypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.manageScreenAccess();
        this.loadCommentData(this.domain.ncType);
        this.suppressSave = false;
        this.hasSavedAttachmentBars = false;

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.commentAttachmentSetting.attachmentGrp = 0;
            this.domain.ncType.isAttachmentModified = "F";
            this.domain.ncType.isCommentRevised = "F";
            this.initAttachmentBars();
            this.loadCommentData(this.domain.ncType);
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.commentAttachmentSetting.attachmentGrp = 0;
            this.domain.ncType.isAttachmentModified = "F";
            this.domain.ncType.isCommentRevised = "F";
            this.initAttachmentBars();
            this.loadCommentData(this.domain.ncType);
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.commentAttachmentSetting.attachmentGrp = 0;
            this.domain.ncType.isAttachmentModified = "F";
            this.domain.ncType.isCommentRevised = "F";
            this.loadCommentData(this.domain.ncType);
        });
    }

    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.initAttachmentBars();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isNcTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    initAttachmentBars () {
        this.commentAttachmentSetting = {
            "isViewOnly":          this.screenIsViewOnly,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.ncType.businessUnit,
            "attachmentGrp":       this.domain.ncType.attachmentGrp,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.commentAttachmentSetting );
        this.domain.allAttachmentBars = [ this.ncTypeCommentsAttachmentsComponent ];
    }

    loadCommentData (ncType) {
        if (ncType && ncType.commentsMtsn > 0) {
            let memoRequestDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         ncType.commentsMtsn,
                "businessUnit": ncType.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.ncTypeSetupCommentsService.getMemo( memoRequestDto )
                    .subscribe( data => {
                        this.commentsForType = data.memoHtml;
                        setTimeout(() => {
                        }, 300);
                    } );
            } else {
                this.commentsForType = "";
            }
        } else {
            this.commentsForType = "";
        }
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        this.domain.ncType.attachmentGrp = attachmentGrp;
        if (!this.suppressSave) {
            this.domain.ncType.isAttachmentModified = "T";
            this.dataModified();
        }
    }

    commentChanged() {
        this.domain.ncType.commentText = this.commentsForType;
        this.domain.ncType.isCommentRevised = "T";
        this.dataModified();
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
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.ncTypeCommentsEditorComponent, editorConfig);
    }

    cleanup ( eventType, transitionInfo ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState);
                if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
                    this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                } else {
                    if (!this.hasSavedAttachmentBars) {
                        this.suppressSave = true;
                        let goingToState = transitionInfo.goingToState;
                        // let goingToStateParams = super.getGoingToStateParams();
                        let goingToStateParams = transitionInfo.goingToStateParams;
                        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
                            this.hasSavedAttachmentBars = true;
                            // this.$state.go(goingToState, goingToStateParams);
                            this.uiRouter.stateService.go(goingToState, goingToStateParams);
                        });
                        
                        doLogout = false;
                    } else {
                        this.suppressSave = false;
                        this.hasSavedAttachmentBars = false;
                    }
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
