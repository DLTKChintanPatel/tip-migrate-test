// LINT_TAG 829DE05A618A4FF26345B53CF7F8AEB074DCCD09329454022BB7662B5212921B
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