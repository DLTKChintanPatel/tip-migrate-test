// LINT_TAG FBFE52EE7374203F103F7E6F5EC03C212F05C72C9B36FB9A7E2DAE1DAC278191
'use strict';

import ApqTypeController from './apqType.controller';

class ApqTypeStateController extends ApqTypeController {
    constructor(dataService, apqTypeDomain, apqTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("apqType", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ApqTypeStateController;
