'use strict';
import $log from 'hlog';

class faiInspectService {
    constructor ( dataService ) {
        $log.info( "faiInspectService" );
        this.dataService = dataService;
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    saveFirstReceipt( params ) {
        return this.dataService.saveFirstReceipt( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new faiInspectService( dataService );
    }
}

faiInspectService.factory.$inject = [ 'dataService' ];
export default faiInspectService;
