// LINT_TAG CD2DF3B0770C51A7CEC0919C48AF1AD8BC2D5DD8ACFACB1C3818A8707DEAC40
'use strict';
import $log from 'hlog';

class riFaiQueryService {
    constructor ( dataService ) {
        $log.info( "riFaiQueryService" );
        this.dataService = dataService;
    }

    queryRiFai ( params ) {
        return this.dataService.queryRiFai( params ).then( result => result.data );
    }

    getRiSetup ( param1 ) {
        return this.dataService.getRiSetup( param1 ).then( result => result.data );
    }

    getSiPwAdmin ( param1 ) {
        return this.dataService.getSiPwAdmin( param1 ).then( result => result.data );
    }

    // getIpTypeList () {
    //     return this.dataService.getIPTypeList().then( result => result.data );
    // }

    static factory ( dataService ) {
        return new riFaiQueryService( dataService );
    }
}

riFaiQueryService.factory.$inject = [ 'dataService' ];
export default riFaiQueryService;
