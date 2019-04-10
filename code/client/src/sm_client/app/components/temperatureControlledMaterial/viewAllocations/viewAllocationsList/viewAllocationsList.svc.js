// LINT_TAG AAB80008925C6A1E94C6C90FFC27581E28F2D96E1687BC1B4734F4296C780AAD
'use strict';

class viewAllocationsListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getViewAllocationQueryList(params) {
        return this.dataService.getViewTransactionQueryList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new viewAllocationsListService( dataService );
    }
}

viewAllocationsListService.factory.$inject = [ 'dataService' ];
export default viewAllocationsListService;
