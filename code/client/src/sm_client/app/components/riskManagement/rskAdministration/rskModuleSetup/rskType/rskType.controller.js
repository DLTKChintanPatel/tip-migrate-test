// LINT_TAG D3765984FB634D5C490993C628B9E78302E5F164685FEC30AB3D08A517B8A594
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class RskTypeController extends ComponentController {
    constructor(name, rskTypeService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = rskTypeDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.rskTypeService = rskTypeService;
        this.useHistory = null;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        super.activate();

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        if (!this.$state.previousState.name.includes("app.rsktype")) {
            this.domain.clear();
        }

        if (this.userData.menuAccessMap.CAfrmRskType416 && this.userData.menuAccessMap.CAfrmRskType416.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            if (!this.domain.showHistory) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
            this.domain.savedIsScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
            this.domain.savedIsScreenReadOnly = true;
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        if (this.userData.menuAccessMap.CAfrmRskType416 && this.userData.menuAccessMap.CAfrmRskType416.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            if (!this.domain.showHistory) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
            this.domain.savedIsScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
            this.domain.savedIsScreenReadOnly = true;
        }
        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
        this.Scope.$broadcast('RSK_TYPE_RECORD_CHANGED');
        this.Scope.$broadcast('RSK_TYPE_RECORD_CHANGED_CHILD');
    }

    dataModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    prevRecord() {
        if (this.domain.rskTypeGridResults && this.domain.rskTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.rskTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.rskTypeGridResults && this.domain.rskTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.rskTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.rskTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.rskTypeGridResults && this.domain.rskTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.rskTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.rskTypeGridResults && this.domain.rskTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.rskTypeGridResults.length - 1;
            this.setRecord(this.domain.rskTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    createNewRskType() {
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord = this.getNewRSKType();
        this.$state.go('app.rsktype.activation');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "type":         this.domain.currentSelectedRecord.type,
            "businessUnit": this.userData.businessUnit
        };
        this.rskTypeService.deleteRskTypeRecord(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.rskTypeGridData.length > 0) {
            let index = this.domain.rskTypeGridData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
            if (index != -1) {
                this.domain.rskTypeGridData.splice(index, 1);
                index = this.domain.rskTypeGridOriginalData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.rskTypeGridOriginalData.splice(index, 1);
                index = this.domain.rskTypeGridResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.rskTypeGridResults.splice(index, 1);
                this.domain.createMapSource();
                if (this.domain.rskTypeGridResults.length > 0) {
                    if (this.domain.rskTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.rskTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    saveChanges() {
        this.domain.convertDataForServer(this.domain.currentSelectedRecord);
        let params = {
            "rskTypeRecord": this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.newRecord,
            "useHistory":   this.useHistory
        };
        if (params.rskTypeRecord.type && params.rskTypeRecord.type != '') {
            this.rskTypeService.updateSaveRskTypeRecord(params).then(data => {
                if (data.message == "DUPLICATE_RSK_TYPE_USE_HISTORY") {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.useHistory = true;
                            } else {
                                this.useHistory = false;
                            }
                            this.saveChanges();
                        });
                } else if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.useHistory = null;
                    this.domain.currentSelectedRecordOriginalData = data.rskTypeRecord;
                    this.domain.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                    this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                    this.domain.updateRskTypeGridData();
                    this.domain.clearFlags();
                    this.Scope.$broadcast("RSK_TYPE_RECORD_CHANGED");
                    this.Scope.$broadcast("SAVE_CONFIGURATION");
                }
            });
        } else {
            this.messageDialogBoxService.show("Enter CA Type", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    cancelChanges() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.domain.clearFlags();
        this.Scope.$broadcast('CANCEL_RSK_TYPE_CHANGES');
    }

    getNewRSKType() {
        return {
            "activateFirstPass":               "F",
            "activateFirstPassValue":          false,
            "activateHumanFactor":             "F",
            "activateHumanFactorValue":        false,
            "activateParallelEmails":          "F",
            "activateParallelEmailsValue":     false,
            "activateTaskPlanningDis":         "F",
            "activateTaskPlanningDisValue":    false,
            "allowCaInSrRptValue":             false,
            "allowPopupPrinting":              "T",
            "allowPortalViewWoCauseValue":     false,
            "allowTypeEditTaskPlanReq":        "F",
            "allowTypeEditTaskPlanReqValue":   false,
            "alwIdentEdit":                    "F",
            "alwRvrsFromClsValue":             false,
            "alwVdFromClsValue":               true,
            "alwVdFromNewValue":               true,
            "alwVdFromWaValue":                true,
            "alwVdFromWcaValue":               true,
            "alwVdFromWclValue":               true,
            "alwVdFromWflValue":               true,
            "appliesToPsValue":                false,
            "appliesToSrValue":                false,
            "approveAssignmnt":                null,
            "attachmentGrp":                   0,
            "autoAssignAuthorWa":              "F",
            "autoAssignAuthorWaValue":         false,
            "autoAssignAuthorWcl":             "F",
            "autoAssignAuthorWclValue":        false,
            "autoAssignAuthorWfl":             "F",
            "autoAssignAuthorWflValue":        false,
            "businessUnit":                    this.userData.businessUnit,
            "buyerValidate":                   "O",
            "caShowCaDescValue":               false,
            "caShowCcDescValue":               false,
            "rskTypeClass":                     "CP",
            //rskTypePk: 44,
            "calcRespWWrkday":                 "F",
            "calcRespWWrkdayValue":            false,
            "calcWflDueWithDefFlwDays":        "F",
            "calcWflDueWithDefFlwDaysValue":   false,
            "categoryValidate":                "O",
            "commentsMtsn":                    0,
            "consolidateTaskPlan":             "F",
            "consolidateTaskPlanValue":        false,
            "containment":                     "F",
            "containmentValue":                false,
            "contractValidate":                "O",
            "costValidate":                    "O",
            "custCaNumberValidate":            "O",
            "custDueDateValidate":             "O",
            "customerNumberValidate":          "O",
            "dateSubmitToCustValidate":        "O",
            "defLocValidate":                  "O",
            "defaultContainDays":              null,
            "dfltFollowupDays":                null,
            "dfltRespDays":                    null,
            "disableTaskPlan":                 "T",
            "enableTaskPlanValue":             false,
            "drawingNumValidate":              "O",
            "drawingRevValidate":              "O",
            "editAssocDocsWoReverseValue":     false,
            "editAssocPartsWoReverseValue":    false,
            "editCaDescOnCauseTabValue":       false,
            "editCaOnCauseTabValue":           false,
            "editCaPriorityWoReverseValue":    false,
            "editCatOnDiscrepTabValue":        false,
            "editCauseDescOnCauseTabValue":    false,
            "editCauseOnCauseTabValue":        false,
            "editCustDueDateWoReverseValue":   false,
            "editDateActDueOnFlwTabValue":     false,
            "editDateEffOnFlwTabValue":        false,
            "editDateExtendedWoReverseValue":  false,
            "editDateRespDueWoReverseValue":   false,
            "editDateRespRecWoReverseValue":   false,
            "editDateSubCustWoReverseValue":   false,
            "editDefLocOnDiscrepTabValue":     false,
            "editDiscDescOnDiscrepTabValue":   false,
            "editFactoryWoReverseValue":       false,
            "editFlwCommOnFlwTabValue":        false,
            "editFracasWoReverseValue":        false,
            "editLocationCodeWoReverseValue":  false, // DDD: Changed to false for 37679
            "editPartWoReverseValue":          false,
            "editPopupWoReverseDiscValue":     false,
            "editPopupWoReverseFlwValue":      false,
            "editPopupWoReverseId":            "F",
            "editPopupWoReverseWcaValue":      false,
            "editPrevDescOnCauseTabValue":     false,
            "editProcessOnDiscrepTabValue":    false,
            "editProjContWoReverseValue":      false,
            "editQtyEffOnFlwTabValue":         false,
            "editSummaryWoReverseValue":       false,
            "editSupplierWoReverseValue":      false,
            "editTaskPlanDateComplete":        "F",
            "editTaskPlanDateCompleteValue":   false,
            "editUnitEffOnFlwTabValue":        false,
            "editWorkCenterWoReverseValue":    false,
            "editWorkOrderWoReverseValue":     false,
            "effectiveness":                   "F",
            "effectivenessValue":              false,
            "emergencyResponse":               "F",
            "emergencyResponseValue":          false,
            "enableApprovalRelationValue":     false,
            "enditemSnValidate":               "O",
            "escNotifyNew":                    null,
            "escNotifyWa":                     null,
            "escNotifyWca":                    null,
            "escNotifyWcl":                    null,
            "escNotifyWfl":                    null,
            "escOverdueNew":                   null,
            "escOverdueWa":                    null,
            "escOverdueWca":                   null,
            "escOverdueWcl":                   null,
            "escOverdueWfl":                   null,
            "factryCdValidate":                "O",
            "fillCaWcaValue":                  false,
            "fillCatNewValue":                 false,
            "fillCcWcaValue":                  false,
            "fillPcNewValue":                  false,
            "flwAssignmnt":                    null,
            "flwAssignmntCc":                  null,
            "forceCaDateIdentified":           "F",
            "forceCaSummary":                  "F",
            "forceCostOfQuality":              "F",
            "forceDateActionDue":              "F",
            "forceInspectQty":                 "F",
            "forceLotQty":                     "F",
            "forceNcQty":                      "F",
            "forceProcessDis":                 null,
            "forceReassignCommentValue":       false,
            "forceReverseCommentValue":        false,
            "frcCmpltCaPop":                   "F",
            "frcCmpltDisPop":                  "F",
            "frcCmpltFlwPop":                  "F",
            "frcCmpltIdnPop":                  "F",
            "frcDsplyCaPop":                   "F",
            "frcDsplyDisPop":                  "F",
            "frcDsplyFlwPop":                  "F",
            "frcDsplyIdnPop":                  "F",
            "ignorePredecessor":               "F",
            "limitReassignToAuthorValue":      false,
            "locationValidate":                "O",
            "lockBuyerFld":                    "F",
            "lockCaLotQty":                    "F",
            "lockCaQtyInsp":                   "F",
            "lockCaQtyNc":                     "F",
            "lockCategoryFld":                 "F",
            "lockContractFld":                 "F",
            "lockCustomerNumber":              "F",
            "lockDateCreated":                 "F",
            "lockDefLocFld":                   "F",
            "lockHumanFactorCategory":         "F",
            "lockLocationFld":                 "F",
            "lockPlannerFld":                  "F",
            "lockPnFld":                       "F",
            "lockPoFld":                       "F",
            "lockPoLineFld":                   "F",
            "lockPriorityFld":                 "F",
            "lockProcessFld":                  "F",
            "lockProgramFld":                  "F",
            "lockProjectFld":                  "F",
            "lockSiteCode":                    "F",
            "lockSupplierFld":                 "F",
            "lockWorkCntrFld":                 "F",
            "lockWorkSupervisorFld":           "F",
            "lotNumValidate":                  "O",
            "manPartNumValidate":              "O",
            "mslLevelValidate":                "O",
            "mustCompleteAssignTo":            "F",
            "mustCompleteAssignToValue":       false,
            "mustEnterCaDesc":                 "N",
            "mustEnterCauseDesc":              "N",
            "mustEnterContainmentText":        "F",
            "mustEnterContainmentTextValue":   false,
            "mustEnterDiscrepancyDesc":        "N",
            "mustEnterEffectivenessText":      "F",
            "mustEnterEffectivenessTextValue": false,
            "mustEnterPaDesc":                 "N",
            "partCriticalityValidate":         "O",
            "plannerValidate":                 "O",
            "pnValidate":                      "O",
            "poNumberValidate":                "O",
            "printRskPopup":                    "F",
            "printDisPopup":                   "F",
            "printFlwPopup":                   "F",
            "printIdnPopup":                   "F",
            "priorityRatingValidate":          "N",
            "priorityValidate":                "O",
            "processValidate":                 "O",
            "productGroupValidate":            "O",
            "productSubGroupValidate":         "O",
            "programValidate":                 "O",
            "projectValidate":                 "O",
            "promptDateExtendedComment":       false,
            "quantityValidate":                "O",
            "reasCmntPrmptValue":              false,
            "reqFollowupComment":              "N",
            "reqFollowupCommentTask":          "N",
            "requireCanumber":                 "N",
            "requireDateExtendedComment":      false,
            "resetEscIfReassignValue":         true,
            "restrictClsValue":                false,
            "restrictTaskCompletion":          "F",
            "restrictTaskCompletionValue":     false,
            //revDate: 1541366198000,
            //revDateText: "11/05/2018 03:16:38 am",
            "rvrsCmntPrmptValue":              false,
            "salesOrdLineNumValidate":         "O",
            "salesOrdNumValidate":             "O",
            "siteCodeValidate":                "O",
            "snValidate":                      "O",
            "subtierSupplierValidate":         "N",
            "supplierPartValidate":            "O",
            "type":                            "",
            "typeRskPopup":                     0,
            "typeDesc":                        null,
            "typeDisPopup":                    0,
            "typeFlwPopup":                    0,
            "typeIdnPopup":                    0,
            "typeOrder":                       null,
            //typeRev: 1,
            "typeStyle":                       "S",
            "useCaToCaValue":                  false,
            "useCaToCategoryValue":            false,
            "useCaToCcValue":                  false,
            "useCaToDefectLocationValue":      false,
            "useCaToProcessValue":             false,
            "useCaToStdTextValue":             false,
            "useRskTypeToFactoryValue":         false,
            "useDateResponseReceivedValue":    false,
            "useProjectToProgramValue":        false,
            "useRiskAssessment":               "F",
            "useRiskAssessmentValue":          false,
            "validateFracasIdentifier":        "O",
            "validateHumanFactorCategory":     "O",
            "waitClsAssignmnt":                null,
            "waitClsAssignmntCc":              null,
            "wcValidate":                      "O",
            "wcaAssignmnt":                    null,
            "wcaAssignmntCc":                  null,
            //whoModified: this.userData.loginId,
            "woValidate":                      "O",
            "workSupervisorValidate":          "O",
            'ownerValidate':                   'O',
            "rskTypeExt":                       {
                'notiTempltWarnUser':      'Default CA Escalation Template',
                'notiTempltEscalation':    'Default CA Escalation Template',
                'notiTempltAssigned':      'Default CA Escalation Template',
                'notiTempltApproved':      'Default CA Escalation Template',
                'notiTempltTaskCompleted': 'Default CA Escalation Template',
                'notiTempltReassigned':    'Default CA Notification Template',
                'useEmailForCa':           'T',
                'reqTaskActionDueDate':    'F',
                'statusForTaskEmail':      'P',
                'sendTaskEmailAssigned':   'T',
                'sendTaskEmailApproved':   'F',
                'sendTaskEmailPrior':      'F',
                'ownerValidate':           'O',
                "reqApprRejectReason":     "N",
                "reqApprRejectComment":    "N",
                "editOwnerWoReverseValue": false
            }
        };
    }

    toggleHistory () {
        if (!this.domain.showHistory) {
            if (this.domain.currentSelectedRecord) {
                let params = {
                    "type":         this.domain.currentSelectedRecord.type,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.rskTypeService.getRskTypeHistList(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;
                        this.domain.savedCurrentRecordIndex = this.domain.currentRecordIndex;
                        this.domain.savedCurrentSelectedRecord = this.domain.currentSelectedRecord;
                        this.domain.savedRskTypeGridOriginalData = this.domain.rskTypeGridOriginalData;
                        this.domain.savedRskTypeGridData = this.domain.rskTypeGridData;
                        this.domain.savedRskTypeGridResults = this.domain.rskTypeGridResults;
                        this.domain.savedRskTypeFilterValue = this.domain.rskTypeFilterValue;
                        this.domain.savedIsScreenReadOnly = this.domain.isScreenReadOnly;
                        let dateModifiedData = data.rskTypeHistList.map(row => {
                            this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.rskTypeGridOriginalData = dateModifiedData;
                        this.domain.rskTypeGridData = angular.copy(dateModifiedData);
                        this.domain.currentRecordIndex = 0;

                        this.domain.currentSelectedRecord = this.domain.rskTypeGridData[0];
                        this.domain.rskTypeGridResults = angular.copy(this.domain.rskTypeGridData);
                        this.domain.rskTypeFilterValue = "";
                        this.domain.isScreenReadOnly = true;
                        this.Scope.$broadcast('CA_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.rskTypeGridOriginalData = this.domain.savedRskTypeGridOriginalData;
            this.domain.rskTypeGridData = this.domain.savedRskTypeGridData;
            this.domain.rskTypeGridResults = this.domain.savedRskTypeGridResults;
            this.domain.rskTypeFilterValue = this.domain.savedRskTypeFilterValue;
            this.domain.isScreenReadOnly = this.domain.savedIsScreenReadOnly;
            this.Scope.$broadcast('CA_SHOW_HISTORY_CHANGED');
        }
    }

    checkShouldPreventStateChange() {
        let shouldPreventStateChange = false;
        let goingToState = super.getGoingToState();
        let relationTabList = [ 'rskTypeRelApprovalGroup', 'rskTypeRelCategoryCode', 'rskTypeRelCauseCode', 'rskTypeRelCorrectiveAction', 'rskTypeRelDefectLocation', 'rskTypeRelFactoryCode', 'rskTypeRelProcessCode', 'rskTypeRelTaskPlanTemplate', 'rskTypeRelStandardText' ];
        let rskTypeTabListWithoutListAndUiConfigTab = [ 'activation', 'rskTypeComments', 'codeUsage', 'rskPopup', 'escalation', 'integration', 'validation', 'voidRevisionReassignment' ];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (rskTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            let allowedState = [ 'app.rsktype.activation', 'app.rsktype.integration', 'app.rsktype.codeusage', 'app.rsktype.rskpopup', 'app.rsktype.escalation', 'app.rsktype.validation', 'app.rsktype.voidrevisionreassignment', 'app.rsktype.rsktypecomments' ];
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let shouldPreventStateChange = this.checkShouldPreventStateChange();
                if (shouldPreventStateChange) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false; }
                break;
        }
        return doLogout;
    }

    validateNotificationTemplate(field) {
        if (!this.domain.currentSelectedRecord.rskTypeExt[field]) {
            return;
        }
        if (this.templateList && this.templateList.length > 0) {
            this.checkTemplateExist(field);
        } else {
            let params = {
                "moduleType":   'CA',
                "businessUnit": this.userData.businessUnit
            };
            return this.dataService.getNotificationTemplates(params).then(result => result.data).then(data => {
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
        for (let item of this.templateList) {
            if (this.domain.currentSelectedRecord.rskTypeExt[field] == item.description) {
                return;
            }
        }

        this.domain.currentSelectedRecord.rskTypeExt[field] =  "";
        this.dataModified();
        this.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(() => {
                this.timeout(() => {
                    $(`#${field}`).focus();
                }, 0);
            });
    }
}

export default RskTypeController;
