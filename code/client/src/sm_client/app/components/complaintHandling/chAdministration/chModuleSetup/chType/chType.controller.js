// LINT_TAG 4D7E8913259BAEA255C2680DF1CFB4462BE923761828769A17418E0C64B613E7
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../attachmentBar/attachmentBar';

class ChTypeController extends ComponentController {
    constructor(name, chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = chTypeDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.chTypeService = chTypeService;
        this.domain.allAttachmentBarSettings = [];
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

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

        if (!this.$state.previousState.name.includes("app.chtype")) {
            this.domain.clear();
        }

        this.setAccess();
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
        this.Scope.$broadcast('CH_TYPE_RECORD_CHANGED');
        this.Scope.$broadcast('CH_TYPE_RECORD_CHANGED_CHILD');
    }

    setAccess() {
        if (this.userData.menuAccessMap.CHfrmChType506 && this.userData.menuAccessMap.CHfrmChType506.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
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
    }

    disableNext() {
        return this.domain.recordEdited || this.domain.relationDataEdited || !this.domain.chTypeGridData.length || this.domain.currentRecordIndex == this.domain.chTypeGridData.length - 1;
    }

    disablePrev() {
        return this.domain.recordEdited || this.domain.relationDataEdited || !this.domain.chTypeGridData.length || !this.domain.currentRecordIndex;
    }

    disableAdd() {
        return this.domain.recordEdited || this.domain.relationDataEdited || !(this.userData.menuAccessMap.CHfrmChType506 && this.userData.menuAccessMap.CHfrmChType506.accessType == 'E') || this.domain.showHistory;
    }

    disableDelete() {
        return this.domain.recordEdited || this.domain.relationDataEdited || this.domain.isScreenReadOnly || this.domain.showHistory;
    }

    disableSaveOrCancel() {
        return !this.domain.recordEdited || this.domain.isScreenReadOnly || this.domain.showHistory;
    }

    prevRecord() {
        if (this.domain.chTypeGridResults && this.domain.chTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.chTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.chTypeGridResults && this.domain.chTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.chTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.chTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.chTypeGridResults && this.domain.chTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.chTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.chTypeGridResults && this.domain.chTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.chTypeGridResults.length - 1;
            this.setRecord(this.domain.chTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    createNewChType() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord = this.getNewCHType();
        this.domain.convertDataForUi(this.domain.currentSelectedRecord);
        this.$state.go('app.chtype.chactivation');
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
            "chType":       this.domain.currentSelectedRecord,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.chTypeService.deleteChType(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.chTypeGridData.length > 0) {
            let index = this.domain.chTypeGridData.findIndex(item => item.chType === this.domain.currentSelectedRecord.chType);
            if (index != -1) {
                this.domain.chTypeGridData.splice(index, 1);
                index = this.domain.chTypeGridOriginalData.findIndex(item => item.chType === this.domain.currentSelectedRecord.chType);
                this.domain.chTypeGridOriginalData.splice(index, 1);
                index = this.domain.chTypeGridResults.findIndex(item => item.chType === this.domain.currentSelectedRecord.chType);
                this.domain.chTypeGridResults.splice(index, 1);
                this.domain.createMapSource();
                if (this.domain.chTypeGridResults.length > 0) {
                    if (this.domain.chTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.chTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(this.domain.recordEdited);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (this.domain.recordEdited) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveChanges());
        }
    }

    saveChanges() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.convertDataForServer(this.domain.currentSelectedRecord);
            let params = {
                "chType":         this.domain.currentSelectedRecord,
                "businessUnit":   this.userData.businessUnit,
                "memoText":       this.domain.currentSelectedRecord.memoText,
                "memoTextEdited": this.domain.memoTextEdited,
            };
            if (params.chType.chType && params.chType.chType != '') {
                if ((!params.chType.dfltApprGrpWe && params.chType.dfltApprGrpWeCc) ||
                (!params.chType.dfltApprGrpWca && params.chType.dfltApprGrpWcaCc) ||
                (!params.chType.dfltApprGrpWcl && params.chType.dfltApprGrpWclCc)) {
                    let warningMessage = this.getVariMessage('CANNOT_ENTER_A_C_EMAIL_RECIPIENT_FOR_AUTO_ASSIGNING_WITHOUT_ALSO_HAVING_A_PRIMARY_ASSIGNEE');
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.saveUpdateChType(params);
                }
            } else {
                this.messageDialogBoxService.show("Enter CH Type", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    saveUpdateChType(params) {
        this.chTypeService.saveUpdateChType(params).then(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                if (data.message == "CH_HISTORY_RECORD_ACTIVATION_CONFIRMATION") {
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            let paramsToReactivate = {
                                "chType":         this.domain.currentSelectedRecord,
                                "businessUnit":   this.domain.currentSelectedRecord.businessUnit,
                                "histReactivate": true
                            };
                            this.saveUpdateChType(paramsToReactivate);
                        } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            let paramsToReactivate = {
                                "chType":                  this.domain.currentSelectedRecord,
                                "businessUnit":            this.domain.currentSelectedRecord.businessUnit,
                                "histReactivate":          true,
                                "useDefaultForReactivate": true
                            };
                            this.saveUpdateChType(paramsToReactivate);
                        }
                    });
                } else {
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.domain.currentSelectedRecordOriginalData = data.chType;
                this.domain.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                this.domain.updateChTypeGridData();
                this.domain.clearFlags();
                this.domain.setCustomerTypeDetails();
                this.Scope.$broadcast("CH_TYPE_RECORD_CHANGED");
                this.Scope.$broadcast("SAVE_CONFIGURATION");
            }
        });
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
            this.domain.clearFlags();
            this.domain.localizationService.cancelChanges();
            this.Scope.$broadcast('CANCEL_CH_TYPE_CHANGES');
        });
    }

