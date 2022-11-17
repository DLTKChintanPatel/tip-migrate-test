// LINT_TAG 7DF36945260511532008E5DF31B18F016263D7697E7132A8BD7994FC8AB8A758
'use strict';

import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class RskTypeController extends ComponentController {
    constructor(name, rskTypeService, dataService, $state,
        rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.scope = $scope;
        this.domain = rskTypeDomain;
        this.dataService = dataService;
        this.rskTypeService = rskTypeService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        if (this.domain.queryBusinessUnit && this.domain.queryBusinessUnit != this.userData.businessUnit) {
            this.domain.clear();
        }
        this.timeout = $timeout;
        this.useHistory = null;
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
        this.setAccess();
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
        this.scope.$broadcast('RSK_TYPE_RECORD_CHANGED');
    }

    isFieldReadOnly() {
        this.domain.isFieldReadOnly = this.domain.isScreenReadOnly
        || !this.domain.currentSelectedRecord
        || (this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
    }

    setAccess() {
        if (this.userData.menuAccessMap.RSKfrmRskType1124 && this.userData.menuAccessMap.RSKfrmRskType1124.accessType == 'E') {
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
        this.isFieldReadOnly();
    }

    dataModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    enablePrevRecord() {
        return this.domain.currentRecordIndex == 0 || this.domain.gridDataResults.length == 0;
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    enableNextRecord() {
        return this.domain.currentRecordIndex == this.domain.gridDataResults.length - 1 || this.domain.gridDataResults.length == 0;
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    createNewRskType() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        this.domain.currentSelectedRecord = this.getNewRskType();
        this.$state.go('app.rsktype.rsktypeactivation');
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
        this.rskTypeService.deleteRskType(params).then(data => {
            if (data.message == 'NON_CLS_NON_VD_RSK_RECORDS_BELONG_TO_RSK_TYPE') {
                this.messageDialogBoxService.show(this.getVariMessage('NON_CLS_NON_VD_RSK_RECORDS_BELONG_TO_RSK_TYPE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.deleteSelectedRecord(true);
                    }
                });
            } else if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
                this.isFieldReadOnly();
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
                index = this.domain.gridDataResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.gridDataResults.splice(index, 1);
                if (this.domain.gridDataResults.length > 0) {
                    if (this.domain.gridDataResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.domain.currentSelectedRecord = this.domain.gridDataResults[this.domain.currentRecordIndex];
                    this.scope.$broadcast('RSK_TYPE_RECORD_DELETED');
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
        this.convertDataForServer(this.domain.currentSelectedRecord);
        this.domain.currentSelectedRecord.nextRunDate = this.dateToFrmtDateDetailed(this.domain.currentSelectedRecord.nextRunDate);
        let params = {
            "rskType":           this.domain.currentSelectedRecord,
            "isNew":             this.domain.newRecord,
            "isCommentsUpdated": this.domain.isCommentsUpdated,
            "comments":          this.domain.comments,
            "useHistory":        this.useHistory
        };
        if (this.validateRskType(params)) {
            this.rskTypeService.saveOrUpdateRskType(params).then(data => {
                if (data.message == 'RSK_TYPE_ALREADY_EXISTS_IN_HISTORY') {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then( response => {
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
                    this.useHistory = null;
                } else {
                    this.useHistory = null;
                    this.domain.currentSelectedRecordOriginalData = data.rskType;
                    this.prepareDataForUi(this.domain.currentSelectedRecordOriginalData);
                    this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                    this.updateRskTypeGridData();
                    this.domain.clearFlags();
                    this.scope.$broadcast("RSK_TYPE_RECORD_CHANGED", true);
                }
            });
        }
    }

    updateRskTypeGridData() {
        if (!this.domain.newRecord) {
            if (this.domain.rskTypeGridOriginalData && this.domain.rskTypeGridOriginalData.length > 0) {
                let rowIndex = this.domain.rskTypeGridOriginalData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.rskTypeGridOriginalData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
            if (this.domain.rskTypeGridData && this.domain.rskTypeGridData.length > 0) {
                let rowIndex = this.domain.rskTypeGridData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.rskTypeGridData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                    this.domain.createMapSource();
                }
            }
            if (this.domain.gridDataResults && this.domain.gridDataResults.length > 0) {
                let rowIndex = this.domain.gridDataResults.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.gridDataResults[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.domain.rskTypeGridOriginalData.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.rskTypeGridData.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.gridDataResults.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.createMapSource();
        }
        if (this.domain.gridDataResults.length > 0 && this.domain.currentSelectedRecord) {
            this.domain.currentRecordIndex = this.domain.gridDataResults.findIndex((rskType) => {
                return rskType.businessUnit == this.domain.currentSelectedRecord.businessUnit
                        && rskType.type == this.domain.currentSelectedRecord.type;
            });
        }
    }

    convertDataForUi(item) {
        this.domain.dataToConvert.forEach(x => item[x] = item[x] == "T");
    }

    convertDataForServer(item) {
        this.domain.dataToConvert.forEach(x => item[x] = (item[x] == 'T' || item[x] == true) ? "T" : "F");
    }

    cancelChanges() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.domain.clearFlags();
        this.domain.localizationService.cancelChanges();
        this.scope.$broadcast("CANCEL_RSK_TYPE_CHANGES");
    }

    toggleHistory() {
        if (!this.domain.showHistory) {
            if (this.domain.currentSelectedRecord) {
                let params = {
                    "type":         this.domain.currentSelectedRecord.type,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.rskTypeService.getRskTypeHistList(params).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;
                        this.domain.savedCurrentRecordIndex = this.domain.currentRecordIndex;
                        this.domain.savedCurrentSelectedRecord = this.domain.currentSelectedRecord;
                        this.domain.savedRskTypeGridOriginalData = this.domain.rskTypeGridOriginalData;
                        this.domain.savedRskTypeGridData = this.domain.rskTypeGridData;
                        this.domain.savedgridDataResults = this.domain.gridDataResults;
                        this.domain.savedIsScreenReadOnly = this.domain.isScreenReadOnly;
                        let dateModifiedData = data.rskTypeHistList.map(row => {
                            this.prepareDataForUi(row);
                            return row;
                        });
                        this.domain.rskTypeGridOriginalData = dateModifiedData;
                        this.domain.rskTypeGridData = angular.copy(dateModifiedData);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.rskTypeGridData[0];
                        this.domain.gridDataResults = angular.copy(this.domain.rskTypeGridData);
                        this.domain.isScreenReadOnly = true;
                        this.scope.$broadcast('RSK_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.rskTypeGridOriginalData = this.domain.savedRskTypeGridOriginalData;
            this.domain.rskTypeGridData = this.domain.savedRskTypeGridData;
            this.domain.gridDataResults = this.domain.savedgridDataResults;
            this.domain.isScreenReadOnly = this.domain.savedIsScreenReadOnly;
            this.scope.$broadcast('RSK_SHOW_HISTORY_CHANGED');
        }
    }

    getNewRskType() {
        return {
            "type":                        "",
            "typeRev":                     0,
            "typeDesc":                    null,
            "typeOrder":                   null,
            "autoAssignAuthorWa":          false,
            "autoAssignAuthorWcl":         false,
            "approveAssignmnt":            null,
            "waitClsAssignmnt":            null,
            "alwVdFromNew":                true,
            "alwVdFromWp":                 true,
            "alwVdFromWa":                 true,
            "alwVdFromWcl":                true,
            "alwVdFromCls":                true,
            "alwVdFromWfl":                true,
            "restrictTaskCompletion":      true,
            "editTaskPlanDateComplete":    false,
            "activateParallelEmails":      false,
            "restrictCls":                 false,
            "alwRvrsFromCls":              false,
            "rvrsCmntPrmpt":               false,
            "forceReverseComment":         false,
            "reasCmntPrmpt":               false,
            "forceReassignComment":        false,
            "resetEscIfReassign":          true,
            "limitReassignToAuthor":       false,
            "sendTaskEmailApproved":       true,
            "notifiTempltReassigned":      'Default RSK Reassignment Template',
            "notifiTempltWarnUser":        'Default RSK Warn User Template',
            "notifiTempltEscalation":      'Default RSK Escalation Template',
            "notifiTempltTaskCompleted":   'Default RSK Task Plan Template',
            "escNotifyNew":                null,
            "escOverdueNew":               null,
            "escNotifyWp":                 null,
            "escOverdueWp":                null,
            "escNotifyWa":                 null,
            "escOverdueWa":                null,
            "escNotifyWcl":                null,
            "escOverdueWcl":               null,
            "reqTaskActionDueDate":        'T',
            "sendTaskEmailAssigned":       'T',
            "sendTaskEmailPrior":          'T',
            "commentsMtsn":                0,
            "attachmentGrp":               0,
            "forceRskSummary":             false,
            "lockSupplierFld":             false,
            "lockPnFld":                   false,
            "lockContractFld":             false,
            "lockProjectFld":              false,
            "lockPoFld":                   false,
            "lockPlannerFld":              false,
            "lockProgramFld":              false,
            "lockCustomerNumber":          false,
            "lockPoLineFld":               false,
            "lockSiteCode":                false,
            "lockBuyerFld":                false,
            "poNumberValidate":            'O',
            "snValidate":                  'O',
            "pnValidate":                  'O',
            "contractValidate":            'O',
            "projectValidate":             'O',
            "customerNumberValidate":      'O',
            "programValidate":             'O',
            "ownerValidate":               'O',
            "businessUnit":                this.userData.businessUnit,
            "useEmailForRsk":              'T',
            "useRskToStdText":             false,
            "nextRunDate":                 null,
            "allowRskInSrRpt":             false,
            "calcRespWWrkday":             false,
            "appliesToSr":                 false,
            "lockPriorityFld":             false,
            "useRskToCc":                  false,
            "useRskToCa":                  false,
            "editOwnerWoReverse":          false,
            "frcDsplyRskPop":              false,
            "frcCmpltRskPop":              false,
            "rskShowRskDesc":              false,
            "rskShowCcDesc":               false,
            "frcDsplyDisPop":              false,
            "frcCmpltDisPop":              false,
            "frcDsplyFlwPop":              false,
            "typeIdnPopup":                0,
            "frcDsplyIdnPop":              "F",
            "frcCmpltIdnPop":              "F",
            "printRskPopup":               "F",
            "printDisPopup":               "F",
            "printFlwPopup":               "F",
            "printIdnPopup":               "F",
            "alwIdentEdit":                false,
            "lockRskLotQty":               false,
            "lockRskQtyInsp":              false,
            "lockRskQtyNc":                false,
            "useRskToCategory":            false,
            "autoAssignAuthorWfl":         false,
            "factryCdValidate":            false,
            "locationValidate":            false,
            "fillCcWca":                   false,
            "fillRskWca":                  false,
            "activateTaskPlanningDis":     false,
            "mustCompleteAssignTo":        false,
            "fillCatNew":                  false,
            "mustEnterRskDesc":            false,
            "wcaAssignmntCc":              false,
            "rskTypeClass":                false,
            "appliesToPs":                 false,
            "fillPcNew":                   false,
            "forceProcessDis":             null,
            "mustEnterPaDesc":             false,
            "wcValidate":                  false,
            "lockWorkCntrFld":             false,
            "lockCategoryFld":             false,
            "lockProcessFld":              false,
            "validateFracasIdentifier":    false,
            "useDateResponseReceived":     false,
            "mustEnterDiscrepancyDesc":    false,
            "typeStyle":                   false,
            "emergencyResponse":           false,
            "containment":                 false,
            "effectiveness":               false,
            "allowPopupPrinting":          false,
            "mustEnterCauseDesc":          false,
            "mustEnterContainmentText":    false,
            "allowPortalViewWoCause":      false,
            "frcCmpltFlwPop":              false,
            "priorityRatingValidate":      false,
            "forceRskDateIdentified":      false,
            "requireRsknumber":            false,
            "useRskToProcess":             false,
            "useRskTypeToFactory":         false,
            "activateFirstPass":           false,
            "lockWorkSupervisorFld":       false,
            "workSupervisorValidate":      false,
            "ignorePredecessor":           false,
            "lockDateCreated":             false,
            "reqFollowupComment":          false,
            "reqFollowupCommentTask":      false,
            "promptDateExtendedComment":   false,
            "requireDateExtendedComment":  false,
            "useRskToDefectLocation":      false,
            "forceLotQty":                 false,
            "forceInspectQty":             false,
            "forceNcQty":                  false,
            "categoryValidate":            false,
            "processValidate":             false,
            "forceCostOfQuality":          false,
            "mslLevelValidate":            false,
            "plannerValidate":             false,
            "productGroupValidate":        false,
            "productSubGroupValidate":     false,
            "manPartNumValidate":          false,
            "siteCodeValidate":            false,
            "buyerValidate":               false,
            "supplierPartValidate":        false,
            "woValidate":                  false,
            "drawingNumValidate":          false,
            "drawingRevValidate":          false,
            "enditemSnValidate":           false,
            "custRskNumberValidate":       false,
            "lotNumValidate":              false,
            "partCriticalityValidate":     false,
            "costValidate":                false,
            "quantityValidate":            false,
            "salesOrdNumValidate":         false,
            "salesOrdLineNumValidate":     false,
            "forceDateActionDue":          false,
            "defLocValidate":              false,
            "lockDefLocFld":               false,
            "activateHumanFactor":         false,
            "validateHumanFactorCategory": false,
            "lockHumanFactorCategory":     false,
            "editSupplierWoReverse":       false,
            "lockLocationFld":             false,
            "editSummaryWoReverse":        false,
            "editPartWoReverse":           false,
            "editAssocDocsWoReverse":      false,
            "editWorkOrderWoReverse":      false,
            "editFactoryWoReverse":        false,
            "editWorkCenterWoReverse":     false,
            "editFracasWoReverse":         false,
            "editDateRespRecWoReverse":    false,
            "editDateRespDueWoReverse":    false,
            "editDateExtendedWoReverse":   false,
            "editRskPriorityWoReverse":    false,
            "editAssocPartsWoReverse":     false,
            "editCustDueDateWoReverse":    false,
            "editDateSubCustWoReverse":    false,
            "editProjContWoReverse":       false,
            "editPopupWoReverseId":        false,
            "editCatOnDiscrepTab":         false,
            "editProcessOnDiscrepTab":     false,
            "editDefLocOnDiscrepTab":      false,
            "editDiscDescOnDiscrepTab":    false,
            "editPopupWoReverseDisc":      false,
            "editCauseOnCauseTab":         false,
            "editCauseDescOnCauseTab":     false,
            "editRskOnCauseTab":           false,
            "editPrevDescOnCauseTab":      false,
            "editRskDescOnCauseTab":       false,
            "editPopupWoReverseWca":       false,
            "editFlwCommOnFlwTab":         false,
            "editDateActDueOnFlwTab":      false,
            "editDateEffOnFlwTab":         false,
            "editQtyEffOnFlwTab":          false,
            "editUnitEffOnFlwTab":         false,
            "editPopupWoReverseFlw":       false,
            "custDueDateValidate":         false,
            "dateSubmitToCustValidate":    false,
            "consolidateTaskPlan":         false,
            "disableTaskPlan":             false,
            "allowTypeEditTaskPlanReq":    false,
            "useProjectToProgram":         false,
            "useRiskAssessment":           false,
            "editLocationCodeWoReverse":   false,
            "enableApprovalRelation":      false,
            "mustEnterEffectivenessText":  false,
            "calcWflDueWithDefFlwDays":    false,
            "subtierSupplierValidate":     false,
            "statusForTaskEmail":          false,
            "riskPriorityMedThres":        null,
            "riskPriorityHighThres":       null,
            "riskPriorityExtrThres":       null,
            "riskPriorityLowColor":        '#00ff00',
            "riskPriorityMedColor":        '#ffff00',
            "riskPriorityHighColor":       '#ff7f7f',
            "riskPriorityExtrColor":       '#ff0000',
            "riskPriorityLowCaReq":        'F',
            "riskPriorityMedCaReq":        'F',
            "riskPriorityHighCaReq":       'T',
            "riskPriorityExtrCaReq":       'T',
            "riskPriorityLowReEvalReq":    'F',
            "riskPriorityMedReEvalReq":    'F',
            "riskPriorityHighReEvalReq":   'F',
            "riskPriorityExtrReEvalReq":   'F',
            "riskEvalAcceptable":          null,
            "riskEvalTolerable":           null,
            "riskEvalUndesirable":         null,
            "riskEvalIntolerable":         null,
            "riskEvalRare":                null,
            "riskEvalImprobable":          null,
            "riskEvalPossible":            null,
            "riskEvalProbable":            null,
            "riskPrioritySpecRatio":       0,
            "reqAllLinkedCaCls":           false,
            "alwTaskPlanCompleteWoCa":     'N',
            "reqClsCaForTaskPlanComp":     'N',
            "transferTextForCa":           true,
            "useRskTypeToCaTypeRel":       false,
            "limitTaskPlanComplete":       'N',
            "usingCaTrace":                false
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
                "moduleType":   'RSK',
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
        let relationTabList = [ 'rskTypeRelApprovalGroup', 'rskTypeRelProcessReport', 'rskTypeRelPotentialAreasOfImpact', 'rskTypeRelCaType' ];
        let rskTypeTabListWithoutListAndUiConfigTab = [ 'rskTypeActivation', 'rskTypeComments', 'rskEscalation', 'rskTypeVoidRevisionReassignment' ];
        let allowedState = [ 'app.rsktype.rsktypeactivation', 'app.rsktype.rsktypenotifications.rsktypeescalation', 'app.rsktype.rsktypevoidrevisionreassignment', 'app.rsktype.rsktypecomments' ];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (rskTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        } else if (this.isLanguageEdited() && (!goingToState.startsWith('app.rsktype.rsktypeuiconfig') && !allowedState.includes(goingToState))) {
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
                }
                doLogout = false; }
                break;
        }
        return doLogout;
    }

    validateRskType(params) {
        if (this.isNullOrEmpty(params.rskType.type)) {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_RSK_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        let riskImpactThresFields = [ "riskPriorityMedThres", "riskPriorityHighThres", "riskPriorityExtrThres" ];
        let emptyRiskImpactThresField = null;

        riskImpactThresFields.some(field => {
            if (this.isNullOrEmptyString(emptyRiskImpactThresField)
                && this.isNullOrEmptyZeroAsNotNull(params.rskType[field])) {
                emptyRiskImpactThresField = field;
                return true;
            }
            return false;
        });

        if (!this.isNullOrEmpty(emptyRiskImpactThresField)) {
            this.messageDialogBoxService.show(this.getVariMessage("SET_NUMERIC_VALUE_FOR_RISK_IMPACT_THRESHOLD"),
                this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
                this.doFocus(emptyRiskImpactThresField);
            });
            return false;
        }

        if (params.rskType.scheduleAutomation == "A" && this.isNullOrEmpty(params.rskType.nextRunDate)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_SET_A_TIME_OF_DAY_TO_RUN"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                if (!this.$state.current.name.includes('rsktypeactivation')) {
                    this.domain.timeOfDayWarn = true;
                    this.$state.go('app.rsktype.rsktypeactivation');
                } else {
                    this.doFocus("nextRunDate");
                }
            });
            return false;
        }
        return this.validateEvaluationIndicators();
    }

    validateEvaluationIndicators() {
        let evaluationIndicatorFields =
        [
            "riskEvalAcceptable",
            "riskEvalRare",
            "riskEvalTolerable",
            "riskEvalImprobable",
            "riskEvalUndesirable",
            "riskEvalPossible",
            "riskEvalIntolerable",
            "riskEvalProbable"
        ];

        for (let index in evaluationIndicatorFields) {
            let indicator = evaluationIndicatorFields[index];
            if (this.domain.currentSelectedRecord &&
                this.isNullOrEmpty(this.domain.currentSelectedRecord[indicator])) {
                this.messageDialogBoxService
                    .show(this.getVariMessage("RISK_EVALUATION_INDICATOR_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then( (res) => {
                        this.doFocus(indicator);
                    });
                return false;
            }
        }
        return true;
    }

    prepareDataForUi(record) {
        // record.dateModified = this.dateToFrmtDateDetailed(record.dateModified);
        this.convertDataForUi(record);
        record.nextRunDate = this.frmtDateToDate(record.nextRunDate);
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export default RskTypeController;
