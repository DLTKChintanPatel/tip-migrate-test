'use strict';

import MdManufacturingPlanController from '../mdManufacturingPlan.controller';

class MdManufacturingPlanSpecificInstructionsController extends MdManufacturingPlanController {
    constructor(dataService, mdmanufacturingplanspecificinstructionsdomain, mdmanufacturingplanspecificinstructionsservice, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, mdmanufacturingplanspecificinstructionsdomain, mdmanufacturingplanspecificinstructionsservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = mdmanufacturingplanspecificinstructionsdomain;
        this.service = mdmanufacturingplanspecificinstructionsservice;
        $scope.name = 'mdManufacturingPlanSpecificInstructions';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }
}

export default MdManufacturingPlanSpecificInstructionsController;