// LINT_TAG F642E4F0629E6659D6C251D3999587CD73A6353201D75F5C530FC89E2559E76B
'use strict';
import $log from 'hlog';
import RSKVoidController from './rskVoid.controller';

class RSKVoidStateController extends RSKVoidController {
    constructor(dataService, rskvoiddomain, rskvoidservice, $state, $stateParams, $q, $scope, $timeout) {
        super('rskVoid', dataService, rskvoiddomain, rskvoidservice, $state, $stateParams, $q, $scope, $timeout);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default RSKVoidStateController;