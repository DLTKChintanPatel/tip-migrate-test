// LINT_TAG 160E534EB8B7FA819295701834EE282254F6EA65633ECE1A851ED42A1EB37884
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';

class ncTypeSetupValidationController extends ncTypeSetupController {
    constructor(ncTypeSetupValidationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupValidation', dataService, nctypesetupdomain, ncTypeSetupValidationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupValidationService = ncTypeSetupValidationService;
        this.validationTypes = ['O','L','V', 'N', 'D'];
        this.nmpOptions = ['N','M','P'];
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }
}

export default ncTypeSetupValidationController;