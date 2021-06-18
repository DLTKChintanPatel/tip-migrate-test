// LINT_TAG 253A07F69CC0C9345B6AB19917287D90CFCF9B16ACAAA5D19AFC6CFE799BB86C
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