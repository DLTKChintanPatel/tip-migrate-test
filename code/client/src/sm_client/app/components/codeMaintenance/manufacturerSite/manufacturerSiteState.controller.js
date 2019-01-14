// LINT_TAG 38AB3CCB32AC3E174AF88D425FBFD492011A6ACF3EF8A68F33E53F33C2DC9ED9
'use strict';
import ManufacturerSiteController from './manufacturerSite.controller'

class ManufacturerSiteStateController extends ManufacturerSiteController {
    constructor(dataService, manufacturerSiteDomain, manufacturerSiteService, $state, $stateParams, $q, $scope, $timeout){
        super('manufacturerSite', manufacturerSiteService, dataService, $state, manufacturerSiteDomain, $stateParams, $q, $scope,$timeout);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default ManufacturerSiteStateController;