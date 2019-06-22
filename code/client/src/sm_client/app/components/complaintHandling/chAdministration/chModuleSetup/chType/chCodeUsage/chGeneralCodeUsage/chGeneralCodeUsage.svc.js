// LINT_TAG FDDEB4F0BF8308AD1AFB97B5482B6E4396498AC43360CEE943C395138EBBF6B5
'use strict';

class ChGeneralCodeUsageService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ChGeneralCodeUsageService(dataService);
    }
}

ChGeneralCodeUsageService.factory.$inject = ['dataService'];
export default ChGeneralCodeUsageService;