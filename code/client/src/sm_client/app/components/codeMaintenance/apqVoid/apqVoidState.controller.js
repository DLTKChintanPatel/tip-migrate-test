// LINT_TAG 2A247FB53DED6CF61BD3EF8FF211399CAE2AC15B66918014DE32B46C558D2D83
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