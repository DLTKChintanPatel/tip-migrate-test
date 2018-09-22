// LINT_TAG 5BB78F2FE527D842D44A02DA1F8BDA613E1B75E9125AE73EB6133150DDD86D0A
'use strict';

class ncProcessReportTypeIntroductionService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncProcessReportTypeIntroductionService(dataService);
    }
}

ncProcessReportTypeIntroductionService.factory.$inject = ['dataService'];
export default ncProcessReportTypeIntroductionService;