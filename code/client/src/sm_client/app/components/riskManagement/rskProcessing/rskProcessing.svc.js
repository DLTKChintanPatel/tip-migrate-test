// LINT_TAG 63CFA8B1021B54F6A27AB49DF04C7815E375D19465F9C27520A20DFA2EC9C0C6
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
