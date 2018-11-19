// LINT_TAG 9CDDBE151ABA2B114802A6150DF3A50226CBC23DEAE3696DC3A5B5E3CECB0382
'use strict';

class CaProcessReportTypeIntroductionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CaProcessReportTypeIntroductionService(dataService);
    }
}

CaProcessReportTypeIntroductionService.factory.$inject = ['dataService'];
export default CaProcessReportTypeIntroductionService;