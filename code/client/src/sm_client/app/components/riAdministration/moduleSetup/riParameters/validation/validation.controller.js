// LINT_TAG CE58AD1C91BE8C2DF4AC69EDC6C8BD43EEBE34275D3F05459781DF4349E402BA
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class ValidationController extends RiParametersController {
    constructor(validationService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("validation", validationService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.validationService = validationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
    }

}

export default ValidationController;
