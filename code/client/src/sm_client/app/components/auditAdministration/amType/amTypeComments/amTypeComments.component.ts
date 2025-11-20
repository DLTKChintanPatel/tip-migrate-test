'use strict';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TipAttachmentSettings, TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AmTypeService } from './../amType.service';
import { AmTypeDomain } from './../amType.domain';
import { Component, OnDestroy, OnInit, AfterViewInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AmTypeCommonController } from './../amTypeCommon.controller';
import { AmTypeCommentsService } from './amTypeComments.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { CleanUpEvents, StateTransitionInfo } from './../../../baseComponent.controller';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'am-type-comments',
    templateUrl: './amTypeComments.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent
    ]
})
export class AmTypeCommentsComponent extends AmTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    suppressSave: boolean;
    hasSavedAttachmentBars: boolean;
    isScreenReadOnly: boolean;
    dataLoading: boolean;
    
    commentsAttachSettings: TipAttachmentSettings;
    @ViewChild("commentsAttachment") commentsAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;

    constructor(private amTypeCommentsService: AmTypeCommentsService, public domain: AmTypeDomain, public tipSharedService: TipSharedService, public amTypeService: AmTypeService, public navigationService: NavigationService, public router: Router) {
        super("amTypeComments", domain, tipSharedService, amTypeService, navigationService, router);

        this.suppressSave = false;
        this.hasSavedAttachmentBars = false;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.isScreenReadOnly = this.domain.isScreenReadOnly;

        this.subscribeToEventQueueService(this.domain, "AM_TYPE_RECORD_CHANGED", () => {
            this.isScreenReadOnly = this.domain.isScreenReadOnly;
            this.initAttachmentBars ();
            this.loadCommentsMemoText();
            this.getEditorConfig();
        });

        this.subscribeToEventQueueService(this.domain, "AM_SHOW_HISTORY_CHANGED", () => {
            this.isScreenReadOnly = this.domain.isScreenReadOnly;
            this.initAttachmentBars();
            this.loadCommentsMemoText();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initAttachmentBars ();
        this.loadCommentsMemoText();
        this.getEditorConfig();
    }

    initAttachmentBars () {
        this.commentsAttachSettings = {
            "isViewOnly":          this.isScreenReadOnly,
            "moduleType":          "AM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.commentsAttachSettings);
        this.domain.allAttachmentBarComponents = [ this.commentsAttachmentComponent ];
    }

    setupAttachBars(settings: TipAttachmentSettings) {
        let user = this.getUser();
        let userData = user.getUserData();
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        settings.businessUnit = userData.businessUnit;
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
        if (!this.suppressSave) {
            this.domain.memoTextEdited = true;
            this.dataChanged();
        }
    }

    commentChanged() {
        this.domain.memoTextEdited = true;
        this.dataChanged();
    }
    
    loadCommentsMemoText () {
        this.commentsAttachSettings.attachmentGrp = this.domain.currentSelectedRecord.attachmentGrp;
        this.commentsAttachSettings.businessUnit = this.domain.currentSelectedRecord.businessUnit;
        let memoTextReqDto: MemoRequestDTO = {
            "moduleType":   "AM",
            "rStatus":      "A",
            "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.amTypeCommentsService.getMemoText(memoTextReqDto)
                .subscribe( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.domain.memoText = data.memoHtml;
                    } else {
                        this.domain.memoText = '';
                    }
                    this.dataLoading = false;
                } );
        } else {
            this.domain.memoText = '';
            return Promise.resolve();
        }

    }

    getEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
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
        editorConfig.readOnly = this.isScreenReadOnly;
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) { 
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                if (!this.hasSavedAttachmentBars) {
                    this.suppressSave = true;
                    let goingToState = transitionInfo.goingToState;
                    let goingToStateParams = transitionInfo.goingToStateParams;
                    TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                        this.hasSavedAttachmentBars = true;
                        this.navigate([goingToState], {goingToStateParams});
                    });
                    doLogout = false;
                } else {
                    this.suppressSave = false;
                    this.hasSavedAttachmentBars = false;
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
