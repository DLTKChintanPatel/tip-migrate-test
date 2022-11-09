// LINT_TAG D19E0091D4033ED17618F9A5FC844A593D548337B904D1B5E6194B0F9D7A9A6
'use strict';

import $log from 'hlog';
import ComponentController from '../../../../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../attachmentBar/attachmentBar';

class FmeTypeController extends ComponentController {
    constructor(name, fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.scope = $scope;
        this.domain = fmeTypeDomain;
        this.timeout = $timeout;
        this.dataService = dataService;
        this.fmeTypeService = fmeTypeService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.allAttachmentBarSettings = [];
        this.hasSavedAttachmentBars = false;

        if (!$state.previousState.name.includes("app.fmetype")) {
            this.domain.clear();
        }

        this.setScreenReadOnly();

        $scope.$on('tip:logout', (event) => {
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
        let menuAccess = this.getMenuAccess('FMEfrmFmeType');
        if (menuAccess && menuAccess.accessType != 'N') {
            if (menuAccess.accessType == 'E') {
                this.domain.isScreenReadOnly = this.domain.showHistory || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.isScreenReadOnly = true;
            this.warningMessage = "You are not authorized to access FME Type";
            this.$state.go('error', { "data": this.warningMessage });
        }
    }

    canNewDelete () {
        let menuAccess = this.getMenuAccess('FMEfrmFmeType');
        if (menuAccess && menuAccess.accessType != 'N') {
            return menuAccess.accessType == 'E';
        } else {
            return false;
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecordOriginalData = angular.copy(record);
        this.domain.currentSelectedRecord = record;
        this.setScreenReadOnly();
        this.scope.$broadcast('FME_TYPE_RECORD_CHANGED');
    }

    dataModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    enablePrevRecord() {
        return this.domain.currentRecordIndex > 0 && this.domain.fmeTypeGridResults.length != 0;
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.fmeTypeGridResults[this.domain.currentRecordIndex]);
    }

    enableNextRecord() {
        return this.domain.currentRecordIndex < this.domain.fmeTypeGridResults.length - 1 && this.domain.fmeTypeGridResults.length != 0;
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.fmeTypeGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.fmeTypeGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.fmeTypeGridResults.length - 1;
        this.setRecord(this.domain.fmeTypeGridResults[this.domain.currentRecordIndex]);
    }

    createNewFmeType() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        this.domain.currentSelectedRecord = this.getNewFmeType();
        this.$state.go('app.fmetype.fmetypeactivation');
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_TYPE_WITH_RELATIONS_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord();
            }
        });
    }

    deleteSelectedRecord(override = false) {
        let params = {
            "type":         this.domain.currentSelectedRecord.type,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "override":     override
        };
        this.fmeTypeService.deleteFmeType(params).then(data => {
            if (data.message) {
                if (data.message == 'NON_CLS_NON_VD_FME_RECORDS_BELONG_TO_FME_TYPE') {
                    this.messageDialogBoxService.show(this.getVariMessage('NON_CLS_NON_VD_FME_RECORDS_BELONG_TO_FME_TYPE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                        if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.deleteSelectedRecord(true);
                        }
                    });
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.fmeTypeGridData.length > 0) {
            let index = this.domain.fmeTypeGridData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
            if (index != -1) {
                this.domain.fmeTypeGridData.splice(index, 1);
                index = this.domain.fmeTypeGridOriginalData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.fmeTypeGridOriginalData.splice(index, 1);
                index = this.domain.fmeTypeGridResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.fmeTypeGridResults.splice(index, 1);
                this.domain.createMapSource();
                if (this.domain.fmeTypeGridResults.length > 0) {
                    if (this.domain.fmeTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.fmeTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    getLatestFromHistory () {
        let params = {
            "type":         this.domain.currentSelectedRecord.type,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        return this.fmeTypeService.getFmeTypeHistList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                return null;
            } else {
                let dateModifiedData = data.fmeTypeHistList.map(row => {
                    this.convertDataForUi(row);
                    row.dateModified = this.dateToFrmtDateDetailed(row.dateModified);
                    return row;
                });
                return dateModifiedData[0];
            }
        });
    }

    useRecordFromHistory () {
        this.getLatestFromHistory().then(data => {
            if (data) {
                angular.merge(this.domain.currentSelectedRecord, data);
                this.domain.newRecord = false;
                this.domain.isCommentsUpdated = false;
                this.saveChanges(true);
            }
        });
    }

    reuseNameFromHistory () {
        this.getLatestFromHistory().then(data => {
            if (data) {
                this.domain.currentSelectedRecord.typeRev = data.typeRev;
                this.domain.newRecord = false;
                this.domain.isCommentsUpdated = false;
                this.saveChanges(true);
            }
        });
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveChanges());
        }
    }

    saveChanges(forceAdd = false) {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.convertDataForServer(this.domain.currentSelectedRecord);
            let params = {
                "fmeType":           this.domain.currentSelectedRecord,
                "isNew":             this.domain.newRecord,
                "isCommentsUpdated": this.domain.isCommentsUpdated,
                "comments":          this.domain.comments
            };
            if (!this.isNullOrEmpty(params.fmeType.type)) {
                this.fmeTypeService.saveOrUpdateFmeType(params).then(data => {
                    if (data.message) {
                        if (data.message == 'FME_TYPE_ALREADY_EXISTS_IN_HISTORY') {
                            this.messageDialogBoxService.show(this.getVariMessage('FME_TYPE_ALREADY_EXISTS_IN_HISTORY'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.useRecordFromHistory();
                                } else {
                                    this.reuseNameFromHistory();
                                }
                            });
                        } else {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        data.fmeType.dateModified = this.dateToFrmtDateDetailed(data.fmeType.dateModified);
                        this.domain.currentSelectedRecordOriginalData = data.fmeType;
                        this.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                        this.updateFmeTypeGridData(forceAdd);
                        this.domain.clearFlags();
                        this.setScreenReadOnly();
                        this.scope.$broadcast("FME_TYPE_RECORD_CHANGED", true);
                    }
                });
            } else {
                this.messageDialogBoxService.show("ENTER_FME_TYPE", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    updateFmeTypeGridData(forceAdd = false) {
        if (this.domain.currentSelectedRecordOriginalData.typeRev > 1 && !forceAdd) {
            if (this.domain.fmeTypeGridOriginalData && this.domain.fmeTypeGridOriginalData.length > 0) {
                let rowIndex = this.domain.fmeTypeGridOriginalData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.fmeTypeGridOriginalData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
            if (this.domain.fmeTypeGridData && this.domain.fmeTypeGridData.length > 0) {
                let rowIndex = this.domain.fmeTypeGridData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.fmeTypeGridData[rowIndex] = this.domain.currentSelectedRecord;
                    this.domain.createMapSource();
                }
            }
            if (this.domain.fmeTypeGridResults && this.domain.fmeTypeGridResults.length > 0) {
                let rowIndex = this.domain.fmeTypeGridResults.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.fmeTypeGridResults[rowIndex] = this.domain.currentSelectedRecord;
                }
            }
        } else {
            this.domain.fmeTypeGridOriginalData.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.fmeTypeGridData.push(this.domain.currentSelectedRecord);
            this.domain.fmeTypeGridResults.push(this.domain.currentSelectedRecord);
            this.domain.createMapSource();
        }
    }

    convertDataForUi(item) {
        this.domain.dataToConvert.forEach(x => item[x] = item[x] == "T");
    }

    convertDataForServer(item) {
        this.domain.dataToConvert.forEach(x => item[x] = (item[x] == 'T' || item[x] == true) ? "T" : "F");
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            angular.merge(this.domain.currentSelectedRecord, angular.copy(this.domain.currentSelectedRecordOriginalData));
            this.domain.clearFlags();
            this.domain.localizationService.cancelChanges();
            this.setScreenReadOnly();
            this.scope.$broadcast("CANCEL_FME_TYPE_CHANGES");
        });
    }

    toggleHistory() {
        if (!this.domain.showHistory) {
            if (this.domain.currentSelectedRecord) {
                let params = {
                    "type":         this.domain.currentSelectedRecord.type,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.fmeTypeService.getFmeTypeHistList(params).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;
                        this.domain.savedCurrentRecordIndex = this.domain.currentRecordIndex;
                        this.domain.savedCurrentSelectedRecord = this.domain.currentSelectedRecord;
                        this.domain.savedFmeTypeGridOriginalData = this.domain.fmeTypeGridOriginalData;
                        this.domain.savedFmeTypeGridData = this.domain.fmeTypeGridData;
                        this.domain.savedFmeTypeGridResults = this.domain.fmeTypeGridResults;
                        let dateModifiedData = data.fmeTypeHistList.map(row => {
                            this.convertDataForUi(row);
                            row.dateModified = this.dateToFrmtDateDetailed(row.dateModified);
                            return row;
                        });
                        this.domain.fmeTypeGridOriginalData = dateModifiedData;
                        this.domain.fmeTypeGridData = angular.copy(dateModifiedData);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.fmeTypeGridData[0];
                        this.domain.fmeTypeGridResults = angular.copy(this.domain.fmeTypeGridData);
                        this.domain.createMapSource();
                        this.setScreenReadOnly();
                        this.scope.$broadcast('FME_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.fmeTypeGridOriginalData = this.domain.savedFmeTypeGridOriginalData;
            this.domain.fmeTypeGridData = this.domain.savedFmeTypeGridData;
            this.domain.fmeTypeGridResults = this.domain.savedFmeTypeGridResults;
            this.domain.createMapSource();
            this.setScreenReadOnly();
            this.scope.$broadcast('FME_SHOW_HISTORY_CHANGED');
        }
    }

    getNewFmeType() {
        return {
            "type":                      "",
            "typeRev":                   0,
            "typeDesc":                  null,
            "typeOrder":                 null,
            "autoAssignAuthorWa":        false,
            "autoAssignAuthorWcl":       false,
            // "approveAssignmnt":          null,
            // "waitClsAssignmnt":          null,
            "alwVdFromNew":              true,
            "alwVdFromWp":               true,
            "alwVdFromWa":               true,
            "alwVdFromWcl":              true,
            "alwVdFromCls":              true,
            "restrictTaskCompletion":    false,
            "editTaskPlanDateComplete":  false,
            "activateParallelEmails":    false,
            "restrictCls":               false,
            "alwRvrsFromCls":            false,
            "rvrsCmntPrmpt":             false,
            "forceReverseComment":       false,
            "reasCmntPrmpt":             false,
            "forceReassignComment":      false,
            "resetEscIfReassign":        true,
            "limitReassignToAuthor":     false,
            "sendEmailReassigned":       true,
            "notifiTempltReassigned":    'Default FME Reassignment Template',
            "notifiTempltWarnUser":      'Default FME Warn User Template',
            "notifiTempltEscalation":    'Default FME Escalation Template',
            "notifiTempltTaskCompleted": 'Default FME Task Plan Template',
            "escNotifyNew":              null,
            "escOverdueNew":             null,
            "escNotifyWp":               null,
            "escOverdueWp":              null,
            "escNotifyWa":               null,
            "escOverdueWa":              null,
            "escNotifyWcl":              null,
            "escOverdueWcl":             null,
            "reqTaskActionDueDate":      'F',
            "sendTaskEmailAssigned":     'T',
            "sendTaskEmailPrior":        'T',
            "commentsMtsn":              0,
            "attachmentGrp":             0,
            "forceFmeSummary":           false,
            "lockSupplierFld":           false,
            "lockPnFld":                 false,
            "lockContractFld":           false,
            "lockProjectFld":            false,
            "lockPoFld":                 false,
            "lockPlannerFld":            false,
            "lockProgramFld":            false,
            "lockCustomerNumber":        false,
            "lockPoLineFld":             false,
            "lockSiteCode":              false,
            "lockBuyerFld":              false,
            "poNumberValidate":          'O',
            "snValidate":                'O',
            "pnValidate":                'O',
            "contractValidate":          'O',
            "projectValidate":           'O',
            "customerNumberValidate":    'O',
            "programValidate":           'O',
            "ownerValidate":             'O',
            "businessUnit":              this.userData.businessUnit,
            "useEmailForFme":            'T',
            "riskPriorityMedThres":      null,
            "riskPriorityHighThres":     null,
            "riskPriorityExtrThres":     null,
            "riskPriorityLowColor":      '#00ff00',
            "riskPriorityMedColor":      '#ffff00',
            "riskPriorityHighColor":     '#ff7f7f',
            "riskPriorityExtrColor":     '#ff0000',
            "riskPriorityLowCaReq":      'F',
            "riskPriorityMedCaReq":      'F',
            "riskPriorityHighCaReq":     'T',
            "riskPriorityExtrCaReq":     'T',
            "limitTaskPlanComplete":     'N',
            "specifiedRpn":              0,
            "reqAllLinkedCaCls":         'F',
            "alwTaskPlanCompleteWoCa":   'N',
            "reqClsCaForTaskPlanComp":   'N',
            "transferTextForCa":         'T',
            "useFmeTypeToCaTypeRel":     'F',
            "detectionControlVal":       'O',
            "preventionControlVal":      'O',
            "failureModeVal":            'O',
            "usingCaTrace":              'F'
        };
    }

    validateNotificationTemplate(field) {
        if (!this.domain.currentSelectedRecord[field]) {
            return;
        }
        if (this.templateList && this.templateList.length > 0) {
            this.checkTemplateExist(field);
        } else {
            let params = {
                "moduleType":   'FME',
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getNotificationTemplates(params).then(result => result.data).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.templateList = data.notificationTemplateList ? data.notificationTemplateList : [];
                    this.checkTemplateExist(field);
                }
            });
        }
    }

    checkTemplateExist(field) {
        let isFound = false;
        this.templateList.forEach((item) => {
            if (item.description == this.domain.currentSelectedRecord[field]) {
                isFound = true;
            }
        });

        if (!isFound) {
            this.domain.currentSelectedRecord[field] = "";
            this.dataModified();
            this.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.timeout(() => {
                    $(`#${field}`).focus();
                }, 0);
            });
        }
    }

    checkShouldPreventStateChange() {
        let shouldPreventStateChange = false;
        let goingToState = super.getGoingToState();
        let relationTabList = [ 'fmeTypeRelApprovalGroup', 'fmeTypeRelProcessReport', 'fmeTypeRelTaskPlanTemplate' ];
        let fmeTypeTabListWithoutListAndUiConfigTab = [ 'fmeTypeActivation', 'fmeTypeComments', 'fmeEscalation', 'fmeTypeVoidRevisionReassignment' ];
        let allowedState = [ 'app.fmetype.fmetypeactivation', 'app.fmetype.fmetypenotifications.fmetypeescalation', 'app.fmetype.fmetypevoidrevisionreassignment', 'app.fmetype.fmetypecomments' ];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (fmeTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        } else if (this.isLanguageEdited() && (!goingToState.startsWith('app.fmetype.fmetypeuiconfig') && !allowedState.includes(goingToState))) {
            shouldPreventStateChange = true;
        }
        return shouldPreventStateChange;
    }

    cleanup (eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange": {
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                let shouldPreventStateChange = this.checkShouldPreventStateChange();
                if (shouldPreventStateChange) {
                    event.preventDefault();
                    if (!this.domain.saveDataWarningModalActive) {
                        this.domain.saveDataWarningModalActive = true;
                        this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => this.domain.saveDataWarningModalActive = false);
                    }
                } else if (this.$state.current.name.includes('fmetypecomments')) {
                    if (!this.hasSavedAttachmentBars) {
                        event.preventDefault();
                        let goingToState = super.getGoingToState();
                        let goingToStateParams = super.getGoingToStateParams();
                        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.$state.go(goingToState, goingToStateParams);
                        });
                    }
                }
                if (!super.getGoingToState().includes("app.fmetype")) {
                    this.domain.fmeTypeGridData = [];
                }
                doLogout = false; }
                break;
        }
        return doLogout;
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export default FmeTypeController;
