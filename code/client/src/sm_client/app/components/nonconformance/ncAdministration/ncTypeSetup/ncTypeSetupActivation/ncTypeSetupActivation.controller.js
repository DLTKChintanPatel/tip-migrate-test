'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';

class ncTypeSetupActivationController extends ncTypeSetupController {
    constructor(ncTypeSetupActivationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupactivation', dataService, nctypesetupdomain, ncTypeSetupActivationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.ncTypeSetupActivationService = ncTypeSetupActivationService;
        this.userData = this.dataService.getUser().getUserData();
    }
}

export default ncTypeSetupActivationController;