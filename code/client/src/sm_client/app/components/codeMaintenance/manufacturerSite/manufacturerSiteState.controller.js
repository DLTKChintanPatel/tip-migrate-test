// LINT_TAG DFAD297C069D90CD1883F544EBF86C8B8371246FE23793C2030BC40045F4557A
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