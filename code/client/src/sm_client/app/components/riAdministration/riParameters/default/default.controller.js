// LINT_TAG 6EAC93C504E1F422BF893A71727B09A6CB997B33098E29E189DB09E84588F25E
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class DefaultController extends RiParametersController {
    constructor(defaultService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("default", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.defaultService = defaultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_SETUP_LOADED', () => {
            this.loadOptions();
        });
        this.loadOptions();
    }

    loadOptions() {
        this.inspTypeDfltOptions = ['F', 'L', 'P', 'E'];
        this.recOrPartPriorOptions = ['R', 'P']; // WR-VI-35484-0077.05
        // Legacy has R,P,N for recOrPartPriorOptions. if the database has N value, then what should I show?
        this.sampMthdDfltOptions = angular.copy(this.domain.methodList.map(method => method.planCode));
        this.inspLevelDfltOptions = angular.copy(this.domain.inspectionLevelList
            .filter(level => level.planCode == this.domain.currentSelectedRevision.sampMthdDflt)
            .map(level => level.inspectionLevel));
        this.asSampMthdDfltOptions = angular.copy(this.domain.methodList.map(method => method.planCode));
        this.riDfltInspLevelOptions = angular.copy(this.domain.inspectionLevelList
            .filter(level => level.planCode == this.domain.currentSelectedRevision.asSampMthdDflt)
            .map(level => level.inspectionLevel));
    }

    changeSampleMethod(){
        this.inspLevelDfltOptions = angular.copy(this.domain.inspectionLevelList
            .filter(level => level.planCode == this.domain.currentSelectedRevision.sampMthdDflt)
            .map(level => level.inspectionLevel));
    }

    changeAsSampleMethod(){
        this.riDfltInspLevelOptions = angular.copy(this.domain.inspectionLevelList
            .filter(level => level.planCode == this.domain.currentSelectedRevision.asSampMthdDflt)
            .map(level => level.inspectionLevel));
    }

}

export default DefaultController;
