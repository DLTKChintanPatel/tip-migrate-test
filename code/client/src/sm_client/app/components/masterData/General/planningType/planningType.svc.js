// LINT_TAG C8A8B645CCAE431DDE4AF1ABE5D7A883DE0DCA7A32278F0BB56CE8882F95CBF4
'use strict';

class PlanningTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivatePlanningType(params) {
        return this.dataService.saveOrUpdatePlanningType(params).then(result => result.data);
    }

    listPlanningTypes(params) {
        return this.dataService.listPlanningTypes(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PlanningTypeService( dataService );
    }
}

PlanningTypeService.factory.$inject = [ 'dataService' ];
export default PlanningTypeService;