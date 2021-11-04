// LINT_TAG 5033441C9284802A5BA81798D017080335EAB8CE33213A9785E9F5E77B01C66E
'use strict';

import CmTypeController from '../cmType.controller';

class CmTypeUiConfigController extends CmTypeController {
    constructor(dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmTypeUiConfig", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default CmTypeUiConfigController;
