import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
// LINT_TAG 15E1631EC9AD8A8FFF4B2E882F47E6A8AEF7DDF69493415A30CC548722D3B378
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { saveAttachmentBars } from '../../../../attachmentBar/attachmentBar';
import { OnInit, OnDestroy, Component, ViewChild, AfterViewInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmSetupDomain } from '../tmSetup.domain';
import { TmSetupCommonController } from '../tmSetupCommon.controller';
import { TmSetupCommentsService } from './tmSetupComments.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';

@Component({
    selector: 'tm-setup-comments',
    templateUrl: './tmSetupComments.html',
})

export class TmSetupComments extends TmSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    tmSetupCommentsService: TmSetupCommentsService;
    domain: TmSetupDomain;
    hasSavedAttachmentBars: boolean;
    setupAttachSettings: TipAttachmentSettings;
    tmComments: string;
    @ViewChild("setupMemoContainer") setupMemoContainerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("attachmentGrpForTmParams") attachmentGrpForTmParamsComponent: TipAttachmentBarComponent;

    constructor(tmSetupCommentsService: TmSetupCommentsService, dataService: DataService, tmSetupDomain: TmSetupDomain,
            messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('tmSetupComments', dataService, uiRouter, tmSetupDomain, tipSharedService);
    
        this.tmSetupCommentsService = tmSetupCommentsService;
        this.domain = tmSetupDomain;
    }
    ngOnInit(): void {
        super.onInit();
        this.hasSavedAttachmentBars = false;
        if ( !this.vari ) {
            this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
                this.vari = this.dataService.returnLanguage();
            });
        }
    }
    
    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.initAttachmentBars();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', (event) => {
            this.loadTmSetupCommentsData();
        });
        
        this.subscribeToEventQueueService(this.domain, 'RECORD_EDITABLE', (event) => {
            this.setupAttachSettings.isViewOnly = !this.domain.setScreenAccess();
        });
        
        if (this.domain.saveDataDisable) {
            this.loadTmSetupCommentsData();
        } else {
            this.tmComments = lodash.get(this, 'domain.currentSelectedRecord.commentsText');
            this.setupAttachSettings.attachmentGrp = lodash.get(this, 'domain.currentSelectedRecord.attachmentGrp');
            this.setupAttachSettings.isViewOnly = !this.domain.setScreenAccess();
        }
    }

    ngOnDestroy(): void {
        throw new Error('Method not implemented.');
    }
    
    initAttachmentBars () {
        this.setupAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "TM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.setupAttachSettings );
        this.domain.allAttachmentBarComponent = [ this.attachmentGrpForTmParamsComponent ];
    }

    loadTmSetupCommentsData() {
        this.setupAttachSettings.attachmentGrp = 0;
        if (this.domain.currentSelectedRecord) {
            this.setupAttachSettings.attachmentGrp = this.domain.currentSelectedRecord.attachmentGrp;
            this.setupAttachSettings.isViewOnly = this.domain.accessType != 'E';
            let memoTextReqDto = {
                "moduleType":   "TM",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            if (this.domain.currentSelectedRecord.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.tmSetupCommentsService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.tmComments = data.memoHtml;
                            this.domain.currentSelectedRecord.commentsText = this.tmComments;
                        } else {
                            this.tmComments = "";
                        }
                    });
            } else {
                this.tmComments = "";
            }
        } else {
            this.setupAttachSettings.attachmentGrp = 0;
            this.setupAttachSettings.isViewOnly = true;
            this.tmComments = "";
        }
    }

    saveSetupAttachments(attachmentGrp) {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    commentChanged() {
        this.domain.currentSelectedRecord.commentsText = this.tmComments;
        this.domain.currentSelectedRecord.isCommentRevised = "T";
        this.dataChanged();
    }

    checkGoingIsTotallyNewState (event?) {
        if (!(event?.goingToState?.includes("tmsetup")) || event?.goingToState?.includes("tmsetuplist")) {
            return true;
        }
        return false;
    }

    cleanup ( eventType, transitionInfo ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                if (this.domain.currentSelectedRecord) {
                    if (this.domain.dataChanged && this.checkGoingIsTotallyNewState(transitionInfo) ) {
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        showModal("#tmParamsCommentsWarningModal")
                    } else {
                        if (!this.hasSavedAttachmentBars) {
                            event.preventDefault();
                            let goingToState = transitionInfo.goingToState;
                            let goingToStateParams = transitionInfo.goingToStateParams;
                            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
                                this.hasSavedAttachmentBars = true;
                                this.uiRouter.stateService.go(goingToState, goingToStateParams);
                            });
                        } else {
                            // this.hasSavedAttachmentBars = false;
                        }
                    }
                }
                doLogout = false;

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
        setHtmlConfigToComponent(this.setupMemoContainerHtmlEditorComponent, editorConfig);
    }
}