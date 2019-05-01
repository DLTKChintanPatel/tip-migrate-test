// LINT_TAG 41A2F25550C40E525AC02D9A116D67D4821A75A34A6C9D46B2FBACD3610DCE4D
'use strict';
import AssetTransactionController from '../assetTransaction.controller'

class AssetTransactionFormViewController extends AssetTransactionController {
    constructor(assetTransactionFormViewService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope, $location, $timeout, assettransactionservice) {
        super(assetTransactionFormViewService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope)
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
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.updateDateFormatsToJSFormat(this);
            
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.updateDateFormatsToJSFormat(self);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.category && self.record.category != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_CATEGORY_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#category').focus(); }, 500);
                }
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
                 businessUnit: self.userData.businessUnit,
             }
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
        if(action) {
            action();
        }
    }

    updateDateFormatsToJSFormat(selfRef) {

        selfRef.record.contractAuthDate = selfRef.frmtDateToDate(selfRef.record.contractAuthDate);
        selfRef.record.contractDate = selfRef.frmtDateToDate(selfRef.record.contractDate);
        selfRef.record.dueDate = selfRef.frmtDateToDate(selfRef.record.dueDate);
    }
}

export default AssetTransactionFormViewController;
