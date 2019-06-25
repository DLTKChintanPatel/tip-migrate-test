// LINT_TAG 3545A6DA28232B1E4B1C469882D581F962A2B837ABD93ACF8500AF89BCDDA042
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';

class ViewTransactionsController extends ComponentController {
    constructor ( name, dataService, viewtransactionsdomain, viewtransactionsservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = viewtransactionsdomain;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.viewTransactionsService = viewtransactionsservice;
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
        var params = {
            "transactionId": this.domain.currentSelectedRecord.tcmTransactionPk,
            "rStatus":       this.domain.addCol.showLine.val ? 'A' : 'I'
        };
        this.dataService.getCurrentDBTime().then(result => {
            //Create dto to save
            let currentDate = this.dateToFrmtDate(result.data.currentDate);
            this.viewTransactionsService.getMaterialInfo(params)
                .then(data => {
                    if (data.message) {
                        console.log("error");
                        this.parentScope.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#warningMessViewTransactions").modal("show");
                    } else {
                        let concatenatedText = data.data.supplier;
                        if (!!data.data.siteCode && data.data.siteCode != 'N/A') {
                            concatenatedText = concatenatedText + " - " + data.data.siteCode;
                        }
                        this.domain.materialLabelPdf = {
                            'materialDescription':    data.data.desc,
                            'partNumber':             data.data.partNumber,
                            'supplierOrSiteCode':     concatenatedText,
                            'dateOfInventory':        this.dateToFrmtDate(data.data.dateOfInventory),
                            'supplierLotCode':        data.data.lotCode,
                            'container':              data.data.containerCode,
                            'materialExpirationDate': this.dateToFrmtDate(data.data.dateOfExpiration),
                            'inventoryItemNumber':    data.data.inventoryItemNumber,
                            'currentDate':            currentDate,
                        };
                        this.segmentScope.$broadcast('PRINT_LABEL');
                    }
                });
        });
    }
}

export default ViewTransactionsController;
