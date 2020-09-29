// LINT_TAG 20F33E842A1E5FBD49E5DFAC58CFBBC057F06A169A56C308EDCB8F64BC4BCCF6
'use strict';

import MDCategoryCodeController from './mdCategoryCode.controller';

class MDCategoryCodeStateController extends MDCategoryCodeController {
    constructor(dataService, mdCategoryCodeDomain, mdCategoryCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('mdCategoryCode', dataService, mdCategoryCodeDomain, mdCategoryCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default MDCategoryCodeStateController;