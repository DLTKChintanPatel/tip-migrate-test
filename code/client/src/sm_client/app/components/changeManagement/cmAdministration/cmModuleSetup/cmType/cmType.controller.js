// LINT_TAG 7D1698D94FAA1F92F4E6EC13459DB6C86738A771150EAE1E488047C4ABEBC4D4
'use strict';

import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class CmTypeController extends ComponentController {
    constructor(name, dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        this.scope = $scope;
        this.state = $state;
        this.timeout = $timeout;
        this.domain = cmTypeDomain;
        this.dataService = dataService;
        this.cmTypeService = cmTypeService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();

        this.domain.allAttachmentBarSettings = [];
        this.hasSavedAttachmentBars = false;
        this.useHistory = null;

        this.setScreenReadOnly();
    }

    setScreenReadOnly() {
        // if (this.userData.menuAccessMap.APQfrmApqType1080 && this.userData.menuAccessMap.APQfrmApqType1080.accessType == 'E' &&
        //     this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit) {
        //     this.domain.isScreenReadOnly = this.domain.showHistory;
        //     // this.domain.savedIsScreenReadOnly = false;
        // } else {
        //     this.domain.isScreenReadOnly = true;
        //     // this.domain.savedIsScreenReadOnly = true;
        // }
        this.domain.isScreenReadOnly = false;
    }

    setRecord(record) {
        if (record) {
            this.domain.currentSelectedRecord = angular.copy(record);
            this.domain.currentSelectedRecordOriginalData = angular.copy(record);
            this.setScreenReadOnly();
            this.scope.$broadcast('CM_TYPE_RECORD_CHANGED');
        }
    }

    dataModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    disablePrevRecord() {
        return this.domain.currentRecordIndex < 1 || this.domain.cmTypeGridResults.length == 0;
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
    }

    disableNextRecord() {
        return this.domain.currentRecordIndex >= this.domain.cmTypeGridResults.length - 1 || this.domain.cmTypeGridResults.length == 0;
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.cmTypeGridResults.length - 1;
        this.setRecord(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
    }

    createNewCmType() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        this.domain.currentSelectedRecord = this.getNewCmType();
        this.navigateToActivationTab();
    }

    navigateToActivationTab() {
        this.state.go('app.cmtype.cmtypeactivation');
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord();
            }
        });
    }

    deleteSelectedRecord() {
        let params = {
            "type":         this.domain.currentSelectedRecord.type,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.cmTypeService.deleteCmType(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.cmTypeGridData.length > 0) {
            let index = this.domain.cmTypeGridData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
            if (index != -1) {
                this.domain.cmTypeGridData.splice(index, 1);
                index = this.domain.cmTypeGridOriginalData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.cmTypeGridOriginalData.splice(index, 1);
                index = this.domain.cmTypeGridResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.cmTypeGridResults.splice(index, 1);
                this.domain.createMapSource();
                if (this.domain.cmTypeGridResults.length > 0) {
                    if (this.domain.cmTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    saveChanges() {
        this.prepareDataForServer(this.domain.currentSelectedRecord);

        let params = {
            "cmType":     this.domain.currentSelectedRecord,
            "newRecord":  this.domain.newRecord,
            "useHistory": this.useHistory
        };

        if (this.validateCmType(params)) {
            this.cmTypeService.saveOrUpdateCmType(params).then(data => {
                if (data.message == "DUPLICATE_CM_TYPE_USE_HISTORY") {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.useHistory = true;
                        } else {
                            this.useHistory = false;
                        }
                        this.saveChanges();
                    });
                } else if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.useHistory = null;
                    this.prepareDataForUI(data.cmType);
                    this.updateCmTypeGridData(data.cmType);
                }
            });
        }
    }

    updateCmTypeGridData(cmTypeRecord) {
        if (this.domain.newRecord == true) {
            this.domain.cmTypeGridData.push(cmTypeRecord);
            this.domain.cmTypeGridResults.push(cmTypeRecord);
            this.domain.currentRecordIndex = this.domain.cmTypeGridResults.length - 1;
        } else {
            let index = this.domain.cmTypeGridData.findIndex(row => row.type == cmTypeRecord.type && row.businessUnit == cmTypeRecord.businessUnit);
            if (index != -1) {
                this.domain.cmTypeGridData[index] = cmTypeRecord;
            }
            this.domain.cmTypeGridResults[this.domain.currentRecordIndex] = cmTypeRecord;
        }
        this.domain.clearFlags();
        this.setRecord(cmTypeRecord);
    }

    cancelChanges() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.domain.clearFlags();
        this.scope.$broadcast("CANCEL_CM_TYPE_CHANGES");
    }

    toggleHistory() {
        if (!this.domain.showHistory) {
            if (this.domain.currentSelectedRecord) {
                let params = {
                    "type":         this.domain.currentSelectedRecord.type,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.cmTypeService.getCmTypeHistList(params).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;

                        this.domain.savedCurrentRecordIndex = angular.copy(this.domain.currentRecordIndex);
                        this.domain.savedCurrentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
                        this.domain.savedCmTypeGridData = angular.copy(this.domain.cmTypeGridData);
                        this.domain.savedCmTypeGridResults = angular.copy(this.domain.cmTypeGridResults);
                        this.domain.savedIsScreenReadOnly = angular.copy(this.domain.isScreenReadOnly);

                        let uiPreparedData = data.cmTypeHistList.map(row => {
                            this.prepareDataForUI(row);
                            return row;
                        });
                        this.domain.cmTypeGridData = angular.copy(uiPreparedData);
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = null;
                        this.domain.isScreenReadOnly = true;
                        this.scope.$broadcast('CM_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.cmTypeGridData = this.domain.savedCmTypeGridData;
            this.domain.cmTypeGridResults = this.domain.savedCmTypeGridResults;
            this.domain.isScreenReadOnly = this.domain.savedIsScreenReadOnly;
            this.scope.$broadcast('CM_SHOW_HISTORY_CHANGED');
        }
    }

    getNewCmType() {
        return {
            "type":                     "",
            "typeRev":                  0,
            "typeDesc":                 null,
            "typeOrder":                null,
            "cmStyle":                  "standardChangeRequest",
            "autoAssignAuthorWa":       false,
            "autoAssignAuthorWcl":      false,
            "restrictTaskCompletion":   false,
            "editTaskPlanDateComplete": false,
            "activateParallelEmails":   false,
            "defaultDateDue":           20,
            "loginApprWpAssignee":      null,
            "loginApprWpCcEmail":       null,
            "loginApprWpPriInterCont":  false,
            "loginApprWclAssignee":     null,
            "loginApprWclCcEmail":      null,
            "loginApprWclPriInterCont": false,
            "businessUnit":             this.userData.businessUnit
        };
    }

    validateCmType(params) {
        if (this.isNullOrEmpty(params.cmType.type)) {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_CM_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (params.cmType.scheduleAutomation == "A" && this.isNullOrEmpty(params.cmType.nextRunDate)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_SET_A_TIME_OF_DAY_TO_RUN"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                if (!this.state.current.name.includes('cmtypeactivation')) {
                    this.domain.timeOfDayWarn = true;
                    this.state.go('app.cmtype.cmtypeactivation');
                } else {
                    this.doFocus("nextRunDate");
                }
            });
            return false;
        }
        return true;
    }

    doFocus(focusId) {
        if (focusId) {
            $('#' + focusId).focus();
        }
    }

    prepareDataForUI(record) {
        if (record) {
            this.domain.booleanFields.forEach(field => record[field] = (record[field] == "T"));
            this.domain.detailedDateFields.forEach(field => record[field] = this.dateToFrmtDateDetailed(record[field]));
        }
    }

    prepareDataForServer(record) {
        if (record) {
            this.domain.booleanFields.forEach(field => record[field] = (record[field] == 'T' || record[field] == true) ? "T" : "F");
        }
    }
}

export default CmTypeController;