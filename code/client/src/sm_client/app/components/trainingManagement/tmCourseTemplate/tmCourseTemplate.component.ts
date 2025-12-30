'use restrict';
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TmCourseTemplateDomain } from "./tmCourseTemplate.domain";
import { TmCourseTemplateService } from "./tmCourseTemplate.service";
import { TmCourseTemplateCommonController } from './tmCourseTemplateCommon.controller';
import { TmCourseTemplates } from 'src/sm_client/app/common/dataservice/domain/tmCourseTemplates.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TmCourseTemplateSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmCourseTemplateSaveUpdateRequestDTO.model';
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

@Component({
    selector: 'tm-course-template',
    templateUrl: './tmCourseTemplate.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})

export class TmCourseTemplate extends TmCourseTemplateCommonController implements OnInit, OnDestroy {
    constructor(public domain: TmCourseTemplateDomain, public navigationService: NavigationService, public tipSharedService: TipSharedService, public tmCourseTemplateService: TmCourseTemplateService, router: Router) {
        super("tmCourseTemplate", navigationService, domain, tipSharedService, tmCourseTemplateService, router);
        this.angularDataService = tipSharedService.angularDataService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    disableNext() {
        return this.domain.recordEdited || !this.domain.currentTmCourseTemplateGridResults || !this.domain.currentTmCourseTemplateGridResults.length || this.domain.currentRecordIndex == this.domain.currentTmCourseTemplateGridResults.length - 1;
    }

    disablePrev() {
        return this.domain.recordEdited || !this.domain.currentTmCourseTemplateGridResults || !this.domain.currentTmCourseTemplateGridResults.length || !this.domain.currentRecordIndex;
    }

    prevRecord() {
        if (this.domain.currentTmCourseTemplateGridResults && this.domain.currentTmCourseTemplateGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentTmCourseTemplateGridResults && this.domain.currentTmCourseTemplateGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentTmCourseTemplateGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentTmCourseTemplateGridResults && this.domain.currentTmCourseTemplateGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentTmCourseTemplateGridResults && this.domain.currentTmCourseTemplateGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentTmCourseTemplateGridResults.length - 1;
            this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record: TmCourseTemplates) {
        this.domain.currentSelectedRecord = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
        this.domain.newRecord = false;
        this.domain.dispatchEvent("RECORD_CHANGED");
    }

    cancelData() {    
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            this.domain.currentSelectedRecord = this.domain.originalRecord && !this.objectIsEmpty(this.domain.originalRecord) ?
                Object.assign(this.domain.currentSelectedRecord, this.domain.originalRecord) :  {};
            this.domain.recordEdited = false;
            this.domain.saveDataDisable = true;
            this.domain.newRecord = false;
            this.domain.dispatchEvent("RECORD_CHANGED");
        });
    }

    saveData() {
        const tmCourseTemplate = this.domain.currentSelectedRecord;
        if (isNullOrEmptyString(tmCourseTemplate.courseId)) {
            this.tipSharedService
                .messageDialogBoxService
                .show(this.lang().ENTER_VALID_COURSE_ID, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if ( tmCourseTemplate.followupSurveyReq === 'T' && !tmCourseTemplate.surveyFreq) {
            this.tipSharedService
                .messageDialogBoxService
                .show(this.lang().FOLLOW_UP_FREQ_VAL_REQUIRED_IF_FOLLOW_UP_IS_CHECKED, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if ( tmCourseTemplate.courseDuration && !tmCourseTemplate.courseDurationType) {
            this.tipSharedService
                .messageDialogBoxService
                .show(this.lang().DURATION_TYPE_REQUIRED_IF_COURSE_DURATION_POPULATED, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
                const params: TmCourseTemplateSaveUpdateRequestDTO = {
                    tmCourseTemplate,
                    "businessUnit":   this.userData.businessUnit,
                    "memoText":       this.domain.memoText,
                    "memoTextEdited": this.domain.memoTextEdited,
                };

                return this.tmCourseTemplateService.saveUpdateTmCourseTemplate(params).subscribe(data => {
                    if ( data.message ) {
                        if (data.tmSetupValidationFailed) {
                            this.handleTmSetupValidationFailures(data.message);
                        } else {
                            this.tipSharedService
                                .messageDialogBoxService
                                .show(this.lang()[data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        this.updateDmWhereUsedList();
                        this.domain.currentSelectedRecord = data.tmCourseTemplate;
                        if ( this.domain.newRecord == true ) {
                            this.domain.originalGridData.push( data.tmCourseTemplate );
                            this.domain.tmCourseTemplateListData = lodash.cloneDeep(this.domain.originalGridData);
                            this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                            this.domain.currentTmCourseTemplateGridResults.push(data.tmCourseTemplate);
                            this.domain.newRecord = false;
                            this.setRecord(data.tmCourseTemplate);
                        } else {
                            this.domain.originalGridData[this.domain.currentRecordIndex] = data.tmCourseTemplate;
                            this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex] = data.tmCourseTemplate;
                            this.domain.tmCourseTemplateListData = lodash.cloneDeep(this.domain.originalGridData);
                            this.domain.currentSelectedRecord = data.tmCourseTemplate;
                        }
                        this.domain.saveCancel();
                    }
                });
            });
        }
    }

    handleTmSetupValidationFailures(failureMessage: string) {
        let failMap = JSON.parse(failureMessage);
        let failsThatRequiresPrevention = Object.keys(failMap)
            .map(field => ({ field, "validation": failMap[field] }))
            .filter(fail => fail.validation == 'V');
        if (failsThatRequiresPrevention.length) {
            let labelForFields = {
                "surveyFreq":     "FOLLOW_UP_FREQUENCY",
                "roomSetup":      "ROOM_SETUP",
                "trainingMethod": "TRAINING_METHOD"
            };
            this.showTmSetupValidationPreventWarning(failsThatRequiresPrevention[0].field, labelForFields[failsThatRequiresPrevention[0].field]);
        }
    }

    showTmSetupValidationPreventWarning(field: string, label: string) {
        let message = this.getVariMessage("ENTER_VALID_VARIABLE");
        message = message.replace("%1%", this.getVariMessage(label));
        this.tipSharedService
            .messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(() => $("#" + field).trigger('focus'));
    }
    
    deleteData() {
        this.tipSharedService.messageDialogBoxService.show(this.lang().DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    const params: TmCourseTemplateSaveUpdateRequestDTO = {
                        "tmCourseTemplate": { ...this.domain.originalRecord, "RStatus": "I" },
                        "businessUnit":     this.userData.businessUnit,
                        "memoTextEdited":   false,
                    };

                    return this.tmCourseTemplateService.saveUpdateTmCourseTemplate(params).subscribe(data => {
                        if ( data.message ) {
                            this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.domain.originalGridData.splice(this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord), 1);
                            this.domain.tmCourseTemplateListData.splice(this.domain.tmCourseTemplateListData.indexOf(this.domain.currentSelectedRecord), 1);
                            let deletedRecordIndex = this.domain.currentTmCourseTemplateGridResults.indexOf(this.domain.currentSelectedRecord);
                            this.domain.currentTmCourseTemplateGridResults.splice(deletedRecordIndex, 1);
                            if (this.domain.currentTmCourseTemplateGridResults.length > 0) {
                                this.domain.currentRecordIndex = deletedRecordIndex > 0 ? deletedRecordIndex - 1 : 0;
                                this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
                            } else {
                                this.setRecord({});
                            }
                            this.domain.saveCancel();
                            this.navigate(['/app/trainingmanagement/tmcoursetemplate/tmcoursetemplatelist'], {} );
                        }
                    });
                }
            });
    }

    reactiveCourseTemplateRecord() {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().COURSE);
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.reactivateData();
            }
        });
    }

    reactivateData() {
        const params: TmCourseTemplateSaveUpdateRequestDTO = {
            "tmCourseTemplate": { ...this.domain.originalRecord, "RStatus": "A" },
            "memoTextEdited":   false,
            "businessUnit":     this.userData.businessUnit
        };

        return this.tmCourseTemplateService.saveUpdateTmCourseTemplate(params).subscribe(data => {
            if ( data.message ) {
                this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tmCourseTemplateListData.splice(this.domain.tmCourseTemplateListData.indexOf(this.domain.currentSelectedRecord), 1);
                this.domain.saveCancel();
                this.navigate(['/app/trainingmanagement/tmcoursetemplate/tmcoursetemplatelist'], { queryParams: {} });
            }
        });
    }

    createNew() {
        this.domain.currentSelectedRecord = {
            "tmCourseTemplatesPk": 0,
            "budgetApproved":      "F",
            "attachmentGrp":       0,
            "certificateReq":      "F",
            "courseId":            "",
            "followupSurveyReq":   "F",
            "gradeReq":            "F",
            "RStatus":             "A",
            "surveyReq":           "F",
            "testingReq":          "F",
            "refresherCourseOnly": "F",
            "businessUnit":        this.userData.businessUnit
        };
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        $("#coursePurposeMemo").html('');
        this.domain.memoText = "";
        this.navigate(['/app/trainingmanagement/tmcoursetemplate/tmcoursetemplatecourse'], { queryParams: {} });
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponent && this.domain.allAttachmentBarComponent.length > 0) {
            const firstAttachment = this.domain.allAttachmentBarComponent[0];
            const currentSettings = firstAttachment.settings();
            this.domain.attachmentSettings = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.domain.currentSelectedRecord.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, null, "Course Purpose", this.domain.currentSelectedRecord.courseId)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.domain.attachmentSettings],
                firstAttachment.attachmentService,
                firstAttachment.lang()
            );
        }
    }
}// Missing CommonModule export
