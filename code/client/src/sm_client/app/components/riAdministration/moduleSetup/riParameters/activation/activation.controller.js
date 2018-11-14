// LINT_TAG 33BFDE0042F1F79D6E1046017E5176DDA11122FDBDD2E4A9FBD9B4D09DBD7755
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class ActivationController extends RiParametersController {
    constructor(activationService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("activation",activationService, dataService, $state, riParametersDomain, $stateParams, $q, $scope,$timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.activationService = activationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {
        });
        
    }
}

export default ActivationController;
