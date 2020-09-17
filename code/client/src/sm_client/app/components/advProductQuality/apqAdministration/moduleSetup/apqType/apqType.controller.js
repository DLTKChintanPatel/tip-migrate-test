// LINT_TAG 5B6E2A9242049E7E9631B56B522BE61A49AA3CCB54CCBBB5338F1D7C1F6924BD
'use strict';

import ComponentController from '../../../../components.controller';

class ApqTypeController extends ComponentController {
    constructor(name, apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.scope = $scope;
        this.domain = apqTypeDomain;
        this.dataService = dataService;
        this.apqTypeService = apqTypeService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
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
        // TODO: add read only logic

        // if (this.userData.menuAccessMap.CAfrmapqType416 && this.userData.menuAccessMap.CAfrmapqType416.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
        //     if (!this.domain.showHistory) {
        //         this.domain.isScreenReadOnly = false;
        //     } else {
        //         this.domain.isScreenReadOnly = true;
        //     }
        //     this.domain.savedIsScreenReadOnly = false;
        // } else {
        //     this.domain.isScreenReadOnly = true;
        //     this.domain.savedIsScreenReadOnly = true;
        // }
    }

    setRecord(record) {
        this.domain.currentSelectedRecordOriginalData = record;
        this.domain.currentSelectedRecord = angular.copy(record);
        this.scope.$broadcast('APQ_TYPE_RECORD_CHANGED');
    }

    dataModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    enablePrevRecord() {
        return this.domain.currentRecordIndex == 0 || this.domain.apqTypeGridResults.length == 0;
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.apqTypeGridResults[this.domain.currentRecordIndex]);
    }

    enableNextRecord() {
        return this.domain.currentRecordIndex == this.domain.apqTypeGridResults.length - 1 || this.domain.apqTypeGridResults.length == 0;
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.apqTypeGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.apqTypeGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.apqTypeGridResults.length - 1;
        this.setRecord(this.domain.apqTypeGridResults[this.domain.currentRecordIndex]);
    }

    createNewApqType() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        this.domain.currentSelectedRecord = this.getNewApqType();
        this.$state.go('app.apqtype.apqtypeactivation');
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
        this.apqTypeService.deleteApqType(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.apqTypeGridData.length > 0) {
            let index = this.domain.apqTypeGridData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
            if (index != -1) {
                this.domain.apqTypeGridData.splice(index, 1);
                index = this.domain.apqTypeGridOriginalData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.apqTypeGridOriginalData.splice(index, 1);
                index = this.domain.apqTypeGridResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.apqTypeGridResults.splice(index, 1);
                this.domain.createMapSource();
                if (this.domain.apqTypeGridResults.length > 0) {
                    if (this.domain.apqTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.apqTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    saveChanges() {
        this.convertDataForServer(this.domain.currentSelectedRecord);
        let params = {
            "apqType":           this.domain.currentSelectedRecord,
            "isNew":             this.domain.newRecord,
            "isCommentsUpdated": this.domain.isCommentsUpdated,
            "comments":          this.domain.comments
        };
        if (!this.isNullOrEmpty(params.apqType.type)) {
            this.apqTypeService.saveOrUpdateApqType(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    data.apqType.dateModified = this.dateToFrmtDateDetailed(data.apqType.dateModified);
                    this.domain.currentSelectedRecordOriginalData = data.apqType;
                    this.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                    this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                    this.updateApqTypeGridData();
                    this.domain.clearFlags();
                    this.scope.$broadcast("APQ_TYPE_RECORD_CHANGED");
                    this.scope.$broadcast("SAVE_CONFIGURATION");
                }
            });
        } else {
            this.messageDialogBoxService.show("ENTER_APQ_TYPE", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    updateApqTypeGridData() {
        if (this.domain.currentSelectedRecordOriginalData.typeRev > 1) {
            if (this.domain.apqTypeGridOriginalData && this.domain.apqTypeGridOriginalData.length > 0) {
                let rowIndex = this.domain.apqTypeGridOriginalData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.apqTypeGridOriginalData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
            if (this.domain.apqTypeGridData && this.domain.apqTypeGridData.length > 0) {
                let rowIndex = this.domain.apqTypeGridData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.apqTypeGridData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                    this.domain.createMapSource();
                }
            }
            if (this.domain.apqTypeGridResults && this.domain.apqTypeGridResults.length > 0) {
                let rowIndex = this.domain.apqTypeGridResults.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.apqTypeGridResults[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.domain.apqTypeGridOriginalData.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.apqTypeGridData.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.apqTypeGridResults.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.createMapSource();
        }
    }

    convertDataForUi(item) {
        for (let prop in this.domain.dataToConvert) {
            item[prop] = item[prop] == "T" ? true : false;
        }
    }

    convertDataForServer(item) {
        for (let prop in this.domain.dataToConvert) {
            item[prop] = item[prop] ? "T" : "F";
        }
    }

    cancelChanges() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.domain.clearFlags();
        this.scope.$broadcast("CANCEL_APQ_TYPE_CHANGES");
    }

    toggleHistory() {
        if (!this.domain.showHistory) {
            if (this.domain.currentSelectedRecord) {
                let params = {
                    "type":         this.domain.currentSelectedRecord.type,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.apqTypeService.getApqTypeHistList(params).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;
                        this.domain.savedCurrentRecordIndex = this.domain.currentRecordIndex;
                        this.domain.savedCurrentSelectedRecord = this.domain.currentSelectedRecord;
                        this.domain.savedApqTypeGridOriginalData = this.domain.apqTypeGridOriginalData;
                        this.domain.savedApqTypeGridData = this.domain.apqTypeGridData;
                        this.domain.savedApqTypeGridResults = this.domain.apqTypeGridResults;
                        this.domain.savedIsScreenReadOnly = this.domain.isScreenReadOnly;
                        let dateModifiedData = data.apqTypeHistList.map(row => {
                            this.convertDataForUi(row);
                            row.dateModified = this.dateToFrmtDateDetailed(row.dateModified);
                            return row;
                        });
                        this.domain.apqTypeGridOriginalData = dateModifiedData;
                        this.domain.apqTypeGridData = angular.copy(dateModifiedData);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.apqTypeGridData[0];
                        this.domain.apqTypeGridResults = angular.copy(this.domain.apqTypeGridData);
                        this.domain.isScreenReadOnly = true;
                        this.scope.$broadcast('APQ_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.apqTypeGridOriginalData = this.domain.savedApqTypeGridOriginalData;
            this.domain.apqTypeGridData = this.domain.savedApqTypeGridData;
            this.domain.apqTypeGridResults = this.domain.savedApqTypeGridResults;
            this.domain.isScreenReadOnly = this.domain.savedIsScreenReadOnly;
            this.scope.$broadcast('APQ_SHOW_HISTORY_CHANGED');
        }
    }

    getNewApqType() {
        return {
            "type":                      "",
            "typeRev":                   0,
            "typeDesc":                  null,
            "typeOrder":                 null,
            "autoAssignAuthorWa":        false,
            "autoAssignAuthorWcl":       false,
            "approveAssignmnt":          null,
            "waitClsAssignmnt":          null,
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
            "notifiTempltReassigned":    'Default Reassignment Template',
            "notifiTempltWarnUser":      'Default Warn User Template',
            "notifiTempltEscalation":    'Default Escalation Template',
            "notifiTempltTaskCompleted": 'Default Task Plan Template',
            "escNotifyNew":              null,
            "escOverdueNew":             null,
            "escNotifyWp":               null,
            "escOverdueWp":              null,
            "escNotifyWa":               null,
            "escOverdueWa":              null,
            "escNotifyWcl":              null,
            "escOverdueWcl":             null,
            "reqTaskActionDueDate":      'T',
            "sendTaskEmailAssigned":     'T',
            "sendTaskEmailPrior":        'T',
            "commentsMtsn":              0,
            "attachmentGrp":             0,
            "forceApqSummary":           false,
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
            "useEmailForApq":            'T'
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
                "moduleType":   'APQ',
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
        this.templateList.forEach((item) => {
            if (item.description == this.domain.currentSelectedRecord.caTypeExt[field]) {
                return;
            }
        });
        this.domain.currentSelectedRecord.caTypeExt[field] = "";
        this.dataModified();
        this.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.timeout(() => {
                $(`#${field}`).focus();
            }, 0);
        });
    }

    // checkShouldPreventStateChange() {
    //     let shouldPreventStateChange = false;
    //     let goingToState = super.getGoingToState();
    //     let relationTabList = [ 'caTypeRelApprovalGroup', 'caTypeRelCategoryCode', 'caTypeRelCauseCode', 'caTypeRelCorrectiveAction', 'caTypeRelDefectLocation', 'caTypeRelFactoryCode', 'caTypeRelProcessCode', 'caTypeRelTaskPlanTemplate', 'caTypeRelStandardText' ];
    //     let caTypeTabListWithoutListAndUiConfigTab = [ 'activation', 'caTypeComments', 'codeUsage', 'caPopup', 'escalation', 'integration', 'validation', 'voidRevisionReassignment' ];
    //     if (relationTabList.indexOf(this.name) != -1) {
    //         shouldPreventStateChange = this.domain.relationDataEdited;
    //     } else if (caTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
    //         let allowedState = [ 'app.catype.activation', 'app.catype.integration', 'app.catype.codeusage', 'app.catype.capopup', 'app.catype.escalation', 'app.catype.validation', 'app.catype.voidrevisionreassignment', 'app.catype.catypecomments' ];
    //         shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
    //     }
    //     return shouldPreventStateChange;
    // }

    // cleanup ( eventType, event ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     var doLogout = true;
    //     switch ( eventType ) {
    //         case "stateChange": {
    //             super.cleanup();
    //             $log.info( "goingtostate=", super.getGoingToState() );
    //             let shouldPreventStateChange = this.checkShouldPreventStateChange();
    //             if (shouldPreventStateChange) {
    //                 event.preventDefault();
    //                 let warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             }
    //             doLogout = false; }
    //             break;
    //     }
    //     return doLogout;
    // }
}

export default ApqTypeController;
