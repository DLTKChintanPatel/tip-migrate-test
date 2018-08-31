'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';

class ncTypeSetupActivationGeneralController extends ncTypeSetupController {
    constructor(ncTypeSetupActivationGeneralService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupActivationGeneral', dataService, nctypesetupdomain, ncTypeSetupActivationGeneralService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupActivationGeneralService = ncTypeSetupActivationGeneralService;
        this.userData = this.dataService.getUser().getUserData();
    }
}

export default ncTypeSetupActivationGeneralController;