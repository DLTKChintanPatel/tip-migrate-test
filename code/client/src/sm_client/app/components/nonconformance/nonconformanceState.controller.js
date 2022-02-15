// LINT_TAG 7A56C30675AA503272A8BB53BDCA7BF60779E5DDFF3E1F317615DEC894281A53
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

        //Clearing process report type lists so that they are freshly fetched when visiting from different screen.
        if (!this.$state.previousState.name.includes("app.shopfloorexecution.sfenonconformance")
                && !this.$state.previousState.name.includes("app.nonconformance")) {
            this.domain.clearProcessReportTypeLists();
        }
    }
    activate() {
        super.activate();
    }
}

export default NonconformanceStateController;