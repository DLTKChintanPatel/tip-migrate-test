// LINT_TAG 83BFE7D936D5F7FC25EE9ACF59567588B8917B672FB577B445B41022A28701AB
'use strict';

class GTTransactionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GTTransactionService( dataService );
    
    
    }
    
}

GTTransactionService.factory.$inject = [ 'dataService' ];
export default GTTransactionService;
