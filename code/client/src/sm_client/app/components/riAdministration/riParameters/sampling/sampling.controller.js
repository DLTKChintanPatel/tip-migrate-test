// LINT_TAG 6036995FFC6E7CCDAD493E6BB2D08AE344ECB80835D198EEA60696D4A209BE39
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class SamplingController extends RiParametersController {
    constructor(samplingService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("sampling", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.samplingService = samplingService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

    }

}

export default SamplingController;
