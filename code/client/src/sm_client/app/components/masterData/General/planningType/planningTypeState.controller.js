// LINT_TAG 4AD01EF04DA39EA73BC81E08D9A5483C691E6814089914D590064C8148990544
'use strict';
import PlanningTypeController from './planningType.controller'

class PlanningTypeStateController extends PlanningTypeController {
    constructor(dataService, $state, planningTypeDomain, $stateParams, $q, $scope, $location, $timeout, planningTypeService, messageDialogBoxService) {
        super('planningType', planningTypeService, dataService, $state, planningTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default PlanningTypeStateController;