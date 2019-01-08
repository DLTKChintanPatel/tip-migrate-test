// LINT_TAG ECBE2B5173CAA27DB47291F378A7D3B3B6262919C73074D9415135C95E9FA6EE
'use strict';
import $log from 'hlog';

class riFaiService {
    constructor ( dataService ) {
        $log.info( "riFaiService" );
        this.dataService = dataService;
    }

    // getRiFaiTransact ( params ) {
    //     return this.dataService.getRiFaiTransact( params ).then( result => result.data );
    // }

    
    // service not useable, just a placeholder

    static factory ( dataService ) {
        return new riFaiService( dataService );
    }
}

riFaiService.factory.$inject = [ 'dataService' ];
export default riFaiService;
