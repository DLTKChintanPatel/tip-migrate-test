// LINT_TAG 40B8C10F72F6FF6E3397FB3F0D826AF0EFC4963F02B45751F88E86DEF1EE28CB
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