// LINT_TAG 996E3862C3DF3122895D2AAA0A5E0CDFA3E29DF2014CC655343E65D6B5539D4F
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
