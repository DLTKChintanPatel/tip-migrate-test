// LINT_TAG 4659E039C8ED833B114E8ACF5026971E84A4A73F01460D3A59AAD2608162EDC2
'use strict';
import $log from 'hlog';
import RiParametersController from '../../riParameters.controller';

class GeneralController extends RiParametersController {
    constructor(generalService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("riGeneralSampling", generalService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.generalService = generalService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});

        this.ncStatusRateOptions = ['WA','WCL','CLS'];
    }

}

export default GeneralController;
