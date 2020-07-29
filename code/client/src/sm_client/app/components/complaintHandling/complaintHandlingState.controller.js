// LINT_TAG 336CA728A300994546A4244B0826A71954F13BB45B05180AE02448D609312AD8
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