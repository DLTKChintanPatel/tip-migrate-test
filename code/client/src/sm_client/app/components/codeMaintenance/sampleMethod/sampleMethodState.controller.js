// LINT_TAG 45C4BD46CDB4B9507A6E636BB4A774AA25AE9BECD58C0989BA4EB2C2AD16829D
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
