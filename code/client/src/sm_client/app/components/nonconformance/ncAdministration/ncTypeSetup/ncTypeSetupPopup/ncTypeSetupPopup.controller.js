'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';

class ncTypeSetupPopupController extends ncTypeSetupController {
    constructor(ncTypeSetupPopupService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupPopup', dataService, nctypesetupdomain, ncTypeSetupPopupService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupPopupService = ncTypeSetupPopupService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }
}

export default ncTypeSetupPopupController;