    getNewCHType() {
        return {
            "activateParallelEmails":     "F",
            "activateWa":                 "F",
            "activateWc":                 "F",
            "activateWca":                "F",
            "activateWcl":                "F",
            "activateWe":                 "F",
            "allowPopupPrinting":         "T",
            "allowPortalViewWoCause":     "F",
            "alwEditWoRevPopup":          "F",
            "alwRvrsFromCls":             "F",
            "alwVdFromCls":               "T",
            "alwVdFromNew":               "T",
            "alwVdFromWa":                "T",
            "alwVdFromWc":                "T",
            "alwVdFromWca":               "T",
            "alwVdFromWcl":               "T",
            "alwVdFromWe":                "T",
            "attachmentGrp":              0,
            "autoAssignAuthorWa":         "F",
            "autoAssignAuthorWc":         "F",
            "autoAssignAuthorWca":        "F",
            "autoAssignAuthorWcl":        "F",
            "autoAssignAuthorWe":         "F",
            "businessUnit":               this.userData.businessUnit,
            "chShowCaDesc":               "F",
            "chShowCcDesc":               "F",
            "chType":                     null,
            "chTypePk":                   null,
            "chTypeKey":                  null,
            "combineWpWcTabs":            "F",
            "commentsMtsn":               0,
            "complaintValidate":          "O",
            "contractValidate":           "O",
            "customerQarNumValidate":     "O",
            "customerTypeValidate":       "O",
            "customerValidate":           "O",
            "deviceRelValidate":          "O",
            "deviceRelValidate2":         "O",
            "deviceRelValidate3":         "O",
            "deviceSiteLocValidate":      "O",
            "deviceTypeValidate":         "O",
            "dfltApprGrpWc":              null,
            "dfltApprGrpWcCc":            null,
            "dfltApprGrpWca":             null,
            "dfltApprGrpWcaCc":           null,
            "dfltApprGrpWcl":             null,
            "dfltApprGrpWclCc":           null,
            "dfltApprGrpWe":              null,
            "dfltApprGrpWeCc":            null,
            "dfltChLotQty":               null,
            "dfltChQtyCh":                null,
            "dfltCustomerType":           null,
            "dfltDeviceSiteLoc":          null,
            "dfltDeviceType":             null,
            "dfltEventLocation":          null,
            "dfltLotNumber":              null,
            "dfltManufactureSite":        null,
            "dfltProductModelNum":        null,
            "dfltSourceCode":             null,
            "elapsedTimeIndValidate":     "O",
            "environmentCodeValidate":    "O",
            "escNotifyNew":               null,
            "escNotifyWa":                null,
            "escNotifyWc":                null,
            "escNotifyWca":               null,
            "escNotifyWcl":               null,
            "escNotifyWe":                null,
            "escOverdueNew":              null,
            "escOverdueWa":               null,
            "escOverdueWc":               null,
            "escOverdueWca":              null,
            "escOverdueWcl":              null,
            "escOverdueWe":               null,
            "eventLocationValidate":      "O",
            "fillCaWca":                  "F",
            "fillCcWca":                  "F",
            "forceChSummary":             "F",
            "forceCostWorkType":          "F",
            "forceLotQty":                "F",
            "forceReassignComment":       "F",
            "forceReverseComment":        "F",
            "frcCmpltCaPop":              "F",
            "frcCmpltClsPop":             "F",
            "frcCmpltCompPop":            "F",
            "frcCmpltEvalPop":            "F",
            "frcCmpltIdentPop":           "F",
            "frcDsplyCaPop":              "F",
            "frcDsplyClsPop":             "F",
            "frcDsplyCompPop":            "F",
            "frcDsplyEvalPop":            "F",
            "frcDsplyIdentPop":           "F",
            "institutionValidate":        "O",
            "invoiceDocNumValidate":      "O",
            "locationValidate":           "O",
            "lockWorkSupervisorFld":      "F",
            "lotCodeValidate":            "O",
            "lotNumberValidate":          "O",
            "manPartNumValidate":         "O",
            "manSiteValidate":            "O",
            "modelNumberValidate":        "O",
            "ncType":                     null,
            "otherValidate":              "O",
            "patientRelValidate":         "O",
            "patientRelValidate2":        "O",
            "patientRelValidate3":        "O",
            "pnValidate":                 "O",
            "printCaPop":                 "F",
            "printClsPop":                "F",
            "printCompPop":               "F",
            "printEvalPop":               "F",
            "printIdentPop":              "F",
            "productGroupValidate":       "O",
            "productSubGroupValidate":    "O",
            "programValidate":            "O",
            "projectValidate":            "O",
            "pventClsWOpnCa":             "F",
            "pventClsWOpnNc":             "F",
            "quantityShippedValidate":    "O",
            "reasCmntPrmpt":              "F",
            "reqComplaintQuantity":       "F",
            "reqCustQarNumber":           "F",
            "reqCustomerNotified":        "F",
            "reqDefectCode":              "F",
            "reqDeviceType":              "F",
            "reqEventDescription":        "N",
            "reqInstitution":             "F",
            "reqLotCode":                 "F",
            "reqModelNumber":             "F",
            "reqNcIfValid":               "F",
            "reqRmaNumber":               "F",
            "reqValue":                   "F",
            "resetEscIfReassign":         "T",
            "restrictCls":                "F",
            "rmaNumberValidate":          "O",
            "rstatus":                    "A",
            "rvrsCmntPrmpt":              "F",
            "salesOrderLineitemValidate": "O",
            "salesOrderNumValidate":      "O",
            "sourceValidate":             "O",
            "supplierPartValidate":       "O",
            "typeAdmin":                  null,
            "typeCaPopup":                0,
            "typeClsPopup":               0,
            "typeCompPopup":              0,
            "typeDesc":                   null,
            "typeEvalPopup":              0,
            "typeIdentPopup":             0,
            "typeOrder":                  null,
            "typeSpecTitle":              null,
            "useCauseToTypeRel":          "F",
            "useComplaintToTypeRel":      "F",
            "useCustomerToPartRel":       "F",
            "useDeviceToTypeRel":         "F",
            "useSourceToTypeRel":         "F",
            "useTypeToCaTypeRel":         "F",
            "useTypeToProdGrpRel":        "F",
            "useTypeToProdSubgrpRel":     "F",
            "useTypeToProgramRel":        "F",
            "usingCaTrace":               "F",
            "usingNcTrace":               "F",
            "validateFracasIdentifier":   "O",
            "valueValidate":              "O",
            "woValidate":                 "O",
            "workSupervisorValidate":     "O",
            "chTypeExt":                  {
                "useEmailForCh":        'T',
                "notiTempltWarnUser":   'Default CH Escalation Template',
                "notiTempltEscalation": 'Default CH Escalation Template',
                "notiTempltReassigned": 'Default CH Notification Template',
            }
        };
    }

