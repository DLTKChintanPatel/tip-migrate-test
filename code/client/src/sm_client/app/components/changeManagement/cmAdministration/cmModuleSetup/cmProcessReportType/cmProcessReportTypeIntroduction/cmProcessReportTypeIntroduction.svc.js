// LINT_TAG 319F37AB2BAD73FCC89B474914BA2C729B7A75002B45D19683D0AEF6FC502C96
'use strict';

class CmProcessReportTypeIntroductionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CmProcessReportTypeIntroductionService(dataService);
    }
}

CmProcessReportTypeIntroductionService.factory.$inject = [ 'dataService' ];
export default CmProcessReportTypeIntroductionService;