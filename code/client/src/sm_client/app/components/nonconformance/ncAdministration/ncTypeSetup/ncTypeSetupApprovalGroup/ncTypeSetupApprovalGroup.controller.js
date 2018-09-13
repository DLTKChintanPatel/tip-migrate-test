'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';

class ncTypeSetupApprovalGroupController extends ncTypeSetupController {
    constructor(ncTypeSetupApprovalGroupService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupApprovalGroup', dataService, nctypesetupdomain, ncTypeSetupApprovalGroupService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupApprovalGroupService = ncTypeSetupApprovalGroupService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }
}

export default ncTypeSetupApprovalGroupController;