    toggleHistory () {
        if (!this.domain.showHistory) {
            if (this.domain.currentSelectedRecord) {
                let params = {
                    "chType":       this.domain.currentSelectedRecord.chType,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.chTypeService.getChTypeHistory(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;
                        this.domain.savedCurrentRecordIndex = this.domain.currentRecordIndex;
                        this.domain.savedCurrentSelectedRecord = this.domain.currentSelectedRecord;
                        this.domain.savedChTypeGridOriginalData = this.domain.chTypeGridOriginalData;
                        this.domain.savedChTypeGridData = this.domain.chTypeGridData;
                        this.domain.savedChTypeGridResults = this.domain.chTypeGridResults;
                        this.domain.savedChTypeFilterValue = this.domain.chTypeFilterValue;
                        this.domain.savedIsScreenReadOnly = this.domain.isScreenReadOnly;
                        let dateModifiedData = data.chTypeList.map(row => {
                            this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.chTypeGridOriginalData = dateModifiedData;
                        this.domain.chTypeGridData = angular.copy(dateModifiedData);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.chTypeGridData[0];
                        this.domain.chTypeGridResults = angular.copy(this.domain.chTypeGridData);
                        this.domain.chTypeFilterValue = "";
                        this.domain.isScreenReadOnly = true;
                        this.Scope.$broadcast('CH_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.chTypeGridOriginalData = this.domain.savedChTypeGridOriginalData;
            this.domain.chTypeGridData = this.domain.savedChTypeGridData;
            this.domain.chTypeGridResults = this.domain.savedChTypeGridResults;
            this.domain.chTypeFilterValue = this.domain.savedChTypeFilterValue;
            this.domain.isScreenReadOnly = this.domain.savedIsScreenReadOnly;
            this.Scope.$broadcast('CH_SHOW_HISTORY_CHANGED');
        }
    }

    checkShouldPreventStateChange() {
        let shouldPreventStateChange = false;
        let goingToState = super.getGoingToState();
        let relationTabList = [ 'chTypeRelApprovalGroup', 'chTypeRelCaType', 'chTypeRelCauseCode', 'chTypeRelComplaintCode', 'chTypeRelProcessReportType',
            'chTypeRelProductGroup', 'chTypeRelProductSubGroup', 'chTypeRelProgramCode', 'chTypeRelSourceCode' ];
        let chTypeTabListWithoutListAndUiConfigTab = [ 'chActivation', 'chForceCodeUsage', 'chGeneralCodeUsage', 'chDefaults',
            'chEscalation', 'chIntegration', 'chTypeComments', 'chVoidRevisionReassignment' ];
        let allowedState = [ 'app.chtype.chactivation', 'app.chtype.chcodeusage.chforcecodeusage',
            'app.chtype.chcodeusage.chgeneralcodeusage', 'app.chtype.chdefaults', 'app.chtype.chescalation',
            'app.chtype.chintegration', 'app.chtype.chtypecomments', 'app.chtype.chvoidrevisionreassignment' ];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (chTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        } else if (this.isLanguageEdited() && (!goingToState.startsWith('app.chtype.chtypeuiconfig') && !allowedState.includes(goingToState))) {
            shouldPreventStateChange = true;
        }
        return shouldPreventStateChange;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                {
                    super.cleanup();
                    $log.info( "goingtostate=", super.getGoingToState() );
                    let shouldPreventStateChange = this.checkShouldPreventStateChange();
                    this.goingToStateParam = super.getGoingToStateParams();
                    if (shouldPreventStateChange) {
                        event.preventDefault();
                        if (!this.domain.saveDataWarningModalActive) {
                            this.domain.saveDataWarningModalActive = true;
                            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                                .then(() => this.domain.saveDataWarningModalActive = false);
                        }
                    } else {
                        let stateGoingTo = super.getGoingToState();
                        if (!this.hasSavedAttachmentBars) {
                            event.preventDefault();
                            saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                                this.hasSavedAttachmentBars = true;
                                this.$state.go(stateGoingTo, this.goingToStateParam);
                            });
                        }
                    }
                    doLogout = false;
                }
                break;
            default: {
                break;
            }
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

export default ChTypeController;
