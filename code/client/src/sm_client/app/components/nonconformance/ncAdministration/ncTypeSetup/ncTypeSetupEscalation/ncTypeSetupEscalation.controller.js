'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';

class ncTypeSetupEscalationController extends ncTypeSetupController {
    constructor(ncTypeSetupEscalationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupEscalation', dataService, nctypesetupdomain, ncTypeSetupEscalationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupEscalationService = ncTypeSetupEscalationService;
        this.userData = this.dataService.getUser().getUserData();
    }
}

export default ncTypeSetupEscalationController;