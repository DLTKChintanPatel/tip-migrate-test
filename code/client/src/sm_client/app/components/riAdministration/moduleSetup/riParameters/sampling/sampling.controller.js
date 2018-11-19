// LINT_TAG F0532CCB40F1D1DC111CBBE21C044C98347ED1BB50675236A627CB6FD375952E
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
