'use strict';

import masterDataController from '../masterData.controller';

class MdManufacturingPlanController extends masterDataController {
    constructor(dataService, mdmanufacturingplandomain, mdmanufacturingplanservice, $state, $stateParams, $q, $scope, $timeout) {
        super('mdManufacturingPlan', dataService, mdmanufacturingplandomain, mdmanufacturingplanservice, $state, $stateParams, $q, $scope, $timeout);
        this.domain = mdmanufacturingplandomain;
        this.scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.service = mdmanufacturingplanservice;
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }
}

export default MdManufacturingPlanController;