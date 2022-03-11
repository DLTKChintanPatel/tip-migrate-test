// LINT_TAG 6615DE21BE3F32956AA9ED1B0A7DEF24FF71BF204320B4DCB032855E6C4BE397
'use strict';
import $log from 'hlog';
import RiParametersController from '../../riParameters.controller';

class AutomaticSamplingController extends RiParametersController {
    constructor(automaticSamplingService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("automaticSampling", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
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
        this.riInitAutoLevelOptions = [];
        if (this.domain && this.domain.autoInspectionList) {
            this.riInitAutoLevelOptions = angular.copy(this.domain.autoInspectionList
                .filter(level => level.sampleType == 'AUTO')
                .map(level => {
                    return {
                        "label": level.autoLevel + (this.isNullOrEmpty(level.autoLevelDesc) ? "" : ' - ' + level.autoLevelDesc),
                        "level": level.autoLevel
                    };
                }));
            this.riInitAutoLevelOptions.sort((a, b) => (a.label > b.label) ? 1 : -1);
        }
        this.z14InitSampLvlOptions = [
            { "label": `Z14R - ${this.vari[0].Z14_REDUCED}`, "level": 'Z14R' },
            { "label": `Z14N - ${this.vari[0].Z14_NORMAL}`, "level": 'Z14N' },
            { "label": `Z14T - ${this.vari[0].Z14_TIGHTEN}`, "level": 'Z14T' }
        ];
        // this.z14InitSampLvlOptions = angular.copy(this.domain.inspectionLevelList
        //     .filter(level => level.planCode == 'Z14')
        //     .map(level => {
        //         return {
        //             "label": level.inspectionLevel + ' - ' + level.inspLevelName,
        //             "level": level.inspectionLevel
        //         };
        //     }));
        // Filter inspection level with '1916...' #WR-VI-35484-0073.03
        this.initMinorSampLvl1916Options = angular.copy(this.domain.inspectionLevelList
            .filter(level => level.planCode == '1916')
            .map(level => {
                return {
                    "label": level.inspectionLevel + ' - ' + level.inspLevelName,
                    "level": level.inspectionLevel
                };
            }));
        this.initMinorSampLvl1916Options.sort((a, b) => (a.label > b.label) ? 1 : -1);
        this.initMajorSampLvl1916Options = angular.copy(this.domain.inspectionLevelList
            .filter(level => level.planCode == '1916')
            .map(level => {
                return {
                    "label": level.inspectionLevel + ' - ' + level.inspLevelName,
                    "level": level.inspectionLevel
                };
            }));
        this.initMajorSampLvl1916Options.sort((a, b) => (a.label > b.label) ? 1 : -1);
    }
}

export default AutomaticSamplingController;
