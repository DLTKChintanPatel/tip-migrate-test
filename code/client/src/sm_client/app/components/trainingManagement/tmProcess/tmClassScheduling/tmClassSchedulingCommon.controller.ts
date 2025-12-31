import * as lodash from 'lodash';
import { Router } from '@angular/router';
import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmTrainingClassRecord, TmClassSchedulingDomain } from './tmClassScheduling.domain';
import { TmClassSchedulingService } from './tmClassScheduling.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { PersonnelToDeptNumRequestDTO } from 'src/sm_client/app/common/dataservice/dto/personnelToDeptNumRequestDTO.model';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { SaveClassSchedulingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveClassSchedulingRequestDTO.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TmClassScheduleDTO } from 'src/sm_client/app/common/dataservice/dto/tmClassScheduleDTO.model';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { TmSchedulingDTO } from 'src/sm_client/app/common/dataservice/dto/tmSchedulingDTO.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

export class TmClassSchedulingCommonController extends BaseComponentController {
    angularDataService: AngularDataService;
    userAcceptedAllWarnings: boolean;
    prevClassPurposeAttachGrp: number;
    prevInstructorAttachGrp: number;

    constructor(name: string, public domain: TmClassSchedulingDomain, public tmClassSchedulingService: TmClassSchedulingService, public tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.angularDataService = tipSharedService.angularDataService;
    }

    isScreenReadOnly(): boolean {
        let isReadOnly: boolean = false;
        if (this.domain.accessType != 'E' || this.domain.currentSelectedRecord?.RStatus != 'A' || this.domain.currentSelectedRecord?.businessUnit != this.userData.businessUnit) {
            isReadOnly = true;
        }
        //need to check screen specific access type
        if ((this.name === 'tmClass' && this.domain.classAccessType != 'E') || (this.name === 'tmScheduling' && this.domain.schedulingAccessType != 'E')) {
            isReadOnly = true;
        }

        return isReadOnly;
    }

    showMessageBox(msg: string, decision: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    navToListTab(): void {
        this.navigate(['/app/trainingmanagement/tmclassscheduling/classschedulinglist']);
    }

    navToQueryTab(): void {
        this.navigate(['/app/trainingmanagement/tmclassscheduling/classschedulinglist']);
    }

    navToFormViewTab(): Promise<boolean> {
        return this.navigate(['/app/trainingmanagement/tmclassscheduling/tmclass']);
    }

    setRecord(record: TmTrainingClassRecord): void {
        this.convertDate(record);
        this.domain.currentSelectedRecord = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.getInstructorsDeptNum();
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }

    getInstructorsDeptNum(): void {
        this.domain.deptNumList = [];
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit) {
            let params: PersonnelToDeptNumRequestDTO = {
                "personnelId":  this.domain.currentSelectedRecord.instructorId,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            };
            this.tmClassSchedulingService.getPersonnelIdDeptNum(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.deptNumList = data.deptNumList ? data.deptNumList : [];
                    this.domain.deptNumList.forEach(deptNum => {
                        deptNum = lodash.toUpper(deptNum);
                    });
                }
            });
        }
    }

    convertDate(record: TmTrainingClassRecord): void {
        if (record) {
            record.plannedStartDate = frmtDateToDate(record.plannedStartDate);
            record.plannedEndDate = frmtDateToDate(record.plannedEndDate);
            record.dateCompleted = frmtDateToDate(record.dateCompleted);
        }
    }

    convertDateBackToDbCompatible(record: TmTrainingClassRecord): void {
        record.plannedStartDate = dateToFrmtDate(record.plannedStartDate);
        record.plannedEndDate = dateToFrmtDate(record.plannedEndDate);
        record.dateCompleted = dateToFrmtDate(record.dateCompleted);
    }

    saveData(record: TmTrainingClassRecord): void {
        if (record && this.validateData(record)) {
            if (record.minAttendees && record.maxAttendees) {
                if (record.minAttendees > record.maxAttendees) {
                    this.showMessageBox('MAX_ATTENDEES_MUST_BE_GREATER_THAN_OR_EQUAL_TO_MIN_ATTENDEES', MESSAGE_DIALOG_BOX.OK);
                    return;
                }
            }
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
                record.classPurpose = this.removeHeadAndBodyTagsFromHTML(record.classPurpose);
                record.instructorComments = this.removeHeadAndBodyTagsFromHTML(record.instructorComments);
                record.businessUnit = this.userData.businessUnit;
                this.convertDateBackToDbCompatible(record);
                record.trainingClassDesc = !isNullOrEmpty(this.domain.currentSelectedRecord?.trainingClassDesc) ? this.domain.currentSelectedRecord?.trainingClassDesc : lodash.cloneDeep(record.courseDesc);
                let params: SaveClassSchedulingRequestDTO = {
                    "isNew":                 this.domain.newRecord,
                    "tmClassScheduleDTO":    record as TmClassScheduleDTO,
                    "businessUnit":          this.userData.businessUnit,
                    "isClassUpdated":        true,
                    "isClassPurposeRevised": record.isClassPurposeRevised,
                    "isInstCommentsRevised": record.isInstCommentsRevised,
                    "userAcceptedWarnings":  this.userAcceptedAllWarnings
                };

                this.tmClassSchedulingService.saveUpdateClassScheduling(params).subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('saveUpdateClassScheduling: ', data);
                    if (data.message) {
                        this.handleValidationErrors(data.message, record);
                    } else {
                        let oldIndex: number = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        this.domain.currentSelectedRecord = data.tmClassScheduleDTO[0];
                        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.updateDmWhereUsedList();
                        if (this.domain.newRecord == true) {
                            this.domain.originalGridData.push(data.tmClassScheduleDTO[0]);
                            this.domain.currentGridResults.push(data.tmClassScheduleDTO[0]);
                            this.domain.currentRecordIndex = (this.domain.currentGridResults.length - 1);
                        } else {
                            this.domain.originalGridData[oldIndex] = data.tmClassScheduleDTO[0];
                            this.domain.currentGridResults[this.domain.currentRecordIndex] = data.tmClassScheduleDTO[0];
                        }
                        this.userAcceptedAllWarnings = false;
                        this.domain.saveCancel();
                        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
                    }
                });
            });
        }
    }

    validateData(record: TmTrainingClassRecord, tmClassSchedulingListData?: TmSchedulingDTO[]): boolean {
        let isValid: boolean = true;
        let msgList: string[] = [];
        if ((this.domain.tmSetup && this.domain.tmSetup.trainingMethodValidate == 'V') && !record.trainingMethod) {
            let warningMessage: string = this.getVariMessage('PLEASE_ENTER_TRAINING_METHOD');
            msgList.push(warningMessage);
        }
        if ((this.domain.tmSetup && this.domain.tmSetup.roomSetupValidate == 'V') && !record.roomSetup) {
            let warningMessage: string = this.getVariMessage('PLEASE_ENTER_ROOM_SETUP');
            msgList.push(warningMessage);
        }
        if ((this.domain.tmSetup && this.domain.tmSetup.surveyFreqValidate == 'V') && !record.surveyFreq) {
            let warningMessage: string = this.getVariMessage('PLEASE_ENTER_SURVEY_FREQUENCY');
            msgList.push(warningMessage);
        }
        if (record.testingReq == 'T' && record.dateCompleted) {
            if (record && record.tmSchedulingDTO && record.tmSchedulingDTO.length) {
                for (let row of record.tmSchedulingDTO) {
                    if (!row.dateTested && row.attendance != 'A') {
                        let warningMessage: string = this.getVariMessage('DATE_TESTED_REQUIRED_PER_MEMBER');
                        msgList.push(warningMessage);
                        break;
                    }
                }
            }
        }
        if (record.gradeReq == 'T' && record.dateCompleted) {
            if (record && record.tmSchedulingDTO && record.tmSchedulingDTO.length) {
                for (let row of record.tmSchedulingDTO) {
                    if (!row.testScore && row.attendance != 'A') {
                        let warningMessage: string = this.getVariMessage('TEST_SCORE_REQUIRED_PER_MEMBER');
                        msgList.push(warningMessage);
                        break;
                    }
                }
            }
        }
        if(this.canViewInstructorDetails(record) && !isNullOrEmpty(record.dateCompleted) && ((!isNullOrUndefined(record.tmSchedulingDTO) && record.tmSchedulingDTO?.length > 0) || (!isNullOrUndefined(tmClassSchedulingListData) && tmClassSchedulingListData?.length > 0)) && isNullOrEmpty(record.skillLevel)) {
            let warningMessage: string = this.getVariMessage('PLEASE_ENTER_A_SKILL_LEVEL_BEFORE_CONTINUING');
            msgList.push(warningMessage);
        }

        if (msgList.length > 0) {
            isValid = false;
            this.showMessageBox(msgList.join("\n"), MESSAGE_DIALOG_BOX.OK);
        }
        return isValid;
    }

    canViewInstructorDetails(record : TmTrainingClassRecord): boolean {
        if (this.domain.tmPwadmin && (this.domain.tmPwadmin.editInstructorInfo == 'T' || this.userData.personnelId == record.instructorId)) {
            this.domain.canViewInstructorComment = true;
        } else {
            this.domain.canViewInstructorComment = false;
        }

        return this.domain.canViewInstructorComment;
    }

    handleValidationErrors(message: string, record: TmTrainingClassRecord): void {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.showMessageBox(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
        } else {
            let savedDataWarningMsgs: string[] = [];
            this.userAcceptedAllWarnings = false;
            let errors: any = JSON.parse(message);
            let validData: boolean = true;
            let str: string = "";
            let errorMsg: string = "";
            for (let error of errors) {
                if (error.validationType == 'V' || error.validationType == 'N') {
                    validData = false;
                    let element: string = this.getElementByBindValueForValidationOnly(error.fieldName);
                    str = this.getVariMessage('ENTER_VALID_VARIABLE');
                    errorMsg += str.replace("%1%", element) + '\n';
                } else {
                    savedDataWarningMsgs.push(error.fieldName);
                }
            }

            if (!validData) {
                // If there are Errors, user cannot continue.
                savedDataWarningMsgs = [];
                this.showMessageBox(this.getVariMessage(errorMsg), MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
                if (savedDataWarningMsgs && savedDataWarningMsgs.length) {
                    this.showNextWarningMessage(savedDataWarningMsgs, record);
                }
            }
        }
    }

    getElementByBindValueForValidationOnly(bindValue: string): string {
        if (bindValue == "trainingMethod") {
            return this.getVariMessage('TRAINING_METHOD');
        }
        if (bindValue == "roomSetup") {
            return this.getVariMessage('ROOM_SETUP');
        }
        if (bindValue == "surveyFreq") {
            return this.getVariMessage('FOLLOWUP_FREQUENCY');
        }
        return null;
    }

    showNextWarningMessage(savedDataWarningMsgs: string[], record: TmTrainingClassRecord): void {
        if (savedDataWarningMsgs.length) {
            let fieldName: string = savedDataWarningMsgs.pop();
            let errorMsg: string = this.getVariMessage('YES_NO_VARIABLE');
            errorMsg = errorMsg.replace("%1%", this.getElementByBindValueForValidationOnly(fieldName));
            this.showMessageBox(this.getVariMessage(errorMsg), MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        this.showNextWarningMessage(savedDataWarningMsgs, record);
                    }
                });
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveData(record);
        }
    }

    updateDmWhereUsedList(): void {
        let attachmentList = [];
        if (this.domain.classPurposeAttachment && this.domain.classPurposeAttachSettings) {
            const classPurposeSettings = this.domain.classPurposeAttachment.settings();
            this.domain.classPurposeAttachSettings = {
                ...classPurposeSettings,
                prevAttachGrp: this.prevClassPurposeAttachGrp,
                attachmentGrp: classPurposeSettings.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null,
                    null, null, "Class Purpose", this.domain.currentSelectedRecord.trainingClassSn)
            };
            attachmentList.push(this.domain.classPurposeAttachment);
        }
        if (this.domain.canViewInstructorComment && this.domain.instructorCommentsAttachment && this.domain.instructorCommentsAttachSettings) {
            const instructorSettings = this.domain.instructorCommentsAttachment.settings();
            this.domain.instructorCommentsAttachSettings = {
                ...instructorSettings,
                prevAttachGrp: this.prevInstructorAttachGrp,
                attachmentGrp: instructorSettings.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null,
                    null, null, "Instructor Comments", this.domain.currentSelectedRecord.trainingClassSn)
            };
            attachmentList.push(this.domain.instructorCommentsAttachment);
        }

        // Build settings array
        let dmAttachmentSettings: TipAttachmentSettings[] = [];
        if (this.domain.classPurposeAttachment && this.domain.classPurposeAttachSettings) {
            dmAttachmentSettings.push(this.domain.classPurposeAttachSettings);
        }
        if (this.domain.canViewInstructorComment && this.domain.instructorCommentsAttachment && this.domain.instructorCommentsAttachSettings) {
            dmAttachmentSettings.push(this.domain.instructorCommentsAttachSettings);
        }

        // Use new method with settings directly (avoids timing issues)
        if (attachmentList.length > 0) {
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                dmAttachmentSettings,
                attachmentList[0].attachmentService,
                attachmentList[0].lang()
            );
        }
    }
}