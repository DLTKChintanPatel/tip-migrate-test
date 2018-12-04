// LINT_TAG D2D835644FFEA701A2011991EEC0ADB1B7CB6C01C41ACDA7E9A0DD3EB8555AA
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
        this.riInitAutoLevelOptions = angular.copy(this.domain.methodList.map(method => method.planCode));
        this.z14InitSampLvlOptions = ['Z14R', 'Z14N', 'Z14T'];
        // Filter inspection level with '1916...' #WR-VI-35484-0073.03
        this.initMinorSampLvl1916Options = angular.copy(this.domain.inspectionLevelList.filter(level => level.planCode == '1916').map(level => level.inspectionLevel));
        this.initMajorSampLvl1916Options = angular.copy(this.domain.inspectionLevelList.filter(level => level.planCode == '1916').map(level => level.inspectionLevel));
    }

}

export default AutomaticSamplingController;
