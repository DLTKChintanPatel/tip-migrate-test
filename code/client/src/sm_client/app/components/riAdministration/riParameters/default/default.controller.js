// LINT_TAG 979AE4BE331C3C63AA418A7B067788B17C26DF45409907826C037AE22EBDBE3F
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
        this.sampMthdDfltOptions = []; // TODO:
        this.inspLevelDfltOptions = []; // TODO:
        this.asSampMthdDfltOptions = []; // TODO:
        this.riDfltInspLevelOptions = []; // TODO:
    }

}

export default DefaultController;
