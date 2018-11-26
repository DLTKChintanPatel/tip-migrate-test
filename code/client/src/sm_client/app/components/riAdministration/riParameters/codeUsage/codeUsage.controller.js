// LINT_TAG 258A6D64C261D08EA99A86E8674514791A0D7067BB080AD6CC201125738C36F8
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class CodeUsageController extends RiParametersController {
    constructor(codeUsageService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("codeUsage", codeUsageService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.codeUsageService = codeUsageService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;
        this.frcDefectCodeFailCritOptions = ['N','M','P'];
        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
    }

}

export default CodeUsageController;
