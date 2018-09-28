// LINT_TAG 61723BE597369E23984C39CBCF7080154E5766D0D6B28556393F768C0AECA44C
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