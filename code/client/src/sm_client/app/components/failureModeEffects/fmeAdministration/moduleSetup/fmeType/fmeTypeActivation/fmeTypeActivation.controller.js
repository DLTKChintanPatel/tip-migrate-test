// LINT_TAG 403A2E57E81F44CA01F4565004096560D6B9D93C9F624E45D4F07B8F4EE77114
'use strict';

import FmeTypeController from '../fmeType.controller';

class FmeTypeActivationController extends FmeTypeController {
    constructor(fmeTypeActivationService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, fmeTypeService, messageDialogBoxService) {
        super("fmeTypeActivation", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.fmeTypeActivationService = fmeTypeActivationService;
    }
}

export default FmeTypeActivationController;
