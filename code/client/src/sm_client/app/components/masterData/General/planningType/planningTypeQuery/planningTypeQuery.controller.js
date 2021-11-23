// LINT_TAG 6E63FF06150429ADFA8A266A1672B5B5E3185A9B66CF7513D8A5B7EFBD1F7285
'use strict';
import $log from 'hlog';
import PlanningTypeController from '../planningType.controller';
// import { CONNREFUSED } from 'dns';

class PlanningTypeQueryController extends PlanningTypeController {
    constructor(planningTypeQueryService, dataService, $state, planningTypeDomain, $stateParams, $q, $scope, $location, $timeout, planningTypeService, messageDialogBoxService) {
        super("planningTypeQuery", planningTypeService, dataService, $state, planningTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.planningTypeQueryService = planningTypeQueryService;
        this.parentScope = $scope.$parent;
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.query = {
            "active":        true,
            "usingChildren": false
        };
    }

    query() {
        this.domain.jumpToListTab = 1;
        super.populatePlanningTypeList();
    }
}

export default PlanningTypeQueryController;
