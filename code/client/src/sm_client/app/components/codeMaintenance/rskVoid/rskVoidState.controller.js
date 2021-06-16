// LINT_TAG C00E33E7612EC3C4E45BE8D42573102195ACF7E236F94E42CF41D2440482DF00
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