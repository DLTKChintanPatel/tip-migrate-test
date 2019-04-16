'use strict';

import MdManufacturingPlanController from '../mdManufacturingPlan.controller';

class MdManufacturingPlanListController extends MdManufacturingPlanController {
    constructor(dataService, mdmanufacturingplanlistdomain, mdmanufacturingplanlistservice, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, mdmanufacturingplanlistdomain, mdmanufacturingplanlistservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = mdmanufacturingplanlistdomain;
        this.service = mdmanufacturingplanlistservice;
        $scope.name = 'mdManufacturingPlanList';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }
}

export default MdManufacturingPlanListController;