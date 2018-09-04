'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';

class ncTypeSetupNcTypeListController extends ncTypeSetupController {
    constructor(ncTypeSetupNcTypeListService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupNcTypeList', dataService, nctypesetupdomain, ncTypeSetupNcTypeListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupNcTypeListService = ncTypeSetupNcTypeListService;
        this.userData = this.dataService.getUser().getUserData();
    }
}

export default ncTypeSetupNcTypeListController;