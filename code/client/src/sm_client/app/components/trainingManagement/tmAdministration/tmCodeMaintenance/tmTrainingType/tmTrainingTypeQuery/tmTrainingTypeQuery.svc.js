// LINT_TAG 2B2E4C7044A06921934BF17835B5F5BB3AC7BC671B402330D03FF69746550C63
'use strict';

class tmTrainingTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmTrainingTypeQueryService( dataService );
    }
}

tmTrainingTypeQueryService.factory.$inject = [ 'dataService' ];
export default tmTrainingTypeQueryService;