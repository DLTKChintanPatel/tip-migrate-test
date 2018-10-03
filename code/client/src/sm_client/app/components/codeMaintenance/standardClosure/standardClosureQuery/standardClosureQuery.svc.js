// LINT_TAG 998FCCAC5A3F790EA62F9E0B80E1E7F2713AD563EFD71387E53D287B7CCDD20A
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