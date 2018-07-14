'use strict';
import $log from 'hlog';

class faiService {
    constructor ( dataService ) {
        $log.info( "faiService" );
        this.dataService = dataService;
    }

    // service not useable, just a placeholder

    static factory ( dataService ) {
        return new faiService( dataService );
    }
}

faiService.factory.$inject = [ 'dataService' ];
export default faiService;
