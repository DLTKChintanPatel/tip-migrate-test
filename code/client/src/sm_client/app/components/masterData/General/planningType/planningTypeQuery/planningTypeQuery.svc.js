// LINT_TAG 91B5B1D5F3C6B86FD23B1AA346F70B7FA40B7D17AD925791090D3D9DE2BA4BB8
'use strict';

class PlanningTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    listPlanningTypes(params) {
        return this.dataService.listPlanningTypes(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new PlanningTypeQueryService( dataService );
    }
}

PlanningTypeQueryService.factory.$inject = [ 'dataService' ];
export default PlanningTypeQueryService;