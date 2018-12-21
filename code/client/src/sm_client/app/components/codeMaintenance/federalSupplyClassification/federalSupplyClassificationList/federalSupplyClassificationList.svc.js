// LINT_TAG AAF61ED5123375284C9308190BEB4846CF17CE2FB4ABD352D9E0951A8F117135
'use strict';

class federalSupplyClassificationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new federalSupplyClassificationListService( dataService );
    }
}

federalSupplyClassificationListService.factory.$inject = [ 'dataService' ];
export default federalSupplyClassificationListService;
