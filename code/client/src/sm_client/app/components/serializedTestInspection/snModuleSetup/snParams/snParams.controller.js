// LINT_TAG F5B169779962EB00A226E390BB92A6B5AEB663F2432C69243041FC4B025BD239
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class SnParamsController extends ComponentController {
    constructor(name, dataService, snparamsdomain, snparamsservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = snparamsdomain;
        this.snparamsservice = snparamsservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.snParamsScope = $scope;
        this.$state = $state;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];
        this.validateUnAuthorizedAccess('SNfrmSnSetup482');
        var self = this;
        super.activate();
        this.timeout = $timeout;
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSnParamsRecordIndex > 0 ) {
            this.domain.currentSnParamsRecordIndex--;
            this.setRecord( this.domain.currentGridResults[this.domain.currentSnParamsRecordIndex] );
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSnParamsRecordIndex < this.domain.currentGridResults.length - 1 ) {
            this.domain.currentSnParamsRecordIndex++;
            this.setRecord( this.domain.currentGridResults[this.domain.currentSnParamsRecordIndex] );
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentSnParamsRecordIndex = 0;
            this.setRecord( this.domain.currentGridResults[this.domain.currentSnParamsRecordIndex] );
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentSnParamsRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord( this.domain.currentGridResults[this.domain.currentSnParamsRecordIndex] );
        }
    }

    checkIfUnsavedDataAvailable () {
        if ( this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#snParamsParentWarningModal" ).modal( "show" );
            return true;
        }
        return false;
    }

    setRecord ( record ) {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.resetFlags();
        this.snParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        this.parentRecordChanged();
        this.domain.selectedListRow.revisionDateString = this.dateToFrmtDateDetailed(this.domain.selectedListRow.revisionDate);
    }

    dataChanged() {
        this.domain.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.recordNotEditing = false;
        this.snParamsScope.$broadcast('RECORD_EDITABLE');
    }

    cancelEdit() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.resetFlags();
            this.domain.localizationService.cancelChanges();
            this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
            this.snParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        });
    }

    resetFlags() {
        this.domain.dataChanged = false;
        this.domain.saveDataDisable = true;
        this.domain.recordNotEditing = false;
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable && !this.isLanguageEdited();
    }

    allowPrev() {
        return this.domain.currentGridResults && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentSnParamsRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentSnParamsRecordIndex < (this.domain.currentGridResults.length - 1);
    }

    createNewRevision() {
        if (this.domain.selectedListRow && this.domain.selectedListRow.snsetupSn > 0) {
            if (this.domain.selectedListRow.isActive == 'F') {
                this.warningYesNoMessage = this.vari[0].DO_YOU_WISH_TO_REVERT;
                angular.element("#snParamsYesNoParentWarningModal").modal("show");
                this.softWarningMessageClickYes = this.dataChanged;
                this.softWarningMessageClickNo = null;
            } else {
                this.dataChanged();
                if (this.$state.current.name == "app.snparams.snparamshistlist") {
                    this.$state.go( "app.snparams.snparamsvalidation");
                }
            }
        } else {
            this.domain.selectedListRow = {
                "snsetupSn":                    0,
                "snValidate":                   "V",
                "pnValidate":                   "O",
                "woValidate":                   "O",
                "defectValidate":               "O",
                "cnfgUSnValidate":              "V",
                "cnfgLSnValidate":              "V",
                "componentValidate":            "O",
                "supplierValidate":             "O",
                "custSnValidate":               "V",
                "snPrefix":                     null,
                "snUniqueOrSnPn":               "P",
                "csnUniqOrSnPn":                "P",
                "dfltWaveOpCode":               "WAVE",
                "dfltLabelOpCode":              "ASSIGN",
                "dfltStockOpCode":              "STOCK",
                "dfltScrapOpCode":              "SCRAP",
                "dfltReAsgnOpcde":              "REASSIGN",
                "skipDefectNoPF":               "T",
                "usingNcTrace":                 "T",
                "updtNxtRtedOpcd":              "T",
                "updtQueTimeHrs":               "T",
                "updtWoStatus":                 "T",
                "reqCnfmDfctInfo":              "T",
                "snGtrThanWoQty":               "P",
                "firstShiftStart":              null,
                "firstShiftEnd":                null,
                "secondShiftStart":             null,
                "secondShiftEnd":               null,
                "thirdShiftStart":              null,
                "thirdShiftEnd":                null,
                "snEnterOrSnAss":               null,
                "employeeValidate":             "O",
                "licensedUsers":                null,
                "operationValidate":            "O",
                "allowDupLl":                   "F",
                "setRetstReinspct":             "T",
                "alwRetstReinspct":             "T",
                "dfltEssOpCode":                "ESS",
                "checkPartRev":                 "F",
                "dfltUnAsgnOpcde":              "UNASSIGN",
                "useSnFromRi":                  "T",
                "lockPartRev":                  "F",
                "revFromBomRecv":               "R",
                "lockUlConfgCmnt":              "F",
                "substPartRev":                 "N/A",
                "usingSpecInstructions":        "T",
                "invokeTraceControl":           "P",
                "invokeTraceControlDevice":     "T",
                "clearAllTiFields":             "F",
                "attachmentGrp":                0,
                "receiverValidate":             "O",
                "dateCodeValidate":             "O",
                "lotCodeValidate":              "O",
                "substPartNumber":              "N/A",
                "useOperationToDefectRel":      "F",
                "workCenterValidate":           "O",
                "allowDateCodeEntry":           "T",
                "disableCompDetails":           "F",
                "suppressNonTraceItems":        "T",
                "incrementBomRevisionTrace":    "F",
                "updateBomFromItemMaster":      "T",
                "validateConfigAfterChange":    "F",
                "allowCommentWithZeroDefect":   "T",
                "promptTestInspPrint":          "F",
                "heatCodeValidate":             "O",
                "traceCodeValidate":            "O",
                "activateTraceItemConfig":      "F",
                "allowMultipleTiEntry":         "F",
                "enableConfigUpdate":           "T",
                "useEffDateToCreateConfig":     "F",
                "woConfigEffDate":              null,
                "useRefdesigCompFromBom":       "F",
                "lowerWorkOrderValidate":       "O",
                "defaultAllowRevDiffValue":     "F",
                "substWorkOrder":               "N/A",
                "moveOpcodeAfterPart":          "T",
                "updateOpcodeInConfigChain":    "T",
                "filterOpcodeFindForm":         "F",
                "updateConfigFromBom":          "D",
                "autoCreateConfiguration":      "T",
                "allowPhantomSnAssign":         "F",
                "defaultOpcodeConfig":          "ASBLT",
                "activateRevDiffCheck":         "T",
                "ignoreTraceByUid":             "T",
                "validateLowerLevelComplete":   "P",
                "enableLowerQaConfirm":         "F",
                "useAllRevsWhenUsingBom":       "T",
                "useDevHistRecsOnly":           "T",
                "gageValidate":                 "O",
                "toolNumbersEntered":           "M",
                "requireGotoUsesSnpn":          "F",
                "removeFailChainChildRecs":     "F",
                "lockOpcodeOnFailChain":        "F",
                "warnIfRetestInsp":             "T",
                "lowerRevFromBomRecv":          "T",
                "forceCompDetailsByDefect":     "F",
                "componentSnValidate":          "O",
                "componentHeatValidate":        "O",
                "componentDateValidate":        "O",
                "componentLotValidate":         "O",
                "componentTraceValidate":       "O",
                "componentRefDesigValidate":    "O",
                "validatePhantomNextAssembly":  "O",
                "deviceApprSkillLevel":         null,
                "showAllNcViewConfig":          "T",
                "allowDevApprOpenNc":           "M",
                "allowSuppressExtParts":        "T",
                "showItemMasterPartRev":        "F",
                "showInspectionPartRev":        "T",
                "showWoInfoOnInspection":       "F",
                "useAltOpDeviceApproval":       "F",
                "contractValidate":             "O",
                "lockContractFld":              "F",
                "projectValidate":              "O",
                "lockProjectFld":               "F",
                "requireStepOrder":             "F",
                "requireStepOrderSub":          "F",
                "turnOffPartRevSpecInst":       "F",
                "substPartRevSpecInst":         "N/A",
                "alwDvaprSerialAccept":         "F",
                "showAllNonUniqTraceByRi":      "F",
                "pvtDvaprSerialNoAcptRidis":    "F",
                "showAllNonUniqTraceByIp":      "F",
                "pvtDvaprSerialNoAcptIpdis":    "F",
                "showSerialSntestInspFail":     "F",
                "evlNonroutSpcFailAsExcept":    "F",
                "prvntDevApprIncompWoRoute":    null,
                "evalLlLotCodeAsWo":            null,
                "isActive":                     "T",
                "commentsMtsn":                 0,
                "commentsText":                 null,
                "isCommentRevised":             null,
                "rnmbrValidate":                "M",
                "shelfLifeWipExpireValidate":   "O",
                "shelfLifeExpireValidate":      "O",
                "inventoryItemNumberValidate":  "O",
                "enableLowerTraceConfEmail":    "F",
                "notifyTemplate":               null,
                "businessUnit":                 this.userData.businessUnit,
                "includeWoTravelerInGenealogy": "F"
            };
            this.dataChanged();
            if (this.$state.current.name == "app.snparams.snparamshistlist") {
                this.$state.go( "app.snparams.snparamsvalidation");
            }
        }
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveWarningPrompt());
        }
    }

    saveWarningPrompt() {
        if (this.domain.selectedListRow ) {
            if (this.domain.selectedListRow.snsetupSn > 0) {
                this.warningYesNoMessage = this.getVariMessage("DO_YOU_WISH_TO_UPDATE_SNSETUP");
                this.timeout(() => {
                    angular.element("#snParamsYesNoParentWarningModal").modal("show");
                }, 0);
                this.softWarningMessageClickYes = this.saveDataToDb;
                this.softWarningMessageClickNo = null;
            } else if (this.domain.selectedListRow.snsetupSn == 0) {
                this.saveDataToDb();
            }
        } else {
            this.warningMessage = this.vari[0].PLEASER_SELECT_A_RECORD_BEFORE_SAVING;
            angular.element("#snParamsParentWarningModal").modal("show");
        }
    }

    saveDataToDb() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.selectedListRow && this.domain.selectedListRow.businessUnit) {
                this.domain.selectedListRow.commentsText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.commentsText);
                let params = {
                    "snSetupRecord":   this.domain.selectedListRow,
                    "uiConfigChanges": this.domain.isFromUIConfig ? "T" : "F",
                    "businessUnit":    this.domain.selectedListRow.businessUnit
                };
                this.dataService.updateSnSetup(params).then(data =>{
                    if (data.data.message) {
                        this.warningMessage = this.getVariMessage(data.data.message);
                        angular.element("#snParamsParentWarningModal").modal("show");
                    } else {
                        if (data.data.snSetupRecord) {
                            this.resetFlags();
                            this.domain.selectedListRow.isActive = "F";
                            if (this.domain.snParamsGridData.length > 0) {
                                let snList = this.domain.snParamsGridData.map(ele => ele.snsetupSn);
                                let index = snList.indexOf(Math.max(...snList));
                                if (index > -1) {
                                    this.domain.snParamsGridData[index].isActive = "F";
                                }
                            }
                            // data.data.snSetupRecord.isActive = "T";
                            // this.domain.currentSnParamsRecordIndex = 0;
                            // this.domain.selectedListRow = {};
                            // this.domain.selectedListRow = data.data.snSetupRecord;
                            // this.domain.selectedListRow.revisionDateString = this.dateToFrmtDateDetailed(this.domain.selectedListRow.revisionDate);
                            // this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
                            // this.domain.snParamsGridData.splice(0, 0, this.domain.selectedListRow);
                            // this.$state.go( this.$state.current.name, {},  { "reload": this.$state.current.name } );
                        }
                        data.data.snSetupRecord.isActive = "T";
                        this.domain.currentSnParamsRecordIndex = 0;
                        this.domain.selectedListRow = data.data.snSetupRecord;
                        this.snParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', true);
                        this.domain.selectedListRow.revisionDateString = this.dateToFrmtDateDetailed(this.domain.selectedListRow.revisionDate);
                        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
                        this.domain.snParamsGridData.splice(0, 0, this.domain.selectedListRow);
                        this.$state.go( this.$state.current.name, {},  { "reload": this.$state.current.name } );
                    }
                });
            }
        });
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }
}
export default SnParamsController;
