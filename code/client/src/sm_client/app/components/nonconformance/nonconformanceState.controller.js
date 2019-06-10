// LINT_TAG E61B865EB57501CDE248D78AA8F541748C7A39FD65FF4146E43465EBD5FA2E55
'use strict';
import $log from 'hlog';
import NonconformanceController from './nonconformance.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here.
class NonconformanceStateController extends NonconformanceController {
    constructor(dataService, nonconformancedomain, nonconformanceservice, $state, $stateParams, $q, $scope, $compile, $timeout, $location, messageDialogBoxService) {
        super('nonconformance', dataService, nonconformancedomain, nonconformanceservice, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService);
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

export default NonconformanceStateController;