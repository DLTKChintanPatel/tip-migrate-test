// LINT_TAG 18EEC6A79354C90A99A0F0A2E9FC0AD01D7F79D39BD5BDF32D8D188EA0E617D4
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class CriteriaStatusController extends ComponentController {
    constructor(name, criteriaStatusService, dataService, $state, criteriaStatusDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.criteriaStatusService = criteriaStatusService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = criteriaStatusDomain;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        console.log("CriteriaStatus:", this);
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

        if (!this.$state.previousState.name.includes("app.codemaintenance.criteriastatus")) {
            this.domain.clear();
        }

        this.setAccess();
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmCriteriaStatus953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmCriteriaStatus953 && this.userData.menuAccessMap.MDfrmCriteriaStatus953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit && this.domain.currentSelectedRecord.businessUnit != 'I') {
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

    allowNext() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex < ( this.domain.originalGridDataResults.length - 1 ) ) ? true : false;
    }

    allowPrev() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.Scope.$broadcast('CRITERIA_STATUS_RECORD_CHANGED');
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

    openReactiveConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].CRITERIA_STATUS);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord('A');
                }
            });
    }

    deleteOrReactivateSelectedRecord(rStatus) {
        let params = {
            "criteriaStatus": {
                ...this.domain.currentSelectedRecord
            },
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        delete params.criteriaStatus.dateModified;

        this.criteriaStatusService.deleteOrReactivateCriteriaStatus(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message];
                warningMessage = warningMessage.replace("%1%", this.vari[0].CRITERIA_STATUS);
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
        this.Scope.$broadcast('CRITERIA_STATUS_RECORD_CHANGED');
    }

    createNewCriteriaStatus() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.Scope.$broadcast('CRITERIA_STATUS_RECORD_CHANGED');
        this.$state.go('app.codemaintenance.criteriastatus.criteriastatusformview');
    }

    cancelChanges() {
        this.clearFlags();
        this.Scope.$broadcast('CRITERIA_STATUS_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_CRITERIA_STATUS_CHANGES');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    convertDataForUI(item) {
        item.dateModified = this.dateToFrmtDateDetailed(item.dateModified);
        item.appliesToAmValue = item.appliesToAm == 'T' ? true : false;
        item.appliesToGtValue = item.appliesToGt == 'T' ? true : false;
        item.appliesToIpValue = item.appliesToIp == 'T' ? true : false;
        item.appliesToRiValue = item.appliesToRi == 'T' ? true : false;
        item.amCompleteValue = item.amComplete == 'T' ? true : false;
        item.gtCompleteValue = item.gtComplete == 'T' ? true : false;
        item.ipCompleteValue = item.ipComplete == 'T' ? true : false;
        item.riCompleteValue = item.riComplete == 'T' ? true : false;
        item.excludeCriteriaReportsAmValue = item.excludeCriteriaReportsAm == 'T' ? true : false;
        item.excludeCriteriaReportsGtValue = item.excludeCriteriaReportsGt == 'T' ? true : false;
        item.excludeCriteriaReportsIpValue = item.excludeCriteriaReportsIp == 'T' ? true : false;
        item.excludeCriteriaReportsRiValue = item.excludeCriteriaReportsRi == 'T' ? true : false;
        item.suppressCriteriaMeasureIpValue = item.suppressCriteriaMeasureIp == 'T' ? true : false;
        item.suppressCriteriaMeasureRiValue = item.suppressCriteriaMeasureRi == 'T' ? true : false;
        item.suppressCriteriaMeasureAmValue = item.suppressCriteriaMeasureAm == 'T' ? true : false;
        item.suppressCriteriaMeasureGtValue = item.suppressCriteriaMeasureGt == 'T' ? true : false;
    }

    convertDataForServer(item) {
        item.appliesToAm = item.appliesToAmValue == true ? 'T' : 'F';
        item.appliesToGt = item.appliesToGtValue == true ? 'T' : 'F';
        item.appliesToIp = item.appliesToIpValue == true ? 'T' : 'F';
        item.appliesToRi = item.appliesToRiValue == true ? 'T' : 'F';
        item.amComplete = item.amCompleteValue == true ? 'T' : 'F';
        item.gtComplete = item.gtCompleteValue == true ? 'T' : 'F';
        item.ipComplete = item.ipCompleteValue == true ? 'T' : 'F';
        item.riComplete = item.riCompleteValue == true ? 'T' : 'F';
        item.excludeCriteriaReportsAm = item.excludeCriteriaReportsAmValue == true ? 'T' : 'F';
        item.excludeCriteriaReportsGt = item.excludeCriteriaReportsGtValue == true ? 'T' : 'F';
        item.excludeCriteriaReportsIp = item.excludeCriteriaReportsIpValue == true ? 'T' : 'F';
        item.excludeCriteriaReportsRi = item.excludeCriteriaReportsRiValue == true ? 'T' : 'F';
        item.suppressCriteriaMeasureIp = item.suppressCriteriaMeasureIpValue == true ? 'T' : 'F';
        item.suppressCriteriaMeasureRi = item.suppressCriteriaMeasureRiValue == true ? 'T' : 'F';
        item.suppressCriteriaMeasureAm = item.suppressCriteriaMeasureAmValue == true ? 'T' : 'F';
        item.suppressCriteriaMeasureGt = item.suppressCriteriaMeasureGtValue == true ? 'T' : 'F';
    }

    disableReactivation() {
        return !(this.domain && this.domain.currentSelectedRecord && this.userData.menuAccessMap.MDfrmCriteriaStatus953 && this.userData.menuAccessMap.MDfrmCriteriaStatus953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit);
    }
}

export default CriteriaStatusController;
