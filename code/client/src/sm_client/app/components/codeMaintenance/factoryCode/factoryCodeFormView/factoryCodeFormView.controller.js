// LINT_TAG 9BFB8D576963C1ADEE6C77296F9041EB9F0F09F6F35877112D4D9003D3C99F26
'use strict';
import FactoryCodeController from '../factoryCode.controller';

class FactoryCodeFormViewController extends FactoryCodeController {
    constructor(factoryCodeFormViewService, dataService, $state, factorycodedomain, $stateParams, $q, $scope, $location, $timeout, factorycodeservice, messageDialogBoxService) {
        super(factoryCodeFormViewService, dataService, $state, factorycodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.factoryCodeFormViewService = factoryCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.factoryCodeService = factorycodeservice;
        this.domain = factorycodedomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
                "appliesToAm":  'T',
                "appliesToIp":  'T',
                "appliesToRi":  'T',
                "appliesToNc":  'T',
                "appliesToCa":  'T',
                "appliesToDm":  'T'
            };
        }
        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.factoryCode && self.record.factoryCode != "") {
                self.saveData(self.record);
            } else {
                self.warningMessage = self.vari[0].ENTER_FACTORY_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#factoryCode').focus();
                    }, 500);
                };
                angular.element('#warningMessFactoryCodeFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
                "appliesToAm":  'T',
                "appliesToIp":  'T',
                "appliesToRi":  'T',
                "appliesToNc":  'T',
                "appliesToCa":  'T',
                "appliesToDm":  'T'
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessFactoryCodeFormView').modal('show');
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

export default FactoryCodeFormViewController;
