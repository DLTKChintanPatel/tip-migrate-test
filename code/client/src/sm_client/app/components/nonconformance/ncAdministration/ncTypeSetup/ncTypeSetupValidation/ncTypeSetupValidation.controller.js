// LINT_TAG BF8923A66DCD5AEC721018CA5C720901DB1CC953A5F87CDB65FDF4B703A33841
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
        this.cdbOptions = ['C','D','B'];
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }
}

export default ncTypeSetupValidationController;