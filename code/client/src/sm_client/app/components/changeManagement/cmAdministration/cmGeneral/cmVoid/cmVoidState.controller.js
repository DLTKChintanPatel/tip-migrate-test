// LINT_TAG 706F492AEE1A860887A088DE6CEB236A25F8EA77A810A415CD7C3E1A7633A5D3
'use strict';
import $log from 'hlog';
import CmVoidController from './cmVoid.controller';

class CmVoidStateController extends CmVoidController {
    constructor(dataService, cmvoiddomain, cmvoidservice, $state, $stateParams, $q, $scope, $timeout) {
        super('cmVoid', dataService, cmvoiddomain, cmvoidservice, $state, $stateParams, $q, $scope, $timeout);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default CmVoidStateController;