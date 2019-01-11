// LINT_TAG C23FE35EE6C0DBBE36EFFD95128CA1AFEF23E6BAE050601A94D250683DED89F3
'use strict';
import SampleMethodController from './sampleMethod.controller'

class SampleMethodStateController extends SampleMethodController {
    constructor(dataService, sampleMethodDomain, sampleMethodService, $state, $stateParams, $q, $scope, $timeout) {
        super('sampleMethod', sampleMethodService, dataService, $state, sampleMethodDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default SampleMethodStateController;
