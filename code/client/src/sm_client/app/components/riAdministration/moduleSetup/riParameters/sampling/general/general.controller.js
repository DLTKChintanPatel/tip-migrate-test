// LINT_TAG 9609E6A15133789BBDD81EA3F5AF5E7CC1D54DFB65AAE5FD41579D033A0E7424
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
