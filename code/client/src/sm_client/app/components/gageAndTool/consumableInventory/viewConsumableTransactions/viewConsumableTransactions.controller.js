// LINT_TAG F71410186CE8AE67AE71CFB9E588222AE0145F93FB779DF39E1C73F5CFCF6B40
'use strict';

import ComponentController from '../../../components.controller';

class ViewConsumableTransactionsController extends ComponentController {
    constructor(name, dataService, viewConsumableTransactionsDomain, viewConsumableTransactionsService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.scope = $scope;
        this.timeout = $timeout;
        this.dataService = dataService;
        this.domain = viewConsumableTransactionsDomain;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.userHasEditAccess = this.getEditAccess();
        this.viewConsumableTransactionsService = viewConsumableTransactionsService;

        this.scope.$on('tip:logout', (event) => {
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

    getEditAccess() {
        return this.userData.menuAccessMap.GTfrmViewConsumableTransactions1150.accessType === 'E' && this.userData.businessUnitObj.buIsMasterBu === 'F';
    }

    navToQueryTab() {
        this.$state.go('app.viewconsumabletransactions.viewconsumabletransactionsquery');
    }

    navToListTab() {
        this.$state.go("app.viewconsumabletransactions.viewconsumabletransactionslist");
    }

    navToFormViewTab() {
        this.$state.go('app.viewconsumabletransactions.viewconsumabletransactionsformview');
    }

    allowPrev() {
        return this.domain.gridDataResults &&
               this.domain.gridDataResults.length > 1 &&
               this.domain.currentRecordIndex > 0 &&
               !this.domain.recordEdited;
    }

    allowNext() {
        return this.domain.gridDataResults &&
               this.domain.gridDataResults.length > 1 &&
               this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1 &&
               !this.domain.recordEdited;
    }

    firstRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 0) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 0) {
            this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    prevRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.scope.$broadcast('RECORD_CHANGED');
    }
}

export default ViewConsumableTransactionsController;