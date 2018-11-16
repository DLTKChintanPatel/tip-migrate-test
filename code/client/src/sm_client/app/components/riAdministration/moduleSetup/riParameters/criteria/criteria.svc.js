// LINT_TAG 8E7DED6068D267A67D42E584F823C62AADC89787D9B416F0C8931CA6DB1C5D97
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
