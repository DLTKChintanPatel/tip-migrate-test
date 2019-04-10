// LINT_TAG 2A245251CADDE5E9922AABB38552ACDBCDC115D7392F2F9D53C555056D287F7D
'use strict';

class viewAllocationsListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getViewAllocationQueryList(params) {
        return this.dataService.getViewAllocationQueryList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new viewAllocationsListService( dataService );
    }
}

viewAllocationsListService.factory.$inject = [ 'dataService' ];
export default viewAllocationsListService;
