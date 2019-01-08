// LINT_TAG 463903B049EE41C385174D1DE70BAB7E4A8DFCD87A257CB4467EB6F5CF3D2741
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
