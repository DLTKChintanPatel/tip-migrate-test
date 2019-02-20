// LINT_TAG 821FBAC97909E2804204F5A116DA6230EB7F643EDA643B4855E31B4E0670DBD3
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
        this.recOrPartPriorOptions = ['R', 'P', 'N'];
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
        this.valueChanged();
    }

    changeAsSampleMethod(){
        this.riDfltInspLevelOptions = angular.copy(this.domain.inspectionLevelList
            .filter(level => level.planCode == this.domain.currentSelectedRevision.asSampMthdDflt)
            .map(level => level.inspectionLevel));
        this.valueChanged();
    }

}

export default DefaultController;
