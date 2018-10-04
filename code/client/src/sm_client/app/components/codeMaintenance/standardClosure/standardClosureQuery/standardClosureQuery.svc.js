// LINT_TAG 4A479E422DBCA975AAB1418A70EFAD1B1B868391D10AC888E790DC6B95AC7B54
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