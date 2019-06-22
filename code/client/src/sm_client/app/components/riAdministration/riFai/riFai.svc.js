// LINT_TAG 3552013DF2EF765A819789DE9134F1B365359775954B3A20A7953C4E354BB2C9
'use strict';
import $log from 'hlog';

class riFaiService {
    constructor ( dataService ) {
        $log.info( "riFaiService" );
        this.dataService = dataService;
    }

    getRiFaiTransact ( params ) {
        return this.dataService.getRiFaiTransact( params ).then( result => result.data );
    }

    
    // service not useable, just a placeholder

    static factory ( dataService ) {
        return new riFaiService( dataService );
    }
}

riFaiService.factory.$inject = [ 'dataService' ];
export default riFaiService;
