// LINT_TAG D5D9F1DC3A912E0B46EB88FFF1789E622D6BFEA7F62B65468577A425FB5CBFBC
'use strict';

class RskProcessingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRskTaskPlanList( params ) {
        return this.dataService.getRskTaskPlanList( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new RskProcessingService( dataService );
    }
}

RskProcessingService.factory.$inject = [ 'dataService' ];
export default RskProcessingService;
