// LINT_TAG 7C48D66786E145ECE651036FE525122EAEF695AA47B5EE68F9A0D894D96F7E96
'use strict';
import IndustrialSecurityClassificationController from '../industrialSecurityClassification.controller';

class IndustrialSecurityClassificationFormViewController extends IndustrialSecurityClassificationController {
    constructor(industrialSecurityClassificationFormViewService, dataService, $state, industrialsecurityclassificationdomain, $stateParams, $q, $scope, messageDialogBoxService, $location, $timeout, industrialsecurityclassificationservice) {
        super(industrialSecurityClassificationFormViewService, dataService, $state, industrialsecurityclassificationdomain, $stateParams, $q, $scope, messageDialogBoxService);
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
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.industrialSecClass && self.record.industrialSecClass != "") {
                self.saveData(self.record);
            } else {
                self.warningMessage = self.vari[0].ENTER_INDUSTRIAL_SEC_CODE;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#industrialSecClass').focus();
                    }, 500);
                };
                angular.element('#warningMessIndustrialSecurityClassificationFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
            };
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
        if (action) {
            action();
        }
    }
}

export default IndustrialSecurityClassificationFormViewController;
