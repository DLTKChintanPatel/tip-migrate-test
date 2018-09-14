// LINT_TAG 17AC7ECAD0A2DB54A4AF26CFB5ECC18CA04E31D123D34FE65422F63FC4565F7C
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