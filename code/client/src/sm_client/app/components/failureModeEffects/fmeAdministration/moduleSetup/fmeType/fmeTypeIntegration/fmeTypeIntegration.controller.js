// LINT_TAG 7B4C75FF14C76B3C5929CF62E6654ADB28BA923006204918D900A6EC0642449C
'use strict';

import FmeTypeController from '../fmeType.controller';

class FmeTypeIntegrationController extends FmeTypeController {
    constructor(fmeTypeIntegrationService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, fmeTypeService, messageDialogBoxService) {
        super("fmeTypeIntegration", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.fmeTypeIntegrationService = fmeTypeIntegrationService;
    }
}

export default FmeTypeIntegrationController;
