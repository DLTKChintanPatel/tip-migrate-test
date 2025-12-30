'use strict';
import { TaskCodeCommonController } from '../taskCodeCommon.controller';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskCodeFormViewService } from './taskCodeFormView.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TaskCodeDomain } from '../taskCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import * as lodash from 'lodash'
import { NcTaskCode } from 'src/sm_client/app/common/dataservice/domain/ncTaskCode.model';
import { SkillLevelFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { SkillLevelFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'task-code-form-view',
	templateUrl: './taskCodeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent,
        SkillLevelFindFormModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class TaskCodeFormView extends TaskCodeCommonController implements OnInit, OnDestroy {
    taskCodeFormViewService: TaskCodeFormViewService;
    domain: TaskCodeDomain;
    record: NcTaskCode;
    rootScope: any;
    messageDialogBoxService: MessageDialogBoxService;
    commentEdited: boolean;
    commentsText: string;
    commentsAttachSettings?: TipAttachmentSettings;
    memoLoading: boolean = false;
    @ViewChild(SkillLevelFindFormComponent) skillLevelFindFormComponent: SkillLevelFindFormComponent;
    @ViewChild("commentsAttachment") commentsAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;

    constructor(taskCodeFormViewService: TaskCodeFormViewService, angularDataService: AngularDataService, taskCodeDomain: TaskCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('taskCodeFormView', angularDataService, navigationService, taskCodeDomain, tipSharedService, router);

        this.taskCodeFormViewService = taskCodeFormViewService;
        this.domain = taskCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
		this.commentsText = "";
		this.commentEdited = false;

        if(this.domain.newRecord) {
			this.createRecord();
            this.setMemoAndAttachment();
         } else  {
            this.recordChange();
            this.setMemoAndAttachment()
        }

    }

    ngAfterViewInit(): void {
        if(this.domain.newRecord) {
			this.createRecord();
            this.setMemoAndAttachment();
         } else  {
            this.recordChange();
            this.setMemoAndAttachment()
        }
         this.setEditorConfig();
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.recordChange();
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            if (this.record.taskCode && this.record.taskCode != "") {
                TipAttachmentBarComponent.saveAttachmentBars([this.commentsAttachmentBar])
                .then(() => {
                    this.saveData(this.record, this.commentsText, this.commentEdited);
                })
            } else {
                this.messageDialogBoxService.show(this.lang().ENTER_TASK_CODE_VALID, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => { 
                        $('#taskCode').focus();
                });
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            TipAttachmentBarComponent.cancelAttachmentBars([this.commentsAttachmentBar])
            .then(() => {
                this.recordChange();
                this.setMemoAndAttachment();
            })
        });

        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.createRecord();
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
			this.recordChange();
            this.setMemoAndAttachment();
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
        
    }

    setMemoAndAttachment() {
        this.getCommentsMemoText();
        this.getAttachmentSettings();
    }

    getAttachmentSettings() {
        this.commentsAttachSettings = {
            "isViewOnly":          this.domain.viewOnly,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        lodash.get(this.record, 'businessUnit', ''),
            "attachmentGrp":       lodash.get(this.record, 'attachGrpTaskPlan', 0),
            "viewingDoc":          false,
        };
        this.setupAttachBars(this.commentsAttachSettings);
    }

    getCommentsMemoText() {
        if (this.record.taskPlanMtsn && this.record.taskPlanMtsn > 0) {
            let params = {
                "rStatus":      "A",
                "mtsn":         this.record.taskPlanMtsn,
                "moduleType":   "NC",
                "businessUnit": this.record.businessUnit
            };
            this.taskCodeFormViewService.getMemo( params )
                .subscribe( data => {
                    if ( data.message ) {
						this.messageDialogBoxService.show(data.message,this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});
                    } else {
                        this.setCommentsElement(data.memoHtml);
                    }
                } );
        } else {
            this.setCommentsElement("");
        }
    }

    commentsAttachmentSaveEvent(grp) {
        this.record.attachGrpTaskPlan = grp;
        this.domain.recordIsEdited();
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if (!this.memoLoading) {
                        this.commentsUpdated();
                    }
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }

    setCommentsElement(memoHtml) {
        this.memoLoading = true;
        this.commentsText = memoHtml;
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }

    commentsUpdated() {
        this.commentEdited = true;
        this.domain.recordIsEdited();
    }

	dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

	getTaskCodeAttachSettings() {
		return {
            "isViewOnly":          !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == 'I' || this.domain.viewOnly,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  true,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
	}

	createRecord() {
        this.record = {
            "businessUnit":            this.userData.businessUnit,
            "taskPlanMtsn":            0,
            "attachGrpTaskPlan":       0,
            "taskPlanType":            "B",
            "preventPriorTaskEditSeq": "N",
            "revisedBy":               this.userData.loginId
        };
        this.commentEdited = false;
        this.commentsText = "";
        this.isViewOnly();
    }

    recordChange() {
        this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.commentEdited = false;
        this.isViewOnly();
    }

    isViewOnly(): void {
        if (this.userData.menuAccessMap.NCfrmNcTaskCode188 && this.userData.menuAccessMap.NCfrmNcTaskCode188.accessType == 'E' && this.record && this.userData.businessUnit == this.record.businessUnit ) {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }
    }

    findSkillLevel() {
        if (!this.domain.viewOnly) {
             this.skillLevelFindFormComponent.showFindForm();  
        }
    }
     
    findFormOkClicked(rows) {
      this.record.skillLevel = rows[0].skillLevel;
      this.domain.recordIsEdited();
     }

	saveData(record, memoText, textUpdated) {
        
        let params = {
            "isNew":        this.domain.newRecord,
            "taskRecord":   record,
            "memoText":     memoText,
            "textUpdated":  textUpdated,
            "businessUnit": this.userData.businessUnit
        };

            this.taskCodeFormViewService.saveUpdateTaskCode( params )
                .subscribe( data => {
                    if ( data.message ) {
                        if ( data.message.includes('DUPLICATE') ) {
                            let message = data.message;
                            this.warningMessage = this.getVariMessage(message);
                            //DUPLICATE_RECORD_IN_OTHER_BU
                            this.warningMessage = this.warningMessage.replace("%1%", this.lang().TASK_CODE);
							this.messageDialogBoxService.show(this.warningMessage,this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});
                        } else if ( data.message == "ENTER_VALID_SKILL_LEVEL" ) {
							this.messageDialogBoxService.show(this.lang().ENTER_VALID_SKILL_LEVEL,this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});
                        } else {
							this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});                        }
                    } else {
                        this.updateDmWhereUsedList();
                        this.record = data.taskRecord;
                        this.domain.currentSelectedRecord = data.taskRecord;
                        this.addOrUpdateToGridList();
                        this.domain.saveCancel();
                        this.domain.dispatchEvent('RECORD_CHANGED');
                    }
                } );
    }

    addOrUpdateToGridList() {
        if ( this.domain.newRecord ) {
            this.domain.originalGridData.push(this.domain.currentSelectedRecord);
            this.domain.currentTaskCodeGridResults.push(this.domain.currentSelectedRecord);
            this.domain.currentRecordIndex = ( this.domain.currentTaskCodeGridResults.length - 1 );
        } else {
            let index = this.findIndexFromList(this.domain.originalGridData, this.domain.currentSelectedRecord, 'ncTaskCodePk');
            if (index >= 0) {
                this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
            }

            this.domain.currentRecordIndex = this.findIndexFromList(this.domain.currentTaskCodeGridResults, this.domain.currentSelectedRecord, 'ncTaskCodePk');
            if (this.domain.currentRecordIndex >= 0) {
                this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex] = this.domain.currentSelectedRecord;
            }
        }
    }

    findIndexFromList(sourceList?, currentObj?, matchingKey?, combinationKey?) {
        return sourceList.findIndex(item => {
            if (combinationKey) {
                return item[matchingKey] == currentObj[matchingKey] && item[combinationKey] == currentObj[combinationKey];
            }
            return item[matchingKey] == currentObj[matchingKey];
        });
    }

	cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    updateDmWhereUsedList(): void {
        const currentSettings = this.commentsAttachmentBar.settings();
        this.commentsAttachSettings = {
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.record.attachGrpTaskPlan,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                this.record.taskCode, "Task Code Comments", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.commentsAttachSettings],
            this.commentsAttachmentBar.attachmentService,
            this.commentsAttachmentBar.lang()
        );
    }
}