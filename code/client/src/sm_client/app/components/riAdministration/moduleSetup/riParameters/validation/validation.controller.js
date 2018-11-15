// LINT_TAG 2F643F73CE6C5A18E101590E9750FF552FB92458D4D2BE98C496517D190A9DFF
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
