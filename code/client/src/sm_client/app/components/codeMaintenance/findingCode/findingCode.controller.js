// LINT_TAG 9D13AE2E4054CB66730407AFB73BDFBB6558F63B4F46D63E9149DB345EFEC0C2
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class FindingCodeController extends CodeMaintenanceController {
    constructor(name, findingCodeService, dataService, $state, findingCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, findingCodeDomain, $state, $stateParams, $q, $scope);
        this.findingCodeService = findingCodeService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = findingCodeDomain;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.$state.previousState.name.includes("app.codemaintenance.findingcode")) {
            this.domain.clear();
        }
        console.log("FindingCode:", this);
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

        this.setAccess();
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmFinding953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmFinding953 && this.userData.menuAccessMap.MDfrmFinding953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit && this.domain.currentSelectedRecord.RStatus != "I") {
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
        this.Scope.$broadcast('FINDING_CODE_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteorReactivateSelectedRecord();
                }
            });
    }

    openReactiveConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].FINDING_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteorReactivateSelectedRecord();
                }
            });
    }

    deleteorReactivateSelectedRecord() {
        let params = {
            "findingCode":  this.domain.currentSelectedRecord.findingCode,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        this.findingCodeService.deleteOrReactivateFindingCode(params).then(data => {
            if (data.message) {
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].FINDING_CODE);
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
        this.Scope.$broadcast('FINDING_CODE_RECORD_CHANGED');
    }

    createNewFindingCode() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.Scope.$broadcast('FINDING_CODE_RECORD_CHANGED');
        this.$state.go('app.codemaintenance.findingcode.findingcodeformview');
    }

    cancelChanges() {
        this.clearFlags();
        this.Scope.$broadcast('FINDING_CODE_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_FINDING_CODE_CHANGES');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    convertDataForUI(item) {
        item.isReplacementFindingValue = item.isReplacementFinding == 'T' ? true : false;
        item.isDfltReplacementFindingValue = item.isDfltReplacementFinding == 'T' ? true : false;
    }

    convertDataForServer(item) {
        item.isReplacementFinding = item.isReplacementFindingValue == true ? 'T' : 'F';
        item.isDfltReplacementFinding = item.isDfltReplacementFindingValue == true ? 'T' : 'F';
    }
}

export default FindingCodeController;
