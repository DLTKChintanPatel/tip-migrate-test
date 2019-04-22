// LINT_TAG 348CEF8E118589B46FD97994EA9879725F9852748AFDEC3DE0C2A0E71350D466
'use strict';

class PlanningTypeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    saveOrUpdatePlanningType(params) {
        return this.dataService.saveOrUpdatePlanningType(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new PlanningTypeFormViewService( dataService );
    }
}

PlanningTypeFormViewService.factory.$inject = [ 'dataService' ];
export default PlanningTypeFormViewService;
