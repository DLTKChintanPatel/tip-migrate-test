// LINT_TAG 5D70BD740FAF3BCE3957B1DDEA89C25FD1614B81E18A919931D03CB37288D26D
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';

class ncTypeSetupIntegrationModuleController extends ncTypeSetupController {
    constructor(ncTypeSetupIntegrationModuleService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupIntegrationModule', dataService, nctypesetupdomain, ncTypeSetupIntegrationModuleService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupIntegrationModuleService = ncTypeSetupIntegrationModuleService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.nmpOptions = ['N','M','P'];
        this.statusOptions = ['NEW','SPR','WCA','WPD','WD','WA','WCL'];
    }
}

export default ncTypeSetupIntegrationModuleController;