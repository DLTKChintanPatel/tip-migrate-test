// LINT_TAG 2E370D86913D623B47AFDC4AEBE104592C682BD5978DE5CCCE9ED438CF961223
'use strict';

class correctiveActionCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new correctiveActionCodeListService( dataService );
    }
}

correctiveActionCodeListService.factory.$inject = [ 'dataService' ];
export default correctiveActionCodeListService;