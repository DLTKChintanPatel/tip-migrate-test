// LINT_TAG D5D9F1DC3A912E0B46EB88FFF1789E622D6BFEA7F62B65468577A425FB5CBFBC
'use strict';

class ApqProcessingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getApqTaskPlanList( params ) {
        return this.dataService.getApqTaskPlanList( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new ApqProcessingService( dataService );
    }
}

ApqProcessingService.factory.$inject = [ 'dataService' ];
export default ApqProcessingService;
