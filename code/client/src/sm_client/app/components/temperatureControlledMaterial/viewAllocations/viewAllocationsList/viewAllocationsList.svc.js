// LINT_TAG 60F901A5CE810FE5BC72AD80D784CC222FDCFA989B885341359E61F250C37281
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

    static factory ( dataService ) {
        return new viewAllocationsListService( dataService );
    }
}

viewAllocationsListService.factory.$inject = [ 'dataService' ];
export default viewAllocationsListService;
