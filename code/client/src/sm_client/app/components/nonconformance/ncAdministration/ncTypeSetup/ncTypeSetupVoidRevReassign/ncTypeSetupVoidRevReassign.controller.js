'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';

class ncTypeSetupVoidRevReassignController extends ncTypeSetupController {
    constructor(ncTypeSetupVoidRevReassignService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupVoidRevReassign', dataService, nctypesetupdomain, ncTypeSetupVoidRevReassignService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupVoidRevReassignService = ncTypeSetupVoidRevReassignService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }
}

export default ncTypeSetupVoidRevReassignController;