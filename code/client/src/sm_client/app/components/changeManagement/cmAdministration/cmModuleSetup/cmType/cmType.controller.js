// LINT_TAG D94CB824907D081C977CEDF225F2FCF0F3B18C0CAACF4CEBF60E64F3A7A44DE2
'use strict';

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

        this.useHistory = null;

        this.setScreenReadOnly();

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            let doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    setScreenReadOnly() {
        if (this.userData.menuAccessMap.CMfrmCmType1135 && this.userData.menuAccessMap.CMfrmCmType1135.accessType == 'E' &&
            this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit) {
            this.domain.isScreenReadOnly = this.domain.showHistory;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    setRecord(record, afterRecordSaved) {
        if (record) {
            this.domain.currentSelectedRecord = angular.copy(record);
            this.domain.currentSelectedRecordOriginalData = angular.copy(record);
            this.setScreenReadOnly();
            this.scope.$broadcast('CM_TYPE_RECORD_CHANGED', afterRecordSaved);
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
        let index = this.domain.cmTypeGridData.findIndex(row => row.type == this.domain.currentSelectedRecord.type && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
        if (index != -1) {
            this.domain.cmTypeGridData.splice(index, 1);
        }
        if (this.domain.cmTypeGridResults.length > 0) {
            this.domain.cmTypeGridResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = angular.copy(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
            this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);

            this.domain.clearFlags();
            this.scope.$broadcast('CM_TYPE_RECORD_DELETED');
        }
    }

    saveChanges() {
        let params = {
            "cmType":     angular.copy(this.domain.currentSelectedRecord),
            "newRecord":  this.domain.newRecord,
            "useHistory": this.useHistory
        };
        this.prepareDataForServer(params.cmType);

        if (this.validateCmType(params.cmType)) {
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
                    this.updateCmTypeGridData(data.cmType, true);
                }
            });
        }
    }

    updateCmTypeGridData(cmTypeRecord, afterRecordSaved) {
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
        this.setRecord(cmTypeRecord, afterRecordSaved);
    }

    cancelChanges() {
        this.useHistory = null;
        this.domain.clearFlags();
        this.setRecord(this.domain.currentSelectedRecordOriginalData);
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
                        this.domain.savedGridSettings = angular.copy(this.domain.gridSettings);

                        let uiPreparedData = data.cmTypeHistList.map(row => {
                            this.prepareDataForUI(row);
                            return row;
                        });
                        this.domain.cmTypeGridData = angular.copy(uiPreparedData);
                        this.domain.cmTypeGridResults = angular.copy(uiPreparedData);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.cmTypeGridResults[0];
                        this.domain.isScreenReadOnly = true;
                        this.domain.gridSettings = {};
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
            this.domain.gridSettings = this.domain.savedGridSettings;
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
            "reqlinkedCaClsBefCompCm":  "F",
            "transferTextGenCA":        "T",
            "useCmTypeToCaTypeRel":     "F",
            "reqCategoryCode":          "T",
            "reqChangeClassification":  "T",
            "reqChangeDesc":            "T",
            "reqChangeEffectivity":     "T",
            "reqChangePriority":        "T",
            "reqDmNumber":              "T",
            "reqReasonForChange":       "T",
            "alwVdFromNew":             "T",
            "alwVdFromWp":              "T",
            "alwVdFromWa":              "T",
            "alwVdFromWcl":             "T",
            "alwVdFromCls":             "T",
            "restrictCls":              "F",
            "alwRvrsFromCls":           "F",
            "rvrsCmntPrmpt":            "F",
            "forceReverseComment":      "F",
            "reasCmntPrmpt":            "F",
            "forceReassignComment":     "F",
            "resetEscIfReassign":       "T",
            "limitReassignToAuthor":    "F",
            "forceCmSummary":           "F",
            "snValidate":               "O",
            "pnValidate":               "O",
            "contractValidate":         "O",
            "projectValidate":          "O",
            "poNumberValidate":         "O",
            "programValidate":          "O",
            "customerNumberValidate":   "O",
            "lockSupplierFld":          "F",
            "lockPnFld":                "F",
            "lockContractFld":          "F",
            "lockProjectFld":           "F",
            "lockPoFld":                "F",
            "lockPlannerFld":           "F",
            "lockProgramFld":           "F",
            "lockCustomerNumber":       "F",
            "lockPoLineFld":            "F",
            "lockSiteCode":             "F",
            "lockBuyerFld":             "F",
            "ownerValidate":            "O",
            "reqTaskActionDueDate":     "T",
            "sendTaskEmailAssigned":    "T",
            "sendTaskEmailPrior":       "F",
            "sendEmailReassigned":      "T",
            "attachmentGrp":            0,
            "businessUnit":             this.userData.businessUnit
        };
    }

    validateCmType(cmType) {
        if (this.isNullOrEmpty(cmType.type)) {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_CM_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    validateLoginId(field) {
        if (this.domain.currentSelectedRecord[field]) {
            let params = {
                "loginId": this.domain.currentSelectedRecord[field],
            };
            this.cmTypeService.validateAssignToData(params, true).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.domain.currentSelectedRecord[field] = angular.copy(this.domain.currentSelectedRecordOriginalData[field]);
                }
            });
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

    checkShouldPreventStateChange() {
        // TODO: Change the function accrodingly after integration of other tabs. APQ Type can be followed.
        let shouldPreventStateChange = false;
        let goingToState = super.getGoingToState();
        let relationTabList = [];
        let cmTypeTabListWithoutListAndUiConfigTab = [ 'cmTypeActivation' ];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (cmTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            let allowedState = [ 'app.cmtype.cmtypeactivation' ];
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }

    cleanup(eventType, event) {
        let doLogout = true;
        switch (eventType) {
            case "stateChange": {
                super.cleanup();
                let shouldPreventStateChange = this.checkShouldPreventStateChange();
                if (shouldPreventStateChange) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                if (!super.getGoingToState().includes("app.cmtype")) {
                    this.domain.clear();
                }
                doLogout = false;
            }
                break;
        }
        return doLogout;
    }
}

export default CmTypeController;
