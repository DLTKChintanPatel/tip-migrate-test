// LINT_TAG 891C5F15657D3669F909B78E49944FD34911003BB4E8E115FAC6DC0246417644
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
