// LINT_TAG F62F3CDD7369392E447E7DD9826CF98158B1983E70188893D2CE2DD35876D1CD
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../attachmentBar/attachmentBar';

class CaTypeController extends ComponentController {
    constructor(name, caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = caTypeDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.caTypeService = caTypeService;
        this.useHistory = null;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];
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

        if (!this.$state.previousState.name.includes("app.catype")) {
            this.domain.clear();
        }

        this.validateUnAuthorizedAccess("CAfrmCaType416");
        if (this.userData.menuAccessMap.CAfrmCaType416 && this.userData.menuAccessMap.CAfrmCaType416.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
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
        this.setScreenStatus();
        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
        this.Scope.$broadcast('CA_TYPE_RECORD_CHANGED');
        this.Scope.$broadcast('CA_TYPE_RECORD_CHANGED_CHILD');
    }

    setScreenStatus() {
        if (this.userData.menuAccessMap.CAfrmCaType416 && this.userData.menuAccessMap.CAfrmCaType416.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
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

    dataModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    prevRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.caTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.caTypeGridResults.length - 1;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    allowNext() {
        return this.allowNavigation() && this.domain.currentRecordIndex < ( this.domain.caTypeGridResults.length - 1 );
    }

    allowPrev() {
        return this.allowNavigation() && this.domain.currentRecordIndex > 0;
    }

    allowNavigation() {
        return this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1 && !this.domain.recordEdited && this.domain.saveDataDisable && !this.domain.relationDataEdited;
    }

    createNewCaType() {
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord = this.getNewCAType();
        this.$state.go('app.catype.activation');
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
        this.caTypeService.deleteCaTypeRecord(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.caTypeGridData.length > 0) {
            let index = this.domain.caTypeGridData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
            if (index != -1) {
                this.domain.caTypeGridData.splice(index, 1);
                index = this.domain.caTypeGridOriginalData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.caTypeGridOriginalData.splice(index, 1);
                index = this.domain.caTypeGridResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.caTypeGridResults.splice(index, 1);
                this.domain.createMapSource();
                if (this.domain.caTypeGridResults.length > 0) {
                    if (this.domain.caTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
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

    saveChanges() {
        this.domain.convertDataForServer(this.domain.currentSelectedRecord);
        let params = {
            "caTypeRecord": this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.newRecord,
            "useHistory":   this.useHistory
        };
        if (params.caTypeRecord.type && params.caTypeRecord.type != '') {
            saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.caTypeService.updateSaveCaTypeRecord(params).then(data => {
                    if (data.message == "DUPLICATE_CA_TYPE_USE_HISTORY") {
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
                        this.domain.currentSelectedRecordOriginalData = data.caTypeRecord;
                        this.domain.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                        this.domain.currentSelectedRecord = angular.merge(this.domain.currentSelectedRecord, this.domain.currentSelectedRecordOriginalData);
                        this.domain.updateCaTypeGridData();
                        this.domain.clearFlags();
                        this.Scope.$broadcast("CA_TYPE_RECORD_CHANGED");
                        this.Scope.$broadcast("SAVE_CONFIGURATION");
                    }
                });
            });
        } else {
            this.messageDialogBoxService.show("Enter CA Type", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.currentSelectedRecord = angular.merge(this.domain.currentSelectedRecord, this.domain.currentSelectedRecordOriginalData);
            this.domain.clearFlags();
            this.domain.localizationService.cancelChanges();
            this.Scope.$broadcast('CANCEL_CA_TYPE_CHANGES');
        });
    }

    getNewCAType() {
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
            "caTypeClass":                     "CP",
            //caTypePk: 44,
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
            "printCaPopup":                    "F",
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
            "typeCaPopup":                     0,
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
            "useCaTypeToFactoryValue":         false,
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
            "caTypeExt":                       {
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
                "editOwnerWoReverseValue": false,
                "forceActionDueDate":      "F"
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
                this.caTypeService.getCaTypeHistList(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;
                        this.domain.savedCurrentRecordIndex = this.domain.currentRecordIndex;
                        this.domain.savedCurrentSelectedRecord = this.domain.currentSelectedRecord;
                        this.domain.savedCaTypeGridOriginalData = this.domain.caTypeGridOriginalData;
                        this.domain.savedCaTypeGridData = this.domain.caTypeGridData;
                        this.domain.savedCaTypeGridResults = this.domain.caTypeGridResults;
                        this.domain.savedCaTypeFilterValue = this.domain.caTypeFilterValue;
                        this.domain.savedIsScreenReadOnly = this.domain.isScreenReadOnly;
                        let dateModifiedData = data.caTypeHistList.map(row => {
                            this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.caTypeGridOriginalData = dateModifiedData;
                        this.domain.caTypeGridData = angular.copy(dateModifiedData);
                        this.domain.currentRecordIndex = 0;

                        this.domain.currentSelectedRecord = this.domain.caTypeGridData[0];
                        this.domain.caTypeGridResults = angular.copy(this.domain.caTypeGridData);
                        this.domain.caTypeFilterValue = "";
                        this.domain.isScreenReadOnly = true;
                        this.Scope.$broadcast('CA_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.caTypeGridOriginalData = this.domain.savedCaTypeGridOriginalData;
            this.domain.caTypeGridData = this.domain.savedCaTypeGridData;
            this.domain.caTypeGridResults = this.domain.savedCaTypeGridResults;
            this.domain.caTypeFilterValue = this.domain.savedCaTypeFilterValue;
            this.domain.isScreenReadOnly = this.domain.savedIsScreenReadOnly;
            this.Scope.$broadcast('CA_SHOW_HISTORY_CHANGED');
        }
    }

    checkShouldPreventStateChange() {
        let shouldPreventStateChange = false;
        let goingToState = super.getGoingToState();
        let relationTabList = [ 'caTypeRelApprovalGroup', 'caTypeRelCategoryCode', 'caTypeRelCauseCode', 'caTypeRelCorrectiveAction', 'caTypeRelDefectLocation', 'caTypeRelFactoryCode', 'caTypeRelProcessCode', 'caTypeRelTaskPlanTemplate', 'caTypeRelStandardText' ];
        let caTypeTabListWithoutListAndUiConfigTab = [ 'activation', 'caTypeComments', 'codeUsage', 'caPopup', 'escalation', 'integration', 'validation', 'voidRevisionReassignment' ];
        let allowedState = [ 'app.catype.activation', 'app.catype.integration', 'app.catype.codeusage', 'app.catype.capopup', 'app.catype.escalation', 'app.catype.validation', 'app.catype.voidrevisionreassignment', 'app.catype.catypecomments' ];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (caTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        } else if (this.isLanguageEdited() && (!goingToState.startsWith('app.catype.catypeuiconfig') && !allowedState.includes(goingToState))) {
            shouldPreventStateChange = true;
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
                    if (!this.domain.saveDataWarningModalActive) {
                        this.domain.saveDataWarningModalActive = true;
                        this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => this.domain.saveDataWarningModalActive = false);
                    }
                }
                doLogout = false; }
                break;
        }
        return doLogout;
    }

    validateNotificationTemplate(field) {
        if (!this.domain.currentSelectedRecord.caTypeExt[field]) {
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
            if (this.domain.currentSelectedRecord.caTypeExt[field] == item.description) {
                return;
            }
        }

        this.domain.currentSelectedRecord.caTypeExt[field] =  "";
        this.dataModified();
        this.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(() => {
                this.timeout(() => {
                    $(`#${field}`).focus();
                }, 0);
            });
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export default CaTypeController;
