// LINT_TAG EBD34BCCE25502FF403BD3BFABB68D6426D7A8A1EB79C8B19883B3C057EF37FB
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
