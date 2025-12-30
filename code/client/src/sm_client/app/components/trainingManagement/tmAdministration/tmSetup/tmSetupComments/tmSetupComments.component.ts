import * as lodash from 'lodash';
import { OnInit, OnDestroy, Component, ViewChild, AfterViewInit } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmSetupDomain } from '../tmSetup.domain';
import { TmSetupCommonController } from '../tmSetupCommon.controller';
import { TmSetupCommentsService } from './tmSetupComments.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';

@Component({
    selector: 'tm-setup-comments',
    templateUrl: './tmSetupComments.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        FormsModule
    ],    
})

export class TmSetupComments extends TmSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    tmSetupCommentsService: TmSetupCommentsService;
    domain: TmSetupDomain;
    hasSavedAttachmentBars: boolean;
    tmComments: string;
    @ViewChild("setupMemoContainer") setupMemoContainerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("attachmentGrpForTmParams") attachmentGrpForTmParamsComponent: TipAttachmentBarComponent;

    constructor(tmSetupCommentsService: TmSetupCommentsService, tmSetupDomain: TmSetupDomain, tipSharedService: TipSharedService, router: Router) {
        super('tmSetupComments', tmSetupDomain, tipSharedService, router);
    
        this.tmSetupCommentsService = tmSetupCommentsService;
        this.domain = tmSetupDomain;
        this.angularDataService = tipSharedService.angularDataService;
    }
    ngOnInit(): void {
        super.onInit();
        this.hasSavedAttachmentBars = false;

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', (event) => {
            this.loadTmSetupCommentsData();
        });
        
        this.subscribeToEventQueueService(this.domain, 'RECORD_EDITABLE', (event) => {
            this.domain.attachmentSettings = {
                ...this.domain.attachmentSettings,
                isViewOnly: !this.domain.setScreenAccess()
            };
        });
        
    }
    
    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.initAttachmentBars();
        if (this.domain.saveDataDisable) {
            this.loadTmSetupCommentsData();
        } else {
            this.tmComments = lodash.get(this, 'domain.currentSelectedRecord.commentsText');
            this.domain.attachmentSettings = {
                ...this.domain.attachmentSettings,
                attachmentGrp: lodash.get(this, 'domain.currentSelectedRecord.attachmentGrp'),
                isViewOnly: !this.domain.setScreenAccess()
            };
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    initAttachmentBars () {
        let user = this.getUser();
        let userData = user.getUserData();

        this.domain.attachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "TM",
            "canInsertAttachment": (userData.businessUnitObj.attachmentInsert == "T"),
            "maxAttachmentSize":   userData.setupObj.maxAttachmentSize,
            "allowProprietary":    (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T"),
            "canShowProprietary":  (userData.businessUnitObj.proprietaryAttachments == "T"),
            "businessUnit":        userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.domain.allAttachmentBarComponent = [ this.attachmentGrpForTmParamsComponent ];
    }

    loadTmSetupCommentsData() {
        if (this.domain.currentSelectedRecord) {
            this.domain.attachmentSettings = {
                ...this.domain.attachmentSettings,
                attachmentGrp: this.domain.currentSelectedRecord.attachmentGrp,
                isViewOnly: this.domain.accessType != 'E'
            };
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
            this.domain.attachmentSettings = {
                ...this.domain.attachmentSettings,
                attachmentGrp: 0,
                isViewOnly: true
            };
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
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                //, TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                if (this.domain.currentSelectedRecord) {
                    if (this.domain.dataChanged && this.checkGoingIsTotallyNewState(transitionInfo) ) {
                        this.warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return false;
                    } else {
                        if (!this.hasSavedAttachmentBars) {
                            let goingToState = transitionInfo.goingToState;
                            let goingToStateParams = transitionInfo.goingToStateParams;
                            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
                                this.hasSavedAttachmentBars = true;
                                this.navigate([goingToState],  goingToStateParams);
                            });
                            return false;
                        }
                    }
                }

                break;
            case "tip: download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                //, TODO: Fix hlog usage - $log.info( "unloadHandler" );
                super.cleanup();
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
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.setupMemoContainerHtmlEditorComponent, editorConfig);
    }
}
