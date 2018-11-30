// LINT_TAG 71803B2C08987431609107FCC7E8891DB62B1B7BACBBD67EB4A41B78126934E1
'use strict';

class RiClauseQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    listClauseCodes(params) {
        return this.dataService.listClauseCodes(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiClauseQueryService( dataService );
    }
}

RiClauseQueryService.factory.$inject = [ 'dataService' ];
export default RiClauseQueryService;