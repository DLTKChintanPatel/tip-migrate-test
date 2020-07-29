// LINT_TAG 123E84B2C15F71FF163AC3FE45DE0011ECB59B59A905C8721A478289D157F014
'use strict';
import $log from 'hlog';
import ComplaintHandlingController from './complainthandling.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here.
class ComplaintHandlingStateController extends ComplaintHandlingController {
    constructor(dataService, complainthandlingdomain, complainthandlingservice, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService) {
        super('complainthandling', dataService, complainthandlingdomain, complainthandlingservice, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.activate();
        if ( this.userData.moduleId == this.enums.MODULE_NAME.SFE ) {
            this.scope.$emit('SFE_SPLITTER_LOAD');
        }
    }
    activate() {
        super.activate();
    }
}

export default ComplaintHandlingStateController;