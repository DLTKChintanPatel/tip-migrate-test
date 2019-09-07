// LINT_TAG FDFF5A494516D98A402680BD1239F4C2E47DE53CE93AE1BEE914F9B01CD41546
'use strict';
import businessUnitSrMonthlyResultController from './businessUnitSrMonthlyResult.controller';

class businessUnitSrMonthlyResultStateController extends businessUnitSrMonthlyResultController {
    constructor(dataService, businessUnitSrMonthlyResultDomain, businessUnitSetupDomain, businessUnitSrMonthlyResultService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitSrMonthlyResultController', dataService, businessUnitSrMonthlyResultDomain, businessUnitSetupDomain, businessUnitSrMonthlyResultService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default businessUnitSrMonthlyResultStateController;
