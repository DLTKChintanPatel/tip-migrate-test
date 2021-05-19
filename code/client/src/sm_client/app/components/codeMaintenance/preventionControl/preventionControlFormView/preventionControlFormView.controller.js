// LINT_TAG 2566CA2CBD5D60B936B2F3CAA61302380524FE76404E162A9FE65FF0FAC7C849
'use strict';
import $log from 'hlog';
import PreventionControlController from '../preventionControl.controller';

class PreventionControlFormViewController extends PreventionControlController {
    constructor(preventionControlFormViewService, dataService, $state, preventioncontroldomain, $stateParams, $q, $scope, $location, $timeout, preventioncontrolservice, messageDialogBoxService) {
        super(preventionControlFormViewService, dataService, $state, preventioncontroldomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.preventionControlFormViewService = preventionControlFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.preventionControlService = preventioncontrolservice;
        this.domain = preventioncontroldomain;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.record.preventionControl && self.record.preventionControl != "") {
                self.saveData(self.record);
            } else {
                self.messageDialogBoxService.show(self.getVariMessage('PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.timeout(() => {
                        $('#preventionControl').focus();
                    }, 100);
                });
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.messageDialogBoxService.show(self.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }
}

export default PreventionControlFormViewController;
