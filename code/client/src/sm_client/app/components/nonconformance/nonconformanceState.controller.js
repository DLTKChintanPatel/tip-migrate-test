// LINT_TAG F55C60AF16AF60D9A9268838DBD8D399D173ACAFA0A5A6C649059D18BA4D05D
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

        // Parent state also gets the stateParams of child while navigating, stateToReturn should be cleared from domain if there is no stateToReturn
        // Use case: When user does not click Done button and move to another screen and then navigating to nonconformance screen
        if (!$stateParams.stateToReturn) {
            this.domain.stateToReturn = null;
        }
    }
    activate() {
        super.activate();
    }
}

export default NonconformanceStateController;