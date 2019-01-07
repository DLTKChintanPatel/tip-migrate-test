// LINT_TAG 9624085DF13D576D947B52D88332EACAD175C611A801701CB689DECFF7474ACA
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
