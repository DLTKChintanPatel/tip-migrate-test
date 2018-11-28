// LINT_TAG B411EFE824EA462571CC8A1564DB8AB6EFB92E622EC307DD16FC9861F7A74A0E
'use strict';

class CriteriaService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CriteriaService(dataService);
    }
}

CriteriaService.factory.$inject = ['dataService'];
export default CriteriaService;
