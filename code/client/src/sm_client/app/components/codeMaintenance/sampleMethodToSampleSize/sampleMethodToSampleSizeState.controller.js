// LINT_TAG BC5FD2996E632948A5FCD325B05D905923D159C86D5A6AD3D6826501B7F08919
'use strict';
import SampleMethodToSampleSizeController from './sampleMethodToSampleSize.controller'

class SampleMethodToSampleSizeStateController extends SampleMethodToSampleSizeController {
    constructor(dataService, sampleMethodToSampleSizeDomain, sampleMethodToSampleSizeService, $state, $stateParams, $q, $scope, $timeout) {
        super('sampleMethodToSampleSize', sampleMethodToSampleSizeService, dataService, $state, sampleMethodToSampleSizeDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default SampleMethodToSampleSizeStateController;
