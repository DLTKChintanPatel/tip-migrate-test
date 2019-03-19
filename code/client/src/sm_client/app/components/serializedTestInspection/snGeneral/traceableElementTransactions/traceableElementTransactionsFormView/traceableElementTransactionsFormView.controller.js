// LINT_TAG 5E146FC29E798401BF12DBB3D9A246BFE597A508D433E081537A6A5D466263AD
'use strict';
import $log from 'hlog';
import traceableElementTransactionsController from '../traceableElementTransactions.controller';

class traceableElementTransactionsFormViewController extends traceableElementTransactionsController {
    constructor(traceableElementTransactionsFormViewService, dataService, $state, traceableelementtransactionsdomain, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain) {
        super('traceableElementTransactionsFormView', dataService, traceableelementtransactionsdomain, traceableElementTransactionsFormViewService, $state, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain);

        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = traceableelementtransactionsdomain;
        this.traceableElementTransactionsFormViewService = traceableElementTransactionsFormViewService;
        this.userData = this.dataService.getUser().getUserData();
        this.loadData();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on( 'RECORD_CHANGED', function (event, arg) {
            self.loadData();
        } );

        let isAttachmentViewOnly = self.domain.screenIsViewOnly || self.disabledLowerDataField;
        self.caCodeAttachSettings = {
            "isViewOnly": isAttachmentViewOnly,
            "moduleType": "G",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        self.setupAttachBars(self.caCodeAttachSettings);

        $scope.$on('tip:logout', () => {
            $log.info("traceableElementTransactionsFormView tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

    }

    loadData(){
        this.isSfeReadOnly = false;
        if(this.domain.selectedGridRow){
            this.record = this.domain.selectedGridRow;
            this.convertDate(this.record);
        }else{
            this.record = {};
        }
        if(this.domain.isShopFloorTransaction){
            this.isSfeReadOnly = true;
        }
    }

    convertDate(record){
        this.record.dateUidConfirmed = this.frmtDateToDate( record.dateUidConfirmed );
        this.record.dateModified = this.frmtDateToDate( record.dateModified );
        this.record.opdatetime = this.frmtDateToDate( record.opdatetime );
    }


}

export default traceableElementTransactionsFormViewController;
