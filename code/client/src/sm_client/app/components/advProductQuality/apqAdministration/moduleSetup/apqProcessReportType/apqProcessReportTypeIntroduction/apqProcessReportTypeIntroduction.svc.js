// LINT_TAG 829DE05A618A4FF26345B53CF7F8AEB074DCCD09329454022BB7662B5212921B
'use strict';

class ApqProcessReportTypeIntroductionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ApqProcessReportTypeIntroductionService(dataService);
    }
}

ApqProcessReportTypeIntroductionService.factory.$inject = ['dataService'];
export default ApqProcessReportTypeIntroductionService;