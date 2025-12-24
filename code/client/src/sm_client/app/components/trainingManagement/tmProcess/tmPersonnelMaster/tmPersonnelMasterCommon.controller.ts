import * as lodash from 'lodash';
import { Router } from '@angular/router';
import BaseComponentController from '../../../baseComponent.controller';
import { TmPersonnelMasterDomain } from './tmPersonnelMaster.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmPersonnelMasterService } from './tmPersonnelMaster.svc';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDate, dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { TmPersonnelDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelDTO.model';
import { TmPersonnelMasterSaveUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelMasterSaveUpdateDTO.model';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';

export class TmPersonnelMasterCommonController extends BaseComponentController {
    domain: TmPersonnelMasterDomain;
    tmPersonnelMasterService: TmPersonnelMasterService;
    messageDialogBoxService: MessageDialogBoxService;
    userAcceptedAllWarnings: boolean;
    isDeleteLoginIdRecords: boolean;

    constructor(name: string, tmPersonnelMasterDomain: TmPersonnelMasterDomain, tmPersonnelMasterService: TmPersonnelMasterService, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, tmPersonnelMasterDomain, tipSharedService, router);
        this.domain = tmPersonnelMasterDomain;
        this.tmPersonnelMasterService = tmPersonnelMasterService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.isDeleteLoginIdRecords = null;
        this.setAccess();
    }

    setAccess() {
        this.validateUnAuthorizedAccess(this.domain.menuAccessKey, "NOT_AUTHORIZED");
        this.domain.setViewOnly(this.userData.menuAccessMap[this.domain.menuAccessKey]?.accessType != 'E');
    }

    checkEditabilityBasedOnBU(ignoreBu?: boolean) {
        return ignoreBu? true 
        : (this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit 
        || this.domain.currentSelectedRecord.businessUnit == null);
    }

    isScreenReadOnly(ignoreBu?: boolean): boolean {
        let isReadOnly = true;
        if (this.domain &&
            !this.domain.isViewOnly() &&
            ((this.domain.currentSelectedRecord &&
            this.domain.currentSelectedRecord.RStatus == 'A' &&
            this.checkEditabilityBasedOnBU(ignoreBu)) ||
            (this.domain.newRecord || this.domain.newBuRecord))) {
            isReadOnly = false;
        }
        return isReadOnly;
    }

    isSaveCancelDisabled() {
        return this.domain.saveDataDisable || (!this.domain.newRecord && !this.domain.newBuRecord 
            && (this.domain.currentSelectedRecord?.businessUnit != null && this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit));
    }

    getNewRecord(): TmPersonnelDTO {
        return {
            "businessUnit":   this.userData.businessUnit,
            "RStatus":        "A",
            "validDl":        "F",
            "devPlanCreated": "F",
        };
    }

    navToListTab() {
        this.navigate(['/app/trainingmanagement/tmpersonnelmaster/tmpersonnelmasterlist']);
    }

    navToQueryTab() {
        this.navigate(['/app/trainingmanagement/tmpersonnelmaster/tmpersonnelmasterlist']);
    }

    navToFormViewTab(): Promise<boolean> {
        return this.navigate(['/app/trainingmanagement/tmpersonnelmaster/personnelmaster']);
    }

    auditTrailBtnClicked() {
        this.domain.dispatchEvent("OPEN_AUDIT_TRAIL");
    }

    saveData(record: TmPersonnelDTO) {
        if (record && this.validateFields(record)) {
            let recordToSave = lodash.cloneDeep(record);
            this.convertDate(recordToSave);
            let params: TmPersonnelMasterSaveUpdateDTO = {
                "isNew":                  this.domain.newRecord,
                "tmPersonnelDTO":         recordToSave,
                "businessUnit":           this.userData.businessUnit,
                "isDeleteLoginIdRecords": this.isDeleteLoginIdRecords,
                "isNewBuRecord":          this.domain.newBuRecord,
            };
            params.userAcceptedWarnings = this.userAcceptedAllWarnings ? true : false;
            this.tmPersonnelMasterService.saveOrUpdatePersonnelMaster(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('saveOrUpdatePersonnelMaster: ', data);
                    if (data.message) {
                        if (data.message == "WARN_LOGIN_ID_PERSONNEL_MASTER") {
                            let warningMessage = this.getVariMessage('WARN_LOGIN_ID_PERSONNEL_MASTER');
                            warningMessage = warningMessage.replace('%1%', record.loginid);
                            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == MESSAGE_DIALOG_BOX.YES) {
                                        this.isDeleteLoginIdRecords = true;
                                        this.saveData(record);
                                    }
                                });
                        } else {
                            this.handleValidationErrors(data.message, record);
                        }
                    } else {
                        this.domain.recordEdited = false;
                        if (this.domain.loginIdModified && !this.domain.newRecord && !this.domain.newBuRecord) {
                            let payload = {
                                "oldRecord": this.domain.currentSelectedRecord,
                                "newRecord": params.tmPersonnelDTO
                            };
                            this.domain.dispatchEvent('SHOW_PERSONNEL_TO_SKILL_PROMPT', payload);
                        }
                        let oldIndex = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        this.domain.currentSelectedRecord = data.tmPersonnelDTO;
                        this.domain.currentRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        let deletedRecordIndex: number = this.domain.originalGridData.findIndex(row => row.loginid == recordToSave?.loginid);
                        if (this.isDeleteLoginIdRecords && deletedRecordIndex != -1) {
                            this.domain.originalGridData[deletedRecordIndex] = data.tmPersonnelDTO;
                            let index: number = this.domain.currentGridResults.findIndex(row => row.loginid == recordToSave?.loginid);
                            if (index != -1) {
                                this.domain.currentGridResults[index] = data.tmPersonnelDTO;
                            }
                        } else if (this.domain.newRecord == true || this.domain.newBuRecord == true) {
                            this.domain.originalGridData.push(data.tmPersonnelDTO);
                            this.domain.currentGridResults.push(data.tmPersonnelDTO);
                            this.domain.currentRecordIndex = (this.domain.currentGridResults.length - 1);
                        } else {
                            if (oldIndex != -1) {
                                this.domain.originalGridData[oldIndex] = data.tmPersonnelDTO;
                            }
                            this.domain.currentGridResults[this.domain.currentRecordIndex] = data.tmPersonnelDTO;
                        }
                        if (this.domain.isNewRecord()) {
                            this.domain.isGridUninitializedAfterRecordCreation = true;
                        }
                        this.domain.saveCancel();
                        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                        this.domain.loginIdModified = false;
                        this.userAcceptedAllWarnings = false;
                        this.isDeleteLoginIdRecords = null;
                    }
                });
        }
    }

    validateFields(record: TmPersonnelDTO): boolean {
        let isValid = true;
        this.warningMessage = "";
        if (!record.personnelId) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_PERSONNEL_ID');
        } else if (!record.firstname) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_FIRST_NAME');
        } else if (!record.lastname) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_LAST_NAME');
        } else if ((this.domain.tmSetup && this.domain.tmSetup.personnelTypeValidate == 'V') && !record.personnelType) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_PERSONNEL_TYPE');
        } else if ((this.domain.tmSetup && this.domain.tmSetup.personnelClassValidate == 'V') && !record.personnelClass) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_SKILL_PERSONNEL_CLASS');
        } else if ((this.domain.tmSetup && this.domain.tmSetup.workCenterValidate == 'V') && !record.workCenter) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_WORK_CENTER');
        } else if ((this.domain.tmSetup && this.domain.tmSetup.deptValidate == 'V') && !record.deptNum) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_DEPARTMENT_NUMBER');
        } else if ((this.domain.tmSetup && this.domain.tmSetup.supervisorValidate == 'V') && !record.supervisor) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_SUPERVISOR');
        } else if ((this.domain.tmSetup && this.domain.tmSetup.workShiftValidate == 'V') && !record.workShift) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_WORK_SHIFT');
        } else if ((this.domain.tmSetup && this.domain.tmSetup.locationValidate == 'V') && !record.locationCode) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_LOCATION_CODE');
        }

        if (this.warningMessage) {
            isValid = false;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
        return isValid;
    }

    convertDate(record: TmPersonnelDTO) {
        record.dateAssessed = dateToFrmtDate(record.dateAssessed);
        record.dateHired = dateToFrmtDate(record.dateHired);
        record.nextAssessmentDate = dateToFrmtDate(record.nextAssessmentDate);
        record.dateAssigned = dateToFrmtDate(record.dateAssigned);
        record.dateModified = dateToFrmtDateDetailed(record.dateModified);
    }

    handleValidationErrors(message: string, record: TmPersonnelDTO) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
        } else {
            let savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;
            let errors = JSON.parse(message);
            let validData = true;
            let str = "";
            let errorMsg = "";
            for (let i = 0; i < errors.length; i++) {
                if (errors[i].validationType == 'V' || errors[i].validationType == 'N') {
                    validData = false;
                    let element = this.getElementByBindValueForValidationOnly(errors[i].fieldName);
                    str = this.getVariMessage('ENTER_VALID_VARIABLE');
                    errorMsg += str.replace("%1%", element) + '\n';
                } else {
                    savedDataWarningMsgs.push(errors[i].fieldName);
                }
            }

            if (!validData) {
                savedDataWarningMsgs = [];
                this.messageDialogBoxService.show(this.getVariMessage(errorMsg), MESSAGE_DIALOG_BOX.OK);
            } else {
                if (savedDataWarningMsgs && savedDataWarningMsgs.length) {
                    this.showNextWarningMessage(savedDataWarningMsgs, record);
                }
            }
        }
    }

    getElementByBindValueForValidationOnly(bindValue: string): string {
        if (bindValue == "personnelType") {
            return this.getVariMessage('PERSONNEL_TYPE');
        }
        if (bindValue == "personnelClass") {
            return this.getVariMessage('PERSONNEL_CLASS');
        }
        if (bindValue == "workCenter") {
            return this.getVariMessage('WORK_CENTER');
        }
        if (bindValue == "locationCode") {
            return this.getVariMessage('LOCATION_CODE');
        }
        if (bindValue == "supervisor") {
            return this.getVariMessage('SUPERVISOR_PERSONNEL_ID');
        }
        if (bindValue == "workShift") {
            return this.getVariMessage('WORK_SHIFT');
        }
        if (bindValue == "departmentNumber") {
            return this.getVariMessage('DEPARTMENT_NUMBER');
        }
        return "";
    }

    showNextWarningMessage(savedDataWarningMsgs: string[], record: TmPersonnelDTO) {
        if (savedDataWarningMsgs.length) {
            let fieldName = savedDataWarningMsgs.pop();
            let errorMsg = this.getVariMessage('YES_NO_VARIABLE');
            errorMsg = errorMsg.replace("%1%", this.getElementByBindValueForValidationOnly(fieldName));
            this.messageDialogBoxService.show(this.getVariMessage(errorMsg), MESSAGE_DIALOG_BOX.YESNO)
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

    setRecord(record: TmPersonnelDTO) {
        this.domain.currentSelectedRecord = record;
		this.domain.currentRecord = record;
        this.domain.currentRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex
    }
}