// LINT_TAG C6CA89CC30F6FEE94B94E85B682967A3708AD2D1CC3E8B0063042CF54AB3A0B9
'use strict';

class viewTransactionsListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getViewTransactionQueryList(params) {
        return this.dataService.getViewTransactionQueryList(params).then(result => result.data);
    }

    getMaterialExpirViewOverrideList(params) {
        return this.dataService.getMaterialExpirViewOverrideList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new viewTransactionsListService( dataService );
    }
}

viewTransactionsListService.factory.$inject = [ 'dataService' ];
export default viewTransactionsListService;
