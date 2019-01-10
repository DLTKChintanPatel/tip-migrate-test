// LINT_TAG 7E2E16D050F40A5F3BE0F2EB30538E08DC7DB8B3034F0FBBFDBC864B6743AA1D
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
