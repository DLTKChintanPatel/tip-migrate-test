// LINT_TAG 4B983BD4CAD20DD50C7A2EFA1E3B3112335E68956C493E0A89FB26F12F7C2F5B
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