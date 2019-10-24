// LINT_TAG DE4392148B6667712F0CBD6B28C571B18BB949787595F19796BE66745C983A6B
'use strict';

class CaReportsToAmRelationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CaReportsToAmRelationService(dataService);
    }
}

CaReportsToAmRelationService.factory.$inject = [ 'dataService' ];
export default CaReportsToAmRelationService;