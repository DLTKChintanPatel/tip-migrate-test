// LINT_TAG 6DD5B9B2EEBB7305D991542A5B69CC8F946079DD4DB09FEF059A133266CABCC5
'use strict';

class CaReportsToChRelationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CaReportsToChRelationService(dataService);
    }
}

CaReportsToChRelationService.factory.$inject = [ 'dataService' ];
export default CaReportsToChRelationService;