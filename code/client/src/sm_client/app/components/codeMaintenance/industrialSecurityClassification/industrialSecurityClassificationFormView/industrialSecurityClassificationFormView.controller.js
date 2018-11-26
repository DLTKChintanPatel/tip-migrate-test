// LINT_TAG AC8D9F2D15566775358AF7ACF88E85CAB1EB722DC9EEB4F833C652BAA2400366
'use strict';
import IndustrialSecurityClassificationController from '../industrialSecurityClassification.controller'

class IndustrialSecurityClassificationFormViewController extends IndustrialSecurityClassificationController {
    constructor(industrialSecurityClassificationFormViewService, dataService, $state, industrialsecurityclassificationdomain, $stateParams, $q, $scope, $location, $timeout, industrialsecurityclassificationservice) {
        super(industrialSecurityClassificationFormViewService, dataService, $state, industrialsecurityclassificationdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.industrialSecurityClassificationFormViewService = industrialSecurityClassificationFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.industrialSecurityClassificationService = industrialsecurityclassificationservice;
        this.domain = industrialsecurityclassificationdomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                industrialSecClass: this.userData.industrialSecClass,
                industrialSecClassDesc: this.userData.industrialSecClassDesc,
                businessUnit: this.userData.businessUnit
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.industrialSecClass && self.record.industrialSecClass != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_FACTORY_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#industrialSecClass').focus(); }, 500);
                }
                angular.element('#warningMessIndustrialSecurityClassificationFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            // self.record = {
            //     businessUnit: self.userData.businessUnit,
            //     appliesToAm: 'T',
            //     appliesToIp: 'T',
            //     appliesToRi: 'T',
            //     appliesToNc: 'T',
            //     appliesToCa: 'T',
            //     appliesToDm: 'T'
            // }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessIndustrialSecurityClassificationFormView').modal('show');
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

export default IndustrialSecurityClassificationFormViewController;
