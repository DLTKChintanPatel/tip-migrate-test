// LINT_TAG 2077CBD3D84B3CFB85B1BE1E6EA698AEE84022D09619E84B3E3FCD1F455066F7
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class CriteriaController extends RiParametersController {
    constructor(criteriaService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("criteria", criteriaService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.criteriaService = criteriaService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
    }

}

export default CriteriaController;
