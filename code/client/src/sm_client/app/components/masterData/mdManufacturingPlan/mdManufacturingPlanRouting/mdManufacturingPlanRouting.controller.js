'use strict';

import MdManufacturingPlanController from '../mdManufacturingPlan.controller';

class MdManufacturingPlanRoutingController extends MdManufacturingPlanController {
    constructor(dataService, mdmanufacturingplanroutingdomain, mdmanufacturingplanroutingservice, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, mdmanufacturingplanroutingdomain, mdmanufacturingplanroutingservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = mdmanufacturingplanroutingdomain;
        this.service = mdmanufacturingplanroutingservice;
        $scope.name = 'mdManufacturingPlanRouting';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }
}

export default MdManufacturingPlanRoutingController;