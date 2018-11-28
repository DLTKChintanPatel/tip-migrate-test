// LINT_TAG A76223237072D81EAD4B411EB596BB3C8E7DB08CEF610D1F5769B7A451EE1AFF
'use strict';
import FederalSupplyCodeController from '../federalSupplyCode.controller'

class FederalSupplyCodeFormViewController extends FederalSupplyCodeController {
    constructor(federalSupplyCodeFormViewService, dataService, $state, federalsupplycodedomain, $stateParams, $q, $scope, $location, $timeout, federalsupplycodeservice) {
        super(federalSupplyCodeFormViewService, dataService, $state, federalsupplycodedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.federalSupplyCodeFormViewService = federalSupplyCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.federalSupplyCodeService = federalsupplycodeservice;
        this.domain = federalsupplycodedomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                fedSupplyCode: this.userData.fedSupplyCode,
                fedSupplyCodeDesc: this.userData.fedSupplyCodeDesc,
                businessUnit: this.userData.businessUnit
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.fedSupplyCode && self.record.fedSupplyCode != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_FACTORY_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#fedSupplyCode').focus(); }, 500);
                }
                angular.element('#warningMessFederalSupplyCodeFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            // self.record = {
            //     businessUnit: self.userData.businessUnit
            // }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessFederalSupplyCodeFormView').modal('show');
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
}

export default FederalSupplyCodeFormViewController;
