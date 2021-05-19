// LINT_TAG BF7603D1F2C9AD813CCDA6624530A5A3BFA805C889DB102D82378096B3D89658
'use strict';
import $log from 'hlog';
import FMEVoidController from './fmeVoid.controller';

class FMEVoidStateController extends FMEVoidController {
    constructor(dataService, fmevoiddomain, fmevoidservice, $state, $stateParams, $q, $scope, $timeout) {
        super('fmeVoid', dataService, fmevoiddomain, fmevoidservice, $state, $stateParams, $q, $scope, $timeout);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default FMEVoidStateController;