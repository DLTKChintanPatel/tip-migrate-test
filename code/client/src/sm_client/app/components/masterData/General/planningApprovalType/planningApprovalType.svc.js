// LINT_TAG 915168851248F6E138664D668BCE8E183E51249736F1EA245F58716891CF7904
'use strict';

class PlanningApprovalTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateApprovalType(params){
        return this.dataService.deleteOrReactivateGPlanningApprovalType(params).then(result => result.data);
    }

	
    static factory ( dataService ) {
        return new PlanningApprovalTypeService( dataService );
    }
}

PlanningApprovalTypeService.factory.$inject = [ 'dataService' ];
export default PlanningApprovalTypeService;
