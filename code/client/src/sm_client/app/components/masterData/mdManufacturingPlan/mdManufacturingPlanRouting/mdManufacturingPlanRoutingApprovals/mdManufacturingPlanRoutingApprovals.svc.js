// LINT_TAG D7BDA2DC9996DC6A880C5F0496F8A4EE4E2465D1F79528639B42059FE29154C9
'use strict';

class MdManufacturingPlanRoutingApprovalsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    static factory ( dataService ) {
        return new MdManufacturingPlanRoutingApprovalsService( dataService );
    }
}

MdManufacturingPlanRoutingApprovalsService.factory.$inject = [ 'dataService' ];
export default MdManufacturingPlanRoutingApprovalsService;