// LINT_TAG 5A2BC3D366A8987495164E30645BA3611F2697FE9A67BE45574D038846916DB2
'use strict';
import $log from 'hlog';
import CACategoryController from './caCategory.controller';

class CACategoryStateController extends CACategoryController {
    constructor(dataService, cacategorydomain, cacategoryservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('cacategory', dataService, cacategorydomain, cacategoryservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default CACategoryStateController;