'use strict';

import MdManufacturingPlanController from '../mdManufacturingPlan.controller';

class MdManufacturingPlanFormViewController extends MdManufacturingPlanController {
    constructor(dataService, mdmanufacturingplanformviewdomain, mdmanufacturingplanformviewservice, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, mdmanufacturingplanformviewdomain, mdmanufacturingplanformviewservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = mdmanufacturingplanformviewdomain;
        this.service = mdmanufacturingplanformviewservice;
        $scope.name = 'mdManufacturingPlanFromView';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }
}

export default MdManufacturingPlanFormViewController;