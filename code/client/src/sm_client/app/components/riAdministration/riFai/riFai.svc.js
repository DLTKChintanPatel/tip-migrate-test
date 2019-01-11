// LINT_TAG B366ECAE1CF00693AB75EA1B0A4DD580D611F90442702B5F401235C6DC4880D6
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
