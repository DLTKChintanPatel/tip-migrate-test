// LINT_TAG 6E85DF78B46CBDD7FE2375F07CCD668F47601790C8A2A4A6B51F87A9C754643B
'use strict';

class viewAllocationsListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getViewAllocationQueryList(params) {
        return this.dataService.getViewAllocationQueryList(params).then(result => result.data);
    }

    getMaterialExpirViewOverrideList(params) {
        return this.dataService.getMaterialExpirViewOverrideList(params).then(result => result.data);
    }

    massUpdateViewAllocationList(params) {
        return this.dataService.massUpdateViewAllocationList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new viewAllocationsListService( dataService );
    }
}

viewAllocationsListService.factory.$inject = [ 'dataService' ];
export default viewAllocationsListService;
