// LINT_TAG FE69318B4D5ED0DA6AB8D390E0F159A61E327A2CF2C36734269E0D1C877E2CC9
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
