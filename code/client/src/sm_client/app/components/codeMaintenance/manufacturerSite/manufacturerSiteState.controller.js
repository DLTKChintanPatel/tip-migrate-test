// LINT_TAG D0BF1463CCE8EBBD449C8B17D4D74A91F06CB074B6F181E9F3CD9781611CDA10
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