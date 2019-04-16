'use strict';

import MdManufacturingPlanController from '../mdManufacturingPlan.controller';

class MdManufacturingPlanApprovalController extends MdManufacturingPlanController {
    constructor(dataService, mdmanufacturingplanapprovaldomain, mdmanufacturingplanapprovalservice, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, mdmanufacturingplanapprovaldomain, mdmanufacturingplanapprovalservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = mdmanufacturingplanapprovaldomain;
        this.service = mdmanufacturingplanapprovalservice;
        $scope.name = 'mdManufacturingPlanApproval';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }
}

export default MdManufacturingPlanApprovalController;