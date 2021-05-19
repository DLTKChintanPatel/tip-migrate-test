// LINT_TAG 66323E70AAAFD84166D1BAADF30BE8666CBFFCC0F036ED2B2A9D42287486B7C1
'use strict';

class FmeProcessReportTypeGeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new FmeProcessReportTypeGeneralService(dataService);
    }
}

FmeProcessReportTypeGeneralService.factory.$inject = [ 'dataService' ];
export default FmeProcessReportTypeGeneralService;