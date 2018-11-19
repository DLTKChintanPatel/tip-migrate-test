// LINT_TAG 8068B6A4A7637F78C2BB92649452122B919999E7675CC9367579CE134C096A3E
'use strict';
import FederalSupplyClassificationController from '../federalSupplyClassification.controller'

class FederalSupplyClassificationFormViewController extends FederalSupplyClassificationController {
    constructor(federalSupplyClassificationFormViewService, dataService, $state, federalsupplyclassificationdomain, $stateParams, $q, $scope, $location, $timeout, federalsupplyclassificationservice) {
        super(federalSupplyClassificationFormViewService, dataService, $state, federalsupplyclassificationdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.federalSupplyClassificationFormViewService = federalSupplyClassificationFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.federalSupplyClassificationService = federalsupplyclassificationservice;
        this.domain = federalsupplyclassificationdomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
                appliesToAm: 'T',
                appliesToIp: 'T',
                appliesToRi: 'T',
                appliesToNc: 'T',
                appliesToCa: 'T',
                appliesToDm: 'T'
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.federalSupplyClassification && self.record.federalSupplyClassification != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_FACTORY_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#federalSupplyClassification').focus(); }, 500);
                }
                angular.element('#warningMessFederalSupplyClassificationFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
                appliesToAm: 'T',
                appliesToIp: 'T',
                appliesToRi: 'T',
                appliesToNc: 'T',
                appliesToCa: 'T',
                appliesToDm: 'T'
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessFederalSupplyClassificationFormView').modal('show');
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

export default FederalSupplyClassificationFormViewController;
