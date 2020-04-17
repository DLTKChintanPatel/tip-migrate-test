// LINT_TAG 11C90B1637946C0686E8974DC130D9A9D9D08EC718C4AAE5BFCA793A454C3F20
'use strict';
import BusinessUnitCronSchedulerController from './businessUnitCronScheduler.controller';

class BusinessUnitCronSchedulerStateController extends BusinessUnitCronSchedulerController {
    constructor(dataService, businessUnitSetupDomain, businessUnitCronSchedulerService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitCronScheduler', dataService, businessUnitSetupDomain, businessUnitCronSchedulerService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
    }
}

export default BusinessUnitCronSchedulerStateController;
