// LINT_TAG D6631740F626B701943D6F554E27D33FD2FCC5A708E83C17FDA36C78BE6CFEB4
'use strict';
import $log from 'hlog';
import RiParametersController from '../../riParameters.controller';

class AutomaticSamplingController extends RiParametersController {
    constructor(automaticSamplingService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("automaticSampling", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.automaticSamplingService = automaticSamplingService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_SETUP_LOADED', () => {
            this.loadOptions();
        });
        this.loadOptions();

        this.checkBoxes = [
            'z14StopSampling',
            'lockoutZCritAql',
            'lockoutZCritInspLevel',
        ];
    }

    loadOptions() {
        this.riInitAutoLevelOptions = angular.copy(this.domain.inspectionLevelList.filter(level => level.planCode == 'AUTO').map(level => level.inspectionLevel));
        this.z14InitSampLvlOptions = ['Z14R', 'Z14N', 'Z14T'];
        // Filter inspection level with '1916...' #WR-VI-35484-0073.03
        this.initMinorSampLvl1916Options = angular.copy(this.domain.inspectionLevelList.filter(level => level.planCode == '1916').map(level => level.inspectionLevel));
        this.initMajorSampLvl1916Options = angular.copy(this.domain.inspectionLevelList.filter(level => level.planCode == '1916').map(level => level.inspectionLevel));
    }

}

export default AutomaticSamplingController;
