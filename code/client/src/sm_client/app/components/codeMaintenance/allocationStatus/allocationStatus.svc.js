// LINT_TAG 9F5002A3BECC9E875F75B14F93F005ABAD54475E39FF158E8AF5F2A56A0FC75E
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
