// LINT_TAG 865BD21215A2FBDF68ABFBEA5BA3292BC38488E52B8E56CF7EC5137C1742F022
'use strict';

class detectionControlQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new detectionControlQueryService( dataService );
    }
}

detectionControlQueryService.factory.$inject = [ 'dataService' ];
export default detectionControlQueryService;