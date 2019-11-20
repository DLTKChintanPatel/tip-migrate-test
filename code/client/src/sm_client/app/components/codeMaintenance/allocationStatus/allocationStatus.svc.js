// LINT_TAG 8D5948FEAB87EA7B16F1D3FA1D724E1DCD92D44154D31654D9207EBB9F153A33
'use strict';

class AllocationStatusService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateAllocationStatusRecord(params) {
        return this.dataService.deactivateOrActivateAllocationStatus(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new AllocationStatusService( dataService );
    }
}

AllocationStatusService.factory.$inject = [ 'dataService' ];
export default AllocationStatusService;
