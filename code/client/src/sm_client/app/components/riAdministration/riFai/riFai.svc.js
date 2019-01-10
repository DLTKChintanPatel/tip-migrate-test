// LINT_TAG B3EF77275D7122BBBACFE6A1AD4EA0C4D0C81DD4DB70F625A36A786FB1B10987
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
