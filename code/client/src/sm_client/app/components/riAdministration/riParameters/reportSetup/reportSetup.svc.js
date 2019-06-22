// LINT_TAG 4BC4F582CF769F6CC5F972E2B7AF5E42A64C251668CD3F6C3DFB58E01CC0DF0D
'use strict';

class ReportSetupService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ReportSetupService(dataService);
    }
}

ReportSetupService.factory.$inject = ['dataService'];
export default ReportSetupService;
