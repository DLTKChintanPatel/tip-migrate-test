'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from '../../../../../services/navigation.service';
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
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        FormsModule
    ],    
  })
export class NcTypeSetupComments extends NcTypeSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: NcTypeSetupDomain;
    screenIsViewOnly: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    suppressSave: boolean;
    hasSavedAttachmentBars: boolean;
    commentAttachmentSetting: TipAttachmentSettings;
    commentsForType: string;
    navigationService: NavigationService;
    @ViewChild("ncTypeCommentsEditor") ncTypeCommentsEditorComponent: DxHtmlEditorComponent;
    @ViewChild("ncTypeCommentsAttachments") ncTypeCommentsAttachmentsComponent: TipAttachmentBarComponent;

    constructor(public ncTypeSetupCommentsService: NcTypeSetupCommentsService, ncTypeSetupDomain: NcTypeSetupDomain, ncTypeSetupService: NcTypeSetupService, public tipSharedService: TipSharedService, router: Router) {
        super("ncTypeSetupComments", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
        this.domain = ncTypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
    }

    protected convertStateToRoute(stateName: string): string {
        // Convert UI-Router state format to Angular Router paths
        // app.nonconformance.nctypesetup.comments -> /app/nonconformance/nctypesetup/comments
        return stateName ? '/' + stateName.replace(/\./g, '/') : '';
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
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState);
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
                            // this.router.navigate([this.convertStateToRoute(goingToState)], { queryParams: goingToStateParams });
                            this.router.navigate([this.convertStateToRoute(goingToState)], { queryParams: goingToStateParams });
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
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
