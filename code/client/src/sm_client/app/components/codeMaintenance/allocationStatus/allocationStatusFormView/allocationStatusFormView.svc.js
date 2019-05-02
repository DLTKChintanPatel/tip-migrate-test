// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';

class AllocationStatusFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateAllocationStatus(params) {
        return this.dataService.saveOrUpdateAllocationStatus(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new AllocationStatusFormViewService( dataService );
    }
}

AllocationStatusFormViewService.factory.$inject = [ 'dataService' ];
export default AllocationStatusFormViewService;
