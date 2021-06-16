// LINT_TAG 319F37AB2BAD73FCC89B474914BA2C729B7A75002B45D19683D0AEF6FC502C96
'use strict';

class RskProcessReportTypeIntroductionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RskProcessReportTypeIntroductionService(dataService);
    }
}

RskProcessReportTypeIntroductionService.factory.$inject = [ 'dataService' ];
export default RskProcessReportTypeIntroductionService;