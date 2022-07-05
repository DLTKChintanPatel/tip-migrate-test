// LINT_TAG 75E0411C8A088AEF0EC8D8292CB7B292C3F6B3400A3DB88114CE30D60510147B
'use strict';
import $log from 'hlog';
import { TaskCodeCommonController } from '../taskCodeCommon.controller';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TaskCodeFormViewService } from './taskCodeFormView.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { TaskCodeDomain } from '../taskCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import {UIRouter} from '@uirouter/angular';
import lodash from "lodash"
import { NcTaskCode } from 'src/sm_client/app/common/dataservice/domain/ncTaskCode.model';
import { SkillLevelFindFormComponent } from '../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';

@Component({
	selector: 'appr-reject-form-view',
	templateUrl: './taskCodeFormView.html'
})

export class TaskCodeFormView extends TaskCodeCommonController implements OnInit, OnDestroy {

    taskCodeFormViewService: TaskCodeFormViewService;
    domain: TaskCodeDomain;
    record: NcTaskCode;
    messageDialogBoxService: MessageDialogBoxService;
	memoText: string;
	memoTextEdited: boolean;
	taskCodeAttachSettings: TaskCodeAttachSettings;
    @ViewChild(SkillLevelFindFormComponent) skillLevelFindFormComponent: SkillLevelFindFormComponent;

    constructor(taskCodeFormViewService: TaskCodeFormViewService, dataService: DataService, taskCodeDomain: TaskCodeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super('taskCodeFormView', dataService, uiRouter, taskCodeDomain, tipSharedService);

        this.taskCodeFormViewService = taskCodeFormViewService;
        this.domain = taskCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
		this.memoText = "";
		this.memoTextEdited = false;
		this.taskCodeAttachSettings = this.getTaskCodeAttachSettings();
        
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.recordChange();
        }
        else if(this.domain.newRecord && !this.record) {
			this.createRecord();
         }

    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.recordChange();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            if (this.record.taskCode && this.record.taskCode != "") {
                this.saveData(this.record, this.memoText, this.memoTextEdited);
            } else {
                this.messageDialogBoxService.show(this.vari[0].ENTER_TASK_CODE_VALID, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => { 
                        $('#taskCode').focus();
                });
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.recordChange();

        });

        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.createRecord();
        });

       

        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
			this.recordChange();
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
        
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
        this.memoTextEdited = false;
        this.memoText = "";
        this.taskCodeAttachSettings.attachmentGrp = 0;
        this.taskCodeAttachSettings.businessUnit = this.userData.businessUnit;
        this.taskCodeAttachSettings.isViewOnly = false;
        this.isViewOnly();
    }

    recordChange() {
        this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.taskCodeAttachSettings.attachmentGrp = this.record.attachGrpTaskPlan;
        this.taskCodeAttachSettings.businessUnit = this.record.businessUnit;     
        this.memoTextEdited = false;
        if (this.record.taskPlanMtsn && this.record.taskPlanMtsn > 0) {
            let params = {
                "rStatus":      "A",
                "mtsn":         this.record.taskPlanMtsn,
                "moduleType":   "NC",
                "businessUnit": this.record.businessUnit
            };
            this.dataService.getMemo( params )
                .then( data => {
                    $log.info( 'getMemoText: ', data );
                    if ( data.data.message ) {
						this.messageDialogBoxService.show(data.data.message,this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});
                    } else {
                        this.memoText = data.data.memoHtml;
                    }
                } );
        } else {
            this.memoText = "";
        }
        this.isViewOnly();
        this.taskCodeAttachSettings.isViewOnly = this.isMemoViewOnly();
    }

    isViewOnly(): void {
        if (this.userData.menuAccessMap.NCfrmNcTaskCode188 && this.userData.menuAccessMap.NCfrmNcTaskCode188.accessType == 'E' && this.record && this.userData.businessUnit == this.record.businessUnit ) {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }
    }

    saveTaskCodeAttachments ( attachmentGrp ) {
        this.record.attachGrpTaskPlan = attachmentGrp;
        this.domain.recordIsEdited();
    }

    memoEdit() {
        this.memoTextEdited = true;
        this.domain.recordIsEdited();
    }

    findSkillLevel() {
        if (this.domain.viewOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == 'I' || this.record.businessUnit != this.userData.businessUnit) {
            //Do nothing
        } else {
            this.skillLevelFindFormComponent.showFindForm();        }
    }
     
    findFormOkClicked(rows) {
      this.record.skillLevel = rows[0].skillLevel;
      this.domain.recordIsEdited();
     }

    // getEditorConfig() {
    //     let this = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 350;
    //     // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
    //     editorConfig.onContentReady = (e) => {
    //         let instance = e.component;
    //         let quillInstane = instance.getQuillInstance();
    //         quillInstane.on('text-change', function(delta, oldDelta, source) {
    //             if (source == 'user') {
    //                 this.memoEdit();
    //                 this.scope.$apply();
    //             }
    //         });
    //     };
    //     editorConfig.readOnly = 'vm.isMemoViewOnly()';
    //     editorConfig.bindingOptions = {
    //         "value":    'vm.memoText',
    //         "readOnly": 'vm.isMemoViewOnly()',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

    isMemoViewOnly() {
        return this.domain.viewOnly || !this.record || this.record.rstatus == 'I' || this.record.businessUnit != this.userData.businessUnit;
    }

	saveData(record, memoText, textUpdated) {
        // saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
        //     let params = {
        //         "isNew":        this.domain.newRecord,
        //         "taskRecord":   record,
        //         "memoText":     memoText,
        //         "textUpdated":  textUpdated,
        //         "businessUnit": this.userData.businessUnit
        //     };

        //     this.dataService.saveUpdateTaskCode( params )
        //         .then( data => {
        //             $log.info( 'saveUpdateTaskCode: ', data );
        //             if ( data.data.message ) {
        //                 if ( data.data.message.includes('DUPLICATE') ) {
        //                     let message = data.data.message;
        //                     this.warningMessage = this.getVariMessage(message);
        //                     //DUPLICATE_RECORD_IN_OTHER_BU
        //                     this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].TASK_CODE);
		// 					this.messageDialogBoxService.show(this.warningMessage,this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});
        //                 } else if ( data.data.message == "ENTER_VALID_SKILL_LEVEL" ) {
		// 					this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_SKILL_LEVEL,this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});
        //                 } else {
		// 					this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});                        }
        //             } else {
        //                 this.domain.currentSelectedRecord = data.data.taskRecord;
        //                 this.addOrUpdateToGridList();
        //                 this.domain.saveCancel();
        //                 this.domain.dispatchEvent('RECORD_CHANGED');
        //             }
        //         } );
        // });
    }

	cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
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

   

}


interface TaskCodeAttachSettings {
	isViewOnly?: boolean,
	moduleType?: string,
	canInsertAttachment?: boolean,
	maxAttachmentSize?: number,
	allowProprietary?: boolean,
	canShowProprietary?: boolean,
	businessUnit?: string,
	attachmentGrp?: number,
	viewingDoc?: boolean
}

