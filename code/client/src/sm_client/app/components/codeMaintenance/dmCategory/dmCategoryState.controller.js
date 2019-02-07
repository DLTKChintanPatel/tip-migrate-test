'use strict';

import DMCategoryController from './dmCategory.controller';

class DMCategoryStateController extends DMCategoryController {
    constructor(dataService, $state, $q, $scope,
        dmcategorydomain, dmcategoryservice, $timeout, messageDialogBoxService) {

        super('dmcategory', dataService, $state, $q, $scope,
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