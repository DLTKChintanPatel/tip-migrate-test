// LINT_TAG 19F8727163D57D85AF1133BA4FDB82ED18BCA5AB30FB94D6284ED5489B3FB823
'use strict';
import ManufacturerController from './manufacturer.controller'

class ManufacturerStateController extends ManufacturerController {
    constructor(dataService, manufacturerDomain, manufacturerService, $state, $stateParams, $q, $scope, $timeout) {
        super('manufacturer', manufacturerService, dataService, $state, manufacturerDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ManufacturerStateController;
