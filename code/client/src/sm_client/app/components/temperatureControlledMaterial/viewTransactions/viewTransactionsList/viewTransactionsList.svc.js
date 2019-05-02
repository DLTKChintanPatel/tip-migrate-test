// LINT_TAG 5D78AD780AE8DDF2A47FF6D2152840951C350427C6CA3B08681BE8F938948BEF
'use strict';

class viewTransactionsListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getViewTransactionQueryList(params) {
        return this.dataService.getViewTransactionQueryList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new viewTransactionsListService( dataService );
    }
}

viewTransactionsListService.factory.$inject = [ 'dataService' ];
export default viewTransactionsListService;
