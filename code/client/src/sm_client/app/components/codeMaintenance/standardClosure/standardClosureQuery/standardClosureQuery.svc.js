// LINT_TAG 32E5C7A10AFC49620AC362D5A4C18E0B7A0AD8A13BD778D1A1A9B225E60126C
'use strict';

class standardClosureQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardClosureQueryService( dataService );
    }
}

standardClosureQueryService.factory.$inject = [ 'dataService' ];
export default standardClosureQueryService;