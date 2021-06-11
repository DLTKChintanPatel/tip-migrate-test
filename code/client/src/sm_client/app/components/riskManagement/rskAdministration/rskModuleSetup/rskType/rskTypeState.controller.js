'use strict';

import RskTypeController from './rskType.controller';

class RskTypeStateController extends RskTypeController {
    constructor(dataService, rskTypeDomain, rskTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("rskType", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default RskTypeStateController;