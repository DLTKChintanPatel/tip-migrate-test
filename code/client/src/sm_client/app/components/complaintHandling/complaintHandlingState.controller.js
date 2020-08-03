// LINT_TAG C7DCC4E6D3184B3AE2F9ADB1A312D364D04D131A18106C3A3478BF71EAB85C93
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