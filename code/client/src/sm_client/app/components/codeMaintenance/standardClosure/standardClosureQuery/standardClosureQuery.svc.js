// LINT_TAG 837605A94B7E3AD8A4A891100F7415794301E16972D405E3155AE01345D55D54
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