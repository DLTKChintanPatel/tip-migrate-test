// LINT_TAG 5AB8C4A4C28BC5DDF214AAC3752F49CEA14B0CA045D4A8C3AEA2618202DDF419
'use strict';
import $log from 'hlog';
import ComplaintHandlingController from './complaintHandling.controller';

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