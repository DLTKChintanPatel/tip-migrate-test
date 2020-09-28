// LINT_TAG F642E4F0629E6659D6C251D3999587CD73A6353201D75F5C530FC89E2559E76B
'use strict';
import $log from 'hlog';
import APQVoidController from './apqVoid.controller';

class APQVoidStateController extends APQVoidController {
    constructor(dataService, apqvoiddomain, apqvoidservice, $state, $stateParams, $q, $scope, $timeout) {
        super('apqVoid', dataService, apqvoiddomain, apqvoidservice, $state, $stateParams, $q, $scope, $timeout);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default APQVoidStateController;