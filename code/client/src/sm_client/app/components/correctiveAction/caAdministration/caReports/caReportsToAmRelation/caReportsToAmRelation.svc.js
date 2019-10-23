// LINT_TAG DDD23A1A5E9145FDB6CE9B2E9E8AAB5F2994B2147D5409DFDF9CCA3BC7308ABD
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