// LINT_TAG 51E6A495CE9273BD3203120CB4B86AEED1AD8BC7E9204504F0DF2D3E1A596EEC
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
