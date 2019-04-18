'use strict';

import MdManufacturingPlanController from './mdManufacturingPlan.controller';

class MdManufacturingPlanStateController extends MdManufacturingPlanController {
      constructor(dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('mdManufacturingPlan', dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
    } 
}

export default MdManufacturingPlanStateController;