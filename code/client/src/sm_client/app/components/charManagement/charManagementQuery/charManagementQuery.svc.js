// LINT_TAG BEF7571044A0D2441154AA827FB7FCDB6218FBA81CF9B48F0C994FA8865CA674
'use strict';

class CharManagementQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    queryCharManagement( params ) {
        return this.dataService.queryCharManagement( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new CharManagementQueryService( dataService );
    }
}

CharManagementQueryService.factory.$inject = [ 'dataService' ];
export default CharManagementQueryService;
