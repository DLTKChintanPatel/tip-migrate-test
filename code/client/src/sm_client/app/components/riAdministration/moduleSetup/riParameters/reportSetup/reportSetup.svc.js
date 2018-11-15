// LINT_TAG 1AA4F1537949F208902FC0E4AC527DE6E496B611320AA38848E1645AD0B6A356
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
