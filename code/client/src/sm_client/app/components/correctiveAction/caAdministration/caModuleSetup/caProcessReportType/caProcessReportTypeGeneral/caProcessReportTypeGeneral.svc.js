// LINT_TAG B521E8E9DAE51AA166F050917865C4980A352205554201F070D9A41053D56213
'use strict';

class CaProcessReportTypeGeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CaProcessReportTypeGeneralService(dataService);
    }
}

CaProcessReportTypeGeneralService.factory.$inject = ['dataService'];
export default CaProcessReportTypeGeneralService;