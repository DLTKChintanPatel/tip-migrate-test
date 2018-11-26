// LINT_TAG 7792B336FD0D1B9CC126F568708D4CF9A788441CE659720FDF0CE7DA0A9B4313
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
        this.checkBoxes = [
            'insertAutoSamp',
            'allowAllNcSamp',
            'activateSamplingOverride',
        ];
        this.ncStatusRateOptions = ['WA','WCL','CLS'];
    }

}

export default GeneralController;
