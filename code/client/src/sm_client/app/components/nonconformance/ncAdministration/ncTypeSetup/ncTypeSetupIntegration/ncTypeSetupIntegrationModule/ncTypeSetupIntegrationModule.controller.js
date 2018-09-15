// LINT_TAG 6F32D5A85998323B353BCB77EF16D00619A019F21AF5BB06E6416814C057EDEC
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