// LINT_TAG D625FE7FAE7376174D599CA2456AF5B0C6C4A614AE6F45972907D1E63FA7982A
'use strict';

import CmTypeController from '../cmType.controller';

class CmTypeRelationsController extends CmTypeController {
    constructor(cmTypeRelationsService, dataService, $state, cmTypeDomain, $q, $scope, $timeout, cmTypeService, messageDialogBoxService) {
        super("cmTypeRelations", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmTypeRelationsService = cmTypeRelationsService;
    }
}

export default CmTypeRelationsController;