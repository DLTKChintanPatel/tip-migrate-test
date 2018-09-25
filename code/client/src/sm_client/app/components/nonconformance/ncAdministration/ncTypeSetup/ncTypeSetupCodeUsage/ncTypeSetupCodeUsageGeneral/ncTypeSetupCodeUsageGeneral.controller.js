'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';

class ncTypeSetupCodeUsageGeneralController extends ncTypeSetupController {
    constructor(ncTypeSetupCodeUsageGeneralService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupCodeUsageGeneral', dataService, nctypesetupdomain, ncTypeSetupCodeUsageGeneralService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupCodeUsageGeneralService = ncTypeSetupCodeUsageGeneralService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.preventDispUseIfReworkArray = ["N","M","P"];
    }
}

export default ncTypeSetupCodeUsageGeneralController;