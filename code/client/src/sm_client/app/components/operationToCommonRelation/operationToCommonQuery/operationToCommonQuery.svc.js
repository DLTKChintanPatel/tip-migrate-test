'use strict';
import $log from 'hlog';

class OperationToCommonQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getOperationCodeQueryResult ( params ) {
        return this.dataService.getOperationCodeQueryResult( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new OperationToCommonQueryService( dataService );
    }
}

OperationToCommonQueryService.factory.$inject = [ 'dataService' ];
export default OperationToCommonQueryService;

