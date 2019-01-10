// LINT_TAG C5B45DC5BD01E652B2726A496FA62192B498FFC381F6CA153CD8B957A42D020F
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
