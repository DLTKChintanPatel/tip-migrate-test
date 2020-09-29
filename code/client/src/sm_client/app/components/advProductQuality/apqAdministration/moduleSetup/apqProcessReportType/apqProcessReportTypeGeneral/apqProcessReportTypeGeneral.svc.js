// LINT_TAG 53937BA1AB84BDA98C19BCF9A311E17AB61AD4B0E7304E6A54C9528E698EC876
'use strict';

class ApqProcessReportTypeGeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ApqProcessReportTypeGeneralService(dataService);
    }
}

ApqProcessReportTypeGeneralService.factory.$inject = ['dataService'];
export default ApqProcessReportTypeGeneralService;