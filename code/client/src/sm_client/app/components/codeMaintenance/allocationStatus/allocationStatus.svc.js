// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';

class AllocationStatusService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateAllocationStatusRecord(params) {
        return this.dataService.saveOrUpdateAllocationStatus(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new AllocationStatusService( dataService );
    }
}

AllocationStatusService.factory.$inject = [ 'dataService' ];
export default AllocationStatusService;
