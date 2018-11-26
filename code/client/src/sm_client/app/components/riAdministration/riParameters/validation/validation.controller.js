// LINT_TAG C763BB7C12A16819792F78444E5D9D4B9C2CE007EC052081FE6E49D12F6D1CC0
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
        this.validateOptions = ['O','L','V','N'];
        this.nmpOptions = ['N','M','P'];
    }

}

export default ValidationController;
