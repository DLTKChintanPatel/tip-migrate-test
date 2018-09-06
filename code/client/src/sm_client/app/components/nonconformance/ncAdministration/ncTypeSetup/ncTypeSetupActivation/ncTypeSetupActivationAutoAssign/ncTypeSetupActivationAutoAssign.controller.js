'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';

class ncTypeSetupActivationAutoAssignController extends ncTypeSetupController {
    constructor(ncTypeSetupActivationAutoAssignService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupActivationAutoAssign', dataService, nctypesetupdomain, ncTypeSetupActivationAutoAssignService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupActivationAutoAssignService = ncTypeSetupActivationAutoAssignService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }
}

export default ncTypeSetupActivationAutoAssignController;