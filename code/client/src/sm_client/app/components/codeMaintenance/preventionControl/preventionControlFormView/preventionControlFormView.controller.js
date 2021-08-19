// LINT_TAG 68AF878105F2FB1057FE083EE54ACA25B939C5D7808D039138589F51CF56833B
'use strict';
import $log from 'hlog';
import PreventionControlController from '../preventionControl.controller';

class PreventionControlFormViewController extends PreventionControlController {
    constructor(preventionControlFormViewService, dataService, $state, preventioncontroldomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(preventionControlFormViewService, dataService, $state, preventioncontroldomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.preventionControlFormViewService = preventionControlFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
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
                self.messageDialogBoxService.show(self.getVariMessage('PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING'), self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    self.timeout(() => {
                        $('#preventionControl').focus();
                    }, 100);
                });
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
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
                self.messageDialogBoxService.show(self.getVariMessage('SAVE_DATA_WARNING'), self.enums.MESSAGE_DIALOG_BOX.OK);
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }
}

export default PreventionControlFormViewController;
