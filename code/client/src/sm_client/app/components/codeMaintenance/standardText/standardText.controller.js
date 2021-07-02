// LINT_TAG 94027019553A6B114030C98E92B961BF31C3CC3B59FBC74213F86370B1A05AA7
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class StandardTextController extends ComponentController {
    constructor(name, standardTextService, dataService, $state, standardTextDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.standardTextService = standardTextService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = standardTextDomain;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];
        console.log("StandardText:", this);
        if (!this.vari) {
            this.initLanguage(timeout);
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

        if (!this.$state.previousState.name.includes("app.codemaintenance.standardtext")) {
            this.domain.clear();
        }

        this.setAccess();
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmStandardText953", "NOT_AUTHORIZED");
        if (this.domain && this.domain.currentSelectedRecord && this.userData.menuAccessMap.MDfrmStandardText953 && this.userData.menuAccessMap.MDfrmStandardText953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    allowNext () {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex < ( this.domain.originalGridDataResults.length - 1 ) ) ? true : false;
    }

    allowPrev () {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.Scope.$broadcast('STANDARD_TEXT_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord('I');
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].STANDARD_TEXT);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord('A');
                }
            });
    }

    deleteOrReactivateSelectedRecord(rStatus) {
        let params = {
            "standardText": {
                ...this.domain.currentSelectedRecord,
            },
            "businessUnit": this.userData.businessUnit,
            "isNew":        false
        };

        params.standardText.RStatus = rStatus;

        this.standardTextService.updateSaveStandardText(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item, this.domain.currentSelectedRecord));
        if (this.domain.originalGridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = {};
        } else if (this.domain.currentRecordIndex == this.domain.originalGridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
        this.domain.createMapSource();
        this.Scope.$broadcast('STANDARD_TEXT_RECORD_CHANGED');
    }

    createNewStandardText() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.Scope.$broadcast('STANDARD_TEXT_RECORD_CHANGED');
        this.$state.go('app.codemaintenance.standardtext.standardtextformview');
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.clearFlags();
            this.Scope.$broadcast('STANDARD_TEXT_RECORD_CHANGED');
        });
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    saveChanges() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.Scope.$broadcast('SAVE_STANDARD_TEXT_CHANGES');
        });
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    convertDataForUI(item) {
        item.dateModifiedText = this.dateToFrmtDateDetailed(item.dateModified);
        item.appliesToAmCriteriaValue = item.appliesToAmCriteria == 'T' ? true : false;
        item.appliesToAmResultValue = item.appliesToAmResult == 'T' ? true : false;
        item.appliesToChProductValue = item.appliesToChProduct == 'T' ? true : false;
        item.appliesToChComplaintValue = item.appliesToChComplaint == 'T' ? true : false;
        item.appliesToChEvalValue = item.appliesToChEval == 'T' ? true : false;
        item.appliesToChCauseValue = item.appliesToChCause == 'T' ? true : false;
        item.appliesToChCloseValue = item.appliesToChClose == 'T' ? true : false;
        item.appliesToGtCriteriaValue = item.appliesToGtCriteria == 'T' ? true : false;
        item.appliesToGtResultValue = item.appliesToGtResult == 'T' ? true : false;
        item.appliesToSnTestInspValue = item.appliesToSnTestInsp == 'T' ? true : false;
        item.appliesToIpCriteriaValue = item.appliesToIpCriteria == 'T' ? true : false;
        item.appliesToIpResultValue = item.appliesToIpResult == 'T' ? true : false;
        item.appliesToIpFaiScopeValue = item.appliesToIpFaiScope == 'T' ? true : false;
        item.appliesToRiCriteriaValue = item.appliesToRiCriteria == 'T' ? true : false;
        item.appliesToRiResultValue = item.appliesToRiResult == 'T' ? true : false;
        item.appliesToCaDiscrepancyValue = item.appliesToCaDiscrepancy == 'T' ? true : false;
        item.appliesToCaCauseValue = item.appliesToCaCause == 'T' ? true : false;
        item.appliesToCaFollowupValue = item.appliesToCaFollowup == 'T' ? true : false;
    }

    convertDataForServer(item) {
        item.appliesToAmCriteria = item.appliesToAmCriteriaValue == true ? 'T' : 'F';
        item.appliesToAmResult = item.appliesToAmResultValue == true ? 'T' : 'F';
        item.appliesToChProduct = item.appliesToChProductValue == true ? 'T' : 'F';
        item.appliesToChComplaint = item.appliesToChComplaintValue == true ? 'T' : 'F';
        item.appliesToChEval = item.appliesToChEvalValue == true ? 'T' : 'F';
        item.appliesToChCause = item.appliesToChCauseValue == true ? 'T' : 'F';
        item.appliesToChClose = item.appliesToChCloseValue == true ? 'T' : 'F';
        item.appliesToGtCriteria = item.appliesToGtCriteriaValue == true ? 'T' : 'F';
        item.appliesToGtResult = item.appliesToGtResultValue == true ? 'T' : 'F';
        item.appliesToSnTestInsp = item.appliesToSnTestInspValue == true ? 'T' : 'F';
        item.appliesToIpCriteria = item.appliesToIpCriteriaValue == true ? 'T' : 'F';
        item.appliesToIpResult = item.appliesToIpResultValue == true ? 'T' : 'F';
        item.appliesToIpFaiScope = item.appliesToIpFaiScopeValue == true ? 'T' : 'F';
        item.appliesToRiCriteria = item.appliesToRiCriteriaValue == true ? 'T' : 'F';
        item.appliesToRiResult = item.appliesToRiResultValue == true ? 'T' : 'F';
        item.appliesToCaDiscrepancy = item.appliesToCaDiscrepancyValue == true ? 'T' : 'F';
        item.appliesToCaCause = item.appliesToCaCauseValue == true ? 'T' : 'F';
        item.appliesToCaFollowup = item.appliesToCaFollowupValue == true ? 'T' : 'F';
    }

    disableReactivation() {
        return !(this.domain && this.domain.currentSelectedRecord && this.userData.menuAccessMap.MDfrmStandardText953 && this.userData.menuAccessMap.MDfrmStandardText953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit);
    }
}

export default StandardTextController;
