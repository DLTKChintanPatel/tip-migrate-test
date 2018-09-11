'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';

class ncTypeSetupProcessReportTypeRelationController extends ncTypeSetupController {
    constructor(ncTypeSetupProcessReportTypeRelationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupProcessReportTypeRelation', dataService, nctypesetupdomain, ncTypeSetupProcessReportTypeRelationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupProcessReportTypeRelationService = ncTypeSetupProcessReportTypeRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }
}

export default ncTypeSetupProcessReportTypeRelationController;