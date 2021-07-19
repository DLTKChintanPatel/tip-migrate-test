// LINT_TAG D3B9B04BAA967427CA4DF73D7243278A32E85E41DFC0800AFC27FC479204C832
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
