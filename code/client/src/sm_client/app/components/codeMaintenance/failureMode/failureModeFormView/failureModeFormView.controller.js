// LINT_TAG A520EF3105B608F51AE5C29F2BD2F0ADC46FD9FF87C7F42D1D2290FE9CC46A03
'use strict';
import $log from 'hlog';
import FailureModeController from '../failureMode.controller';

class FailureModeFormViewController extends FailureModeController {
    constructor(failureModeFormViewService, dataService, $state, failuremodedomain, $stateParams, $q, $scope, $location, $timeout, failuremodeservice, messageDialogBoxService) {
        super(failureModeFormViewService, dataService, $state, failuremodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.failureModeFormViewService = failureModeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.failureModeService = failuremodeservice;
        this.domain = failuremodedomain;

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
            if (self.record.failureMode && self.record.failureMode != "") {
                self.saveData(self.record);
            } else {
                self.messageDialogBoxService.show(self.getVariMessage('PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.timeout(() => {
                        $('#failureMode').focus();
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

export default FailureModeFormViewController;
