// LINT_TAG 866B28A19D432B4B4D8F95C9B183911536ED99539356878C74818B0AA9CC3CE4
'use strict';

import ApqTypeController from './apqType.controller';

class ApqTypeStateController extends ApqTypeController {
    constructor(dataService, apqTypeDomain, apqTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("apqType", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ApqTypeStateController;
