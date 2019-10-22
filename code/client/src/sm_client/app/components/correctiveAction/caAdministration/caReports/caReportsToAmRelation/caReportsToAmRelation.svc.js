// LINT_TAG EC31F5D6B94216B0B7040701BC55FADDD1B9416DDE732069609258D6216A1537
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