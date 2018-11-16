// LINT_TAG 8EE25F481537C9391BE6D932E8DCBA46BAD9633A8700FAF0259EB574BF5D7E4F
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class SamplingController extends RiParametersController {
    constructor(samplingService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("sampling", samplingService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.samplingService = samplingService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
    }

}

export default SamplingController;
