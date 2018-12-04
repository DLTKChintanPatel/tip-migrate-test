// LINT_TAG E639B25FBC2E76270DB410C103EF7B18B9A124D0E07281F687023D8CE4D3307F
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
        this.sampMthdDfltOptions = angular.copy(this.domain.methodList.map(method => method.planCode));
        this.inspLevelDfltOptions = angular.copy(this.domain.inspectionLevelList.map(level => level.inspectionLevel)); // TODO:  need to filter
        this.asSampMthdDfltOptions = angular.copy(this.domain.methodList.map(method => method.planCode));
        this.riDfltInspLevelOptions = angular.copy(this.domain.inspectionLevelList.map(level => level.inspectionLevel)); // TODO:  need to filter
    }

}

export default DefaultController;
