// LINT_TAG 4F28E187EE79EE063C92F41E4F7D7DF2CCC9D2433FA5CDF8D40D889402932E1A
'use strict';
import AssetTransactionController from '../assetTransaction.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';

class AssetTransactionFormViewController extends AssetTransactionController {
    constructor(assetTransactionFormViewService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope, $location, $timeout, assettransactionservice) {
        super(assetTransactionFormViewService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetTransactionFormViewService = assetTransactionFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetTransactionService = assettransactionservice;
        this.domain = assettransactiondomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.updateDateFormatsToJSFormat(this);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.updateDateFormatsToJSFormat(self);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.toolNum && self.record.toolNum != "") {
                self.saveData(self.record);
            } else {
                self.warningMessage = self.vari[0].PLEASE_ENTER_TOOL_NUM_BEFORE_CONTI; //ENTER_CATEGORY_CODE;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#toolNum').focus();
                    }, 500);
                };
                angular.element('#warningMessAssetTransactionFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.updateDateFormatsToJSFormat(self);
        });
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.updateDateFormatsToJSFormat(self);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessAssetTransactionFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if (action) {
            action();
        }
    }

    updateDateFormatsToJSFormat(selfRef) {
        selfRef.record.contractAuthDate = selfRef.frmtDateToDate(selfRef.record.contractAuthDate);
        selfRef.record.contractDate = selfRef.frmtDateToDate(selfRef.record.contractDate);
        selfRef.record.dueDate = selfRef.frmtDateToDate(selfRef.record.dueDate);
    }

    openCustomerFind() {
        if (!this.domain.screenIsViewOnly) {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }
    }

    customerFindFormGridClickOK(rows) {
        angular.element('#customerQuery').modal('hide');
        if (rows.length > 0) {
            this.record.customerName = rows[0].customer;
            this.domain.recordIsEdited();
        }
    }
}

export default AssetTransactionFormViewController;
