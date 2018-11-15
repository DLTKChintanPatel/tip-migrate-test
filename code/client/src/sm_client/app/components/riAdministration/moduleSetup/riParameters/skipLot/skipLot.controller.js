// LINT_TAG 5E7892A4D73658F7C4116C28E527964B3E9B68231D5EEB71F832135F0E0FE697
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class SkipLotController extends RiParametersController {
    constructor(skipLotService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("skipLot", skipLotService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.skipLotService = skipLotService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
    }

}

export default SkipLotController;
