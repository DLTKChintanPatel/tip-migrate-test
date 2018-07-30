'use strict';
import $log from 'hlog';

class PartGroupToCommonQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    findPartGroupList ( params ) {
        return this.dataService.findPartGroupList( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new PartGroupToCommonQueryService( dataService );
    }
}

PartGroupToCommonQueryService.factory.$inject = [ 'dataService' ];
export default PartGroupToCommonQueryService;

