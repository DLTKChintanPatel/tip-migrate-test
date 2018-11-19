// LINT_TAG 5F09CBCA8A041879C96845CBCE4AF7AA384E2E2693DBAA7DA92F1B401E4FB76F
'use strict';
import $log from 'hlog';
import RiParametersController from '../../riParameters.controller';

class AutomaticSamplingController extends RiParametersController {
    constructor(automaticSamplingService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("automaticSampling", automaticSamplingService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.automaticSamplingService = automaticSamplingService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
        this.checkBoxes = [
            'z14StopSampling',
            'lockoutZCritAql',
            'lockoutZCritInspLevel',
        ];
        this.riInitAutoLevelOptions = [];
        this.z14InitSampLvlOptions = ['Z14R', 'Z14N', 'Z14T'];
        this.initMinorSampLvl1916Options = [];
        this.initMajorSampLvl1916Options = [];
    }

}

export default AutomaticSamplingController;
