// LINT_TAG E8AB36AD2388A20300E4C6B8C626F3612CFFF630BDD44D18948D569363B5C686
'use strict';
import $log from 'hlog';
import ChangePriorityController from '../changePriority.controller';

class ChangePriorityFormViewController extends ChangePriorityController {
    constructor(changePriorityFormViewService, dataService, $state, changePriorityDomain, $stateParams, $q, $scope, $location, $timeout, changePriorityService, messageDialogBoxService) {
        super('changePriorityFormView', changePriorityFormViewService, dataService, $state, changePriorityDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.changePriorityFormViewService = changePriorityFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.changePriorityService = changePriorityService;
        this.domain = changePriorityDomain;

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
            if (self.record.changePriority && self.record.changePriority != "") {
                self.saveData(self.record);
            } else {
                self.messageDialogBoxService.show(self.getVariMessage(self.vari[0].ENTER_CHANGE_PRIORITY), self.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(response => {
                        if (response == self.enums.MESSAGE_DIALOG_BOX.OK) {
                            self.setFocus("Change_Priority");
                        }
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
                self.messageDialogBoxService.show(self.getVariMessage(self.vari[0].SAVE_DATA_WARNING), self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } );
    }
}

export default ChangePriorityFormViewController;
