// LINT_TAG 41035DA3D77A1DD56EEA82E372970CC781B4CE3B7B719C27FBD03BD81A9915FC
'use strict';
import $log from 'hlog';
import PlanningTypeController from '../planningType.controller'
// import { CONNREFUSED } from 'dns';

class PlanningTypeQueryController extends PlanningTypeController {
    constructor(planningTypeQueryService, dataService, $state, planningTypeDomain, $stateParams, $q, $scope, $location, $timeout, planningTypeService, messageDialogBoxService) {
        super("planningTypeQuery", planningTypeService, dataService, $state, planningTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.planningTypeQueryService = planningTypeQueryService;
        this.parentScope = $scope.$parent;
    } 

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.query = {
            active: true
        };
    }

    query() {
        this.domain.jumpToListTab = 1;
        super.populatePlanningTypeList();
    } 
}

export default PlanningTypeQueryController;
