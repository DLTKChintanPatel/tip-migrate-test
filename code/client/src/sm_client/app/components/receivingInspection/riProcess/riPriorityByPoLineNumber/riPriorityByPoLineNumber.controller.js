// LINT_TAG 67E028DC7BFE07CAF49C8D7ADF186CDAFBAF99CA0BAB4D2DF432041C414985F
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';

class RiPriorityByPoLineNumberController extends ComponentController {
    constructor(name, riPriorityByPoLineNumberService, dataService, $state, riPriorityByPoLineNumberDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.riPriorityByPoLineNumberService = riPriorityByPoLineNumberService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = riPriorityByPoLineNumberDomain;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.findFormLoaded = {};
        console.log("RiPriorityByPoLineNumber:", this);
        if (!this.vari) {
            this.initLanguage(timeout);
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

        this.setAccess();
        this.validateUnAuthorizedAccess("RIfrmRiPriorityPo23");
    }

    setAccess() {
        if (this.userData.menuAccessMap.RIfrmRiPriorityPo23 && this.userData.menuAccessMap.RIfrmRiPriorityPo23.accessType == 'E' && this.userData.menuAccessMap.RIfrmRiPriorityProject23.accessType == 'E' && (this.domain.newRecord || (this.domain.currentSelectedRecord && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit))) {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    prevRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.Scope.$broadcast('RI_PRIORITY_BY_PO_LINE_NUMBER_RECORD_CHANGED');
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
            "riPrioritySn": this.domain.currentSelectedRecord.riPrioritySn,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        this.riPriorityByPoLineNumberService.deleteRiPriority(params).then(data => {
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
        this.domain.originalGridData = this.domain.originalGridData.filter(departmentRecord => !angular.equals(departmentRecord, this.domain.currentSelectedRecord));
        if (this.domain.originalGridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.originalGridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
        this.domain.createMapSource();
        this.Scope.$broadcast('RI_PRIORITY_BY_PO_LINE_NUMBER_RECORD_CHANGED');
    }

    createNewRiPriorityByPoLineNumber() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.Scope.$broadcast('RI_PRIORITY_BY_PO_LINE_NUMBER_RECORD_CHANGED');
        this.$state.go('app.riprioritybypolinenumber.riprioritybypolinenumberformview');
    }

    cancelChanges() {
        this.clearFlags();
        this.Scope.$broadcast('RI_PRIORITY_BY_PO_LINE_NUMBER_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_RI_PRIORITY_BY_PO_LINE_NUMBER_CHANGES');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    convertDataForUI(item) {
        item.clearDateText = item.clearDate;
        item.clearDate = new Date(item.clearDate);
    }

    copyAndConvertDataForServer(item) {
        let newItem = angular.copy(item);
        newItem.clearDate = this.dateToFrmtDateDetailed(item.clearDate);
        delete newItem.addedByName;
        delete newItem.editByName;
        return newItem;
    }

    allowPrev () {
        return ( this.domain.originalGridData && !this.domain.recordEdited && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && !this.domain.recordEdited && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }
}

export default RiPriorityByPoLineNumberController;
