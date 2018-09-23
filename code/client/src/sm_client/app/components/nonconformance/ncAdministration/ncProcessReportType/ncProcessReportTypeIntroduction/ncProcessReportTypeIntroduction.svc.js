// LINT_TAG 7640B53E922F710CAF63B7902CD939CA3FD06E7DFFE2DDD4BAA6424DB1606B6A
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