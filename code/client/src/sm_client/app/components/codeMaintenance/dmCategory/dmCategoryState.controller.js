// LINT_TAG 75C88E8C7AAD3A67D112D504B04BFEC5121BD601AEFCB11389280339FB8405CE
'use strict';

import DMCategoryController from './dmCategory.controller';

class DMCategoryStateController extends DMCategoryController {
    constructor(dataService, $state, $stateParams, $q, $scope,
        dmcategorydomain, dmcategoryservice, $timeout, messageDialogBoxService) {
        super('dmcategory', dataService, $state, $stateParams, $q, $scope,
            dmcategorydomain, dmcategoryservice, $timeout, messageDialogBoxService);

        this.scope = $scope;
        this.activate();

        this.domain.resetDomain();
    }
    activate() {
        super.activate();
    }
}

export default DMCategoryStateController;