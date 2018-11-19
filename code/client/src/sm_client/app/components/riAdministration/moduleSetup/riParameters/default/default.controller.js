// LINT_TAG A198F1CEB1FCF5B571BA429632AA6FA4DE35F836EABA5E6B1577AC0ACCCFA5B0
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class DefaultController extends RiParametersController {
    constructor(defaultService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("default", defaultService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.defaultService = defaultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
        this.inspTypeDfltOptions = ['F','L','P','E'];
        this.recOrPartPriorOptions = ['R', 'P', 'N'];
    }

}

export default DefaultController;
