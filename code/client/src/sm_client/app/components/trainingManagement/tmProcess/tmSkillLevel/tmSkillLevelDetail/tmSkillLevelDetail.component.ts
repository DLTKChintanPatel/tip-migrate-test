import { AfterViewInit, ChangeDetectorRef, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmSkillLevelDetailService } from './tmSkillLevelDetail.service';
import { TmSkillLevelDomain } from '../tmSkillLevel.domain';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TmSkillLevelCommonController } from '../tmSkillLevelCommonController';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TmSkillLevelService } from '../tmSkillLevel.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'tm-skill-level-detail',
    templateUrl: './tmSkillLevelDetail.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],
})
export class TmSkillLevelDetail extends TmSkillLevelCommonController implements OnInit, OnDestroy, AfterViewInit {
    tmSkillLevelDetailService: TmSkillLevelDetailService;
    angularDataService: AngularDataService;
    domain: TmSkillLevelDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    commentAttachmentSetting: TipAttachmentSettings;
    commentsText: string;
    dateModified?: string;
    @ViewChild('skillLevelCommentsTextContainer') commentTextComponent: DxHtmlEditorComponent;
    @ViewChild('skillLevelCommentAttach') commentTextAttachComponent: TipAttachmentBarComponent;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(tmSkillLevelDetailService: TmSkillLevelDetailService,
            tmSkillLevelDomain: TmSkillLevelDomain, tipSharedService: TipSharedService, tmSkillLevelService: TmSkillLevelService, router: Router,
            private cdr: ChangeDetectorRef) {
        super("tmSkillLevelDetail", tmSkillLevelDomain, tipSharedService, tmSkillLevelService, router);

        this.tmSkillLevelDetailService = tmSkillLevelDetailService;
        this.domain = tmSkillLevelDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        if(!this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord = {};
        }

        // Added this to handle new record. In this screen, generic code maintance module used for header button so we need to use (record.) as ngModel 
        // but we used this.domain.currentSelectedRecord in this screen.
        if (this.domain.newRecord && (this.tipSharedService.stateInfoService.getPreviousState()?.includes("tmskilllevelquery") ||
            this.tipSharedService.stateInfoService.getPreviousState()?.includes("tmskilllevellist") ||
            this.tipSharedService.stateInfoService.getPreviousState()?.includes("tmskillleveltraining"))) {
            this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.createNewRecord();
        }

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadData();
            this.cdr.markForCheck();
        });
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.createNewRecord();
            this.cdr.markForCheck();
        });
    }

    ngAfterViewInit(): void {
        this.initAttachmentBars();
        this.setEditorConfigForCommentText();
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initAttachmentBars (): void {
        this.commentAttachmentSetting = {
            "isViewOnly":          this.isTmSkillLevelViewOnly(),
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            // "isNotLegacy":         true
        };

        this.setupAttachBars( this.commentAttachmentSetting );
        this.domain.allAttachmentBarComponents = [this.commentTextAttachComponent];
        this.domain.commentTextAttachComponent = this.commentTextAttachComponent;
        this.domain.commentAttachmentSetting = this.commentAttachmentSetting;
    }

    loadCommentData (): void {
        if (this.domain && this.domain.currentSelectedRecord) {
            this.commentAttachmentSetting.attachmentGrp = this.domain.currentSelectedRecord.attachmentGrp;
            this.commentAttachmentSetting.businessUnit = this.domain.currentSelectedRecord.businessUnit;
            if (this.domain.currentSelectedRecord.isCommentTextRevised != "T" && this.domain.saveDataDisable) {
                if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.skillLevelMtsn > 0) {
                    let memoRequestDto: MemoRequestDTO = {
                        "moduleType":   "G",
                        "rStatus":      "A",
                        "mtsn":         this.domain.currentSelectedRecord.skillLevelMtsn,
                        "businessUnit": this.domain.currentSelectedRecord.businessUnit
                    };
                    if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                        this.tmSkillLevelService.getMemo( memoRequestDto )
                            .subscribe( data => {
                                let response: MemoResponseDTO = data;
                                this.commentsText = response.memoHtml;
                                this.cdr.markForCheck();
                            } );
                    } else {
                        this.commentsText = "";
                    }
                } else {
                    this.commentsText = "";
                }
            } else {
                this.commentsText = this.domain.currentSelectedRecord.commentText;
            }
        }
    }

    commentAttachmentSaveEvent(attachmentGrp: number): void {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
        this.domain.currentSelectedRecord.isAttachmentModified = "T";
        this.dataModified();
    }

    commentsChanged(): void {
        this.domain.currentSelectedRecord.isCommentTextRevised = "T";
        this.domain.currentSelectedRecord.commentText = this.commentsText;
        this.dataModified();
    }

    dataModified (): void {
        if (!this.isTmSkillLevelViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            this.domain.recordEdited = true;
        }
        
    }

    loadData(): void {
        if (this.domain.currentSelectedRecord && !this.domain.newRecord) {
            this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.dateModified = this.domain.currentSelectedRecord.dateModified ? dateToFrmtDateDetailed(this.domain.currentSelectedRecord.dateModified) : null;
        }
        this.loadCommentData();
    }

    openAuditTrail(): void {
        this.domain.dispatchEvent("OPEN_AUDIT_TRAIL");
    }

    setEditorConfigForCommentText(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.commentsChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.isTmSkillLevelViewOnly();
        
        setHtmlConfigToComponent(this.commentTextComponent, editorConfig);
    }

    createNewRecord(): void {
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;

        this.domain.currentSelectedRecord = {};
        this.domain.currentSelectedRecord.gInspSkillLevelPk = 0;
        this.domain.currentSelectedRecord.ginspSkillLevelPk = 0;
        this.domain.currentSelectedRecord.isAttachmentRevised = "F";
        this.domain.currentSelectedRecord.isCommentTextRevised = "F";
        this.domain.currentSelectedRecord.isTrainingTextRevised = "F";
        this.domain.currentSelectedRecord.rstatus = "A";
        this.domain.currentSelectedRecord.appliesToIp = "T";
        this.domain.currentSelectedRecord.appliesToGt = "T";
        this.domain.currentSelectedRecord.frequencyType = "N";
        this.domain.currentSelectedRecord.revision = 1;
        this.domain.currentSelectedRecord.appliesToCa = "T";
        this.domain.currentSelectedRecord.appliesToTm = "T";
        this.domain.currentSelectedRecord.classesReq = "F";
        this.domain.currentSelectedRecord.gradeReq = "F";
        this.domain.currentSelectedRecord.certificateReq = "F";
        this.domain.currentSelectedRecord.testingReq = "F";
        this.domain.currentSelectedRecord.businessUnit = this.userData.businessUnit;
        this.domain.currentSelectedRecord.appliesToNc = "T";
        this.domain.currentSelectedRecord.appliesToRi = "T";
        this.domain.currentSelectedRecord.attachmentGrp2 = 0;
        this.domain.currentSelectedRecord.appliesToSn = "T";
        this.domain.currentSelectedRecord.attachmentGrp = 0;
        this.domain.currentSelectedRecord.appliesToAm = "T";
        this.domain.currentSelectedRecord.skillLevel = "";
        this.domain.currentSelectedRecord.commentText = "";
        this.domain.currentSelectedRecord.trainingText = "";
        this.domain.currentSelectedRecord.allowSupervisorOverride = "T";
        this.commentsText = "";
        this.initAttachmentBars();

        // Fix: Mark as unsaved so navigation warning appears
        this.domain.saveDataDisable = false;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                //, TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if(!this.domain.saveDataDisable &&!transitionInfo.goingToState.includes("tmskillleveldetail") && !transitionInfo.goingToState.includes("tmskillleveltraining")) {
                    let warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
