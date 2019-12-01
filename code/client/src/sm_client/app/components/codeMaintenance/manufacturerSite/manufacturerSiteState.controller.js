// LINT_TAG 7FE60EC4C9A88C9D3E16E22EDEB421EE88F9789403CF8697F34B0D599FB61160
'use strict';
import ManufacturerSiteController from './manufacturerSite.controller';

class ManufacturerSiteStateController extends ManufacturerSiteController {
    constructor(dataService, manufacturerSiteDomain, manufacturerSiteService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('manufacturerSite', manufacturerSiteService, dataService, $state, manufacturerSiteDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ManufacturerSiteStateController;