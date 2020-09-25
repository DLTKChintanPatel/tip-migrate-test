// LINT_TAG AD19E6A4A431725973C91103A61EC142CA1C9518537876E12DC7C681220ABC3C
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