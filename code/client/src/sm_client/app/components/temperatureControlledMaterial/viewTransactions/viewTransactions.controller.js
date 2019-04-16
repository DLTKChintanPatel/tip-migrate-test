// LINT_TAG 914F165D060904579D91A8FD9BB5D02509922193A87065878E80D4721A3F118C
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

    printMaterialLabel()
    {
        var params = {
            "transactionId": this.domain.currentSelectedRecord.tcmTransactionPk,
            "rStatus": this.domain.addCol.showLine.val ? 'A' : 'I'
        }
        this.viewTransactionsService.getMaterialInfo(params).
        then( data=> {
            if(data.message) {
                console.log("error");
                this.parentScope.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element("#warningMessViewTransactions").modal("show");
            }
            else {
                let concatenatedText = data.data.supplier;
                if(!!data.data.siteCode && data.data.siteCode != 'N/A') {
                    concatenatedText = concatenatedText + " - " + data.data.siteCode;
                }
                this.domain.materialLabelPdf = {
                    'materialDescription':data.data.desc,
                    'partNumber':data.data.partNumber,
                    'supplierOrSiteCode':concatenatedText,
                    'dateOfInventory':this.dateToFrmtDate(data.data.dateOfInventory),
                    'supplierLotCode':data.data.lotCode,
                    'container':data.data.containerCode,
                    'materialExpirationDate':this.dateToFrmtDate(data.data.dateOfExpiration),
                    'inventoryItemNumber':data.data.inventoryItemNumber,
                    'currentDate':this.dateToFrmtDate(data.data.utc),
                };
                this.segmentScope.$broadcast('PRINT_LABEL');
            }
        });
    }
}

export default ViewTransactionsController;
