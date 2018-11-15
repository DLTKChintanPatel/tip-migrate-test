// LINT_TAG 901D9337B71DDD6467C4B1A783FA6D8AD4F359D60751D747CC90E1597CE436A3
'use strict';

class CaTypeRelationsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CaTypeRelationsService(dataService);
    }
}

CaTypeRelationsService.factory.$inject = ['dataService'];
export default CaTypeRelationsService;