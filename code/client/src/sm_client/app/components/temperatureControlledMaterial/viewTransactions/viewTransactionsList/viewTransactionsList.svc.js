// LINT_TAG AAB80008925C6A1E94C6C90FFC27581E28F2D96E1687BC1B4734F4296C780AAD
'use strict';

class viewTransactionsListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    queryClassSchedule( params ) {
        return this.dataService.queryClassSchedule(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new viewTransactionsListService( dataService );
    }
}

viewTransactionsListService.factory.$inject = [ 'dataService' ];
export default viewTransactionsListService;
