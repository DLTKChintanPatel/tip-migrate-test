'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';

class ncTypeSetupTaskPlanTemplateController extends ncTypeSetupController {
    constructor(ncTypeSetupTaskPlanTemplateService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupTaskPlanTemplate', dataService, nctypesetupdomain, ncTypeSetupTaskPlanTemplateService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupTaskPlanTemplateService = ncTypeSetupTaskPlanTemplateService;
        this.userData = this.dataService.getUser().getUserData();
    }
}

export default ncTypeSetupTaskPlanTemplateController;