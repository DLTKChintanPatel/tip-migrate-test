'use strict';
import $log from 'hlog';

class faiQueryService {
    constructor ( dataService ) {
        $log.info( "faiQueryService" );
        this.dataService = dataService;
    }

    queryFai ( params ) {
        return this.dataService.queryFai( params ).then( result => result.data );
    }

    getIpSetup () {
        return this.dataService.getIpSetup().then( result => result.data );
    }

    getIpPwAdmin () {
        return this.dataService.getIPPwAdmin().then( result => result.data );
    }

    getIpTypeList () {
        return this.dataService.getIPTypeList().then( result => result.data );
    }

    static factory ( dataService ) {
        return new faiQueryService( dataService );
    }
}

faiQueryService.factory.$inject = [ 'dataService' ];
export default faiQueryService;
