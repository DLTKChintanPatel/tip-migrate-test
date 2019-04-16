'use strict';

import MdManufacturingPlanController from '../mdManufacturingPlan.controller';

class MdManufacturingPlanOperationCodeController extends MdManufacturingPlanController {
    constructor(dataService, mdmanufacturingplanoperationcodedomain, mdmanufacturingplanoperationcodeservice, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, mdmanufacturingplanoperationcodedomain, mdmanufacturingplanoperationcodeservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = mdmanufacturingplanoperationcodedomain;
        this.service = mdmanufacturingplanoperationcodeservice;
        $scope.name = 'mdManufacturingPlanOperationCode';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }
}

export default MdManufacturingPlanOperationCodeController;