// LINT_TAG C9260741ACAF32AC7576E8B44D210182C3B34AFFD0C29E1B72D3DF0856119515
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
