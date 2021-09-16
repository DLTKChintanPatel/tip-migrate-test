// LINT_TAG 902E7D086AA978B03CD300C0045692BA09BBE493C7C4061F3C372063F29C5977
'use strict';

import CmTypeController from '../cmType.controller';

class CmTypeRelationsController extends CmTypeController {
    constructor(cmTypeRelationsService, dataService, $state, cmTypeDomain, $q, $scope, $timeout, cmTypeService, messageDialogBoxService) {
        super("cmTypeRelations", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmTypeRelationsService = cmTypeRelationsService;
    }
}

export default CmTypeRelationsController;