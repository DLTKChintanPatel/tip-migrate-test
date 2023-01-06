// LINT_TAG DF59E0DDD5AA98D7997C7ACB48AD754CA31A41A3F23C0EC8ADD7E1F341B4F340
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';

class ViewTransactionsController extends ComponentController {
    constructor ( name, dataService, viewtransactionsdomain, viewtransactionsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope, viewtransactionsdomain );
        this.domain = viewtransactionsdomain;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.viewTransactionsService = viewtransactionsservice;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        let self = this;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("ViewTransactionsController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        this.screenIsViewOnly = true;
        if (this.userData.menuAccessMap.TCMfrmViewTransactions998 && this.userData.menuAccessMap.TCMfrmViewTransactions998.accessType == 'E') {
            this.screenIsViewOnly = false;
        }
    }

    prevRecord() {
        if (this.domain.viewTransactionsListGridData && this.domain.viewTransactionsListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.viewTransactionsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.viewTransactionsListGridData && this.domain.viewTransactionsListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.viewTransactionsListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.viewTransactionsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.viewTransactionsListGridData && this.domain.viewTransactionsListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.viewTransactionsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.viewTransactionsListGridData && this.domain.viewTransactionsListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.viewTransactionsListGridData.length - 1;
            this.setRecord(this.domain.viewTransactionsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.viewTransactionsListGridData && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.viewTransactionsListGridData && this.domain.currentRecordIndex < ( this.domain.viewTransactionsListGridData.length - 1 ) ) ? true : false;
    }

    printMaterialLabel() {
        if (this.objectIsEmpty(this.domain.currentSelectedRecord)) {
            return;
        }
        if (this.domain.currentSelectedRecord.statusType == "OUT") {
            this.segmentScope.$broadcast('PRINT_LABEL');
            return;
        }
        this.segmentScope.$broadcast('PRINT_LABEL');
        return;
    }

    allowViewOverride() {
        return this.domain.viewTransactionsListGridData && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.tcmTransactionPk;
    }

    showViewOverrideList() {
        this.segmentScope.$broadcast('VIEW_OVERRIDE');
    }
}

export default ViewTransactionsController;
