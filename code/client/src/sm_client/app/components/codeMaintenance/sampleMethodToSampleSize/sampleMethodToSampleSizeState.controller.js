// LINT_TAG 5EF0158A28F4632B6A2A5510D4D35CC8FA51AA82104172C598215EC69CF257DE
'use strict';
import SampleMethodToSampleSizeController from './sampleMethodToSampleSize.controller'

class SampleMethodToSampleSizeStateController extends SampleMethodToSampleSizeController {
    constructor(dataService, sampleMethodToSampleSizeDomain, sampleMethodToSampleSizeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('sampleMethodToSampleSize', sampleMethodToSampleSizeService, dataService, $state, sampleMethodToSampleSizeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default SampleMethodToSampleSizeStateController;
