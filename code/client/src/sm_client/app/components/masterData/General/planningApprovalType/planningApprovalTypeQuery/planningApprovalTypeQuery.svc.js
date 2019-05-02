// LINT_TAG 82A07327231E3BC25DFECB3F755087DA5F3D1705136AD5A967E8DEC91ADF817F
'use strict';

class PlanningApprovalTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getPlanningApprovalTypeList(params) {
        //TODO
        return this.dataService.getDmCategoryList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new PlanningApprovalTypeQueryService( dataService );
    }
}

PlanningApprovalTypeQueryService.factory.$inject = [ 'dataService' ];
export default PlanningApprovalTypeQueryService;