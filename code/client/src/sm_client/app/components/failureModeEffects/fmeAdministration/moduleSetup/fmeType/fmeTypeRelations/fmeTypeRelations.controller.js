// LINT_TAG 3D0E9BFF838EE9FE8F478215951CA03F58CD993F2C51B07C8EC2B733F1DD35AD
'use strict';

import FmeTypeController from '../fmeType.controller';

class FmeTypeRelationsController extends FmeTypeController {
    constructor(fmeTypeRelationsService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, fmeTypeService, messageDialogBoxService) {
        super("fmeTypeRelations", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.fmeTypeRelationsService = fmeTypeRelationsService;
    }
}

export default FmeTypeRelationsController;