// LINT_TAG E362EC5F3C979C75C9FF8E2BE9657CB48C91A31F8F30F074954C5484302411AC
'use strict';

class ChProcessReportTypeGeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ChProcessReportTypeGeneralService(dataService);
    }
}

ChProcessReportTypeGeneralService.factory.$inject = ['dataService'];
export default ChProcessReportTypeGeneralService;