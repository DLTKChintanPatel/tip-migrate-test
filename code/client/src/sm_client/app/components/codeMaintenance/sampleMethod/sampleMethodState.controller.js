// LINT_TAG 7600ABAB6138E08AA5FF5D58C2C4F692D62DF36A23D117CB4605A84871B94C34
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
