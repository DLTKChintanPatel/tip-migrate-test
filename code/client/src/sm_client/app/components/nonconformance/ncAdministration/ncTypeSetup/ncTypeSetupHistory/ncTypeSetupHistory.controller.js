'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';

class ncTypeSetupHistoryController extends ncTypeSetupController {
    constructor(ncTypeSetupHistoryService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupHistory', dataService, nctypesetupdomain, ncTypeSetupHistoryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupHistoryService = ncTypeSetupHistoryService;
        this.userData = this.dataService.getUser().getUserData();
    }
}

export default ncTypeSetupHistoryController;