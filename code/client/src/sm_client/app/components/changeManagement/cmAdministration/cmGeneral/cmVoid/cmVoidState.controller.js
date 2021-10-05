// LINT_TAG 8868167FFA078579017C9FABB2FD6F2FB594878EBA355E67D7D14D08030EB511
'use strict';
import $log from 'hlog';
import CmVoidController from './cmVoid.controller';

class CmVoidStateController extends CmVoidController {
    constructor(dataService, cmVoidDomain, cmVoidService, $state, $stateParams, $q, $scope, $timeout) {
        super('cmVoid', dataService, cmVoidDomain, cmVoidService, $state, $stateParams, $q, $scope, $timeout);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default CmVoidStateController;