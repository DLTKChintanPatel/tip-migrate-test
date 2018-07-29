'use strict';
import $log from 'hlog';

class ProcessToCommonQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    findProcessCodeList ( params ) {
        return this.dataService.findProcessCodeList( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new ProcessToCommonQueryService( dataService );
    }
}

ProcessToCommonQueryService.factory.$inject = [ 'dataService' ];
export default ProcessToCommonQueryService;

