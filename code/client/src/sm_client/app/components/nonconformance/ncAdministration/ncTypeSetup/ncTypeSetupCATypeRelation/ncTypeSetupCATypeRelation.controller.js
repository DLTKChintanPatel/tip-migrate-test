'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';

class ncTypeSetupCATypeRelationController extends ncTypeSetupController {
    constructor(ncTypeSetupCATypeRelationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupCATypeRelation', dataService, nctypesetupdomain, ncTypeSetupCATypeRelationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupCATypeRelationService = ncTypeSetupCATypeRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }
}

export default ncTypeSetupCATypeRelationController;