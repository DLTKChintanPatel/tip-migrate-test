// LINT_TAG 10A5A5F37DD403DEEF63690B31DE40F4C23C31377C8C03082CB20DD15DEC122